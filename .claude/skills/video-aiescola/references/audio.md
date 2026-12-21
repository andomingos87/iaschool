# Áudio: voz, música e efeitos

Alvo do vídeo pronto: −14 LUFS, pico até −1,5 dBTP. A voz manda; a música fica por
baixo; os efeitos pontuam as ações. Você não ouve: mede, transcreve e manda para a
pessoa ouvir antes de fechar.

## Voz por IA

- Modelo `gpt-4o-mini-tts` da OpenAI, chave `OPENAI_API_KEY` no `.env.local` da raiz. Se a API responder 401 `expired_secret_key`, a chave venceu: peça para a pessoa renovar no painel da OpenAI e trocar no `.env.local` (nunca colar a chave no chat). Confira se não ficou uma chave antiga comentada no arquivo.
- Voz padrão `cedar` (masculina, escolhida em 10/11/2026); alternativa `marin` (feminina). Tom padrão em `openai_audio.INSTRUCOES_PADRAO`: colega da escola, calmo, sem locutor de comercial. Para mudar o tom de um vídeo, ponha `"instrucoes"` no `falas.json`.
- **Marca:** "êi-ái escola" (AI em inglês). Escrita "Aiescola" a voz lê "a escola" ou "aí a escola". O `narrar.py` troca AIESCOLA por "EiÁi Escola", acrescenta a orientação de pronúncia, gera 4 tomadas, transcreve e escolhe a que leu a marca corrida, sem exclamação nem pausa. Leia o `relatorio.md` e mande a fala da marca para a pessoa ouvir.
- A voz varia a cada geração. Fala que saiu ruim: `narrar.py <pasta> --so c3 --refazer`.

```bash
python3 .claude/skills/video-aiescola/scripts/narrar.py videos/<pasta>/audio            # todas as falas
python3 .claude/skills/video-aiescola/scripts/narrar.py videos/<pasta>/audio --so c8 --refazer --tomadas-marca 6
```

### Encaixar a voz nas cenas

1. Meça as falas: `prepara_narracao.py` imprime a duração de cada uma.
2. Compare com a janela de cada cena. Cena curta demais: estique pelo `warp` (`references/motion.md`) e aumente o `data-duration`. Não acelere a voz.
3. Ponha a palavra-chave da fala junto da ação: no vídeo de apresentação, "WhatsApp" cai quando o ícone voa para o celular e "a escola aprova" no clique em "Aprovar esta versão". Use `transcrever.py --palavras` numa fala para saber em que segundo cada palavra cai.
4. Um `<audio id="vo<id>" src="assets/narracao/<id>.wav" data-start="..." data-duration="...">` por fala.

```bash
python3 .claude/skills/video-aiescola/scripts/prepara_narracao.py videos/<pasta>/audio --saida videos/<pasta>/motion/assets/narracao --pausa c1=0.25
```

O `prepara_narracao.py` corta silêncio das pontas, encurta pausas internas acima de
0,35 s (sempre dentro do silêncio), comprime de leve e nivela tudo em −17 LUFS por
fala mono, que vira cerca de −14 LUFS no MP4 estéreo (mono para estéreo soma ~3 LU).

## Música

Fontes com licença conferida (reconfira o link antes de usar uma faixa nova ou depois de meses):

| Fonte | Licença | Observação |
| --- | --- | --- |
| Mixkit | Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree) | Comercial, web, redes e anúncio online, sem crédito. Proíbe TV, rádio, CD/DVD, jogos, remixar só a música e registrar em Content ID |
| Pixabay Music | Pixabay Content License | Comercial, crédito opcional. Faixa com escudo de Content ID pode gerar reclamação automática: prefira sem escudo ou guarde o certificado |

Não use por enquanto: Uppbeat grátis (crédito obrigatório, termo de redes pouco claro),
YouTube Audio Library (termos só para YouTube), Incompetech (CC BY, crédito obrigatório).

Como escolher:

1. Se já houver biblioteca local com licença registrada (um `fontes.md` ou índice com licença por faixa), comece por ela. Faixa nova: peça permissão para baixar (nome, fonte, tamanho).
2. Procure 2 ou 3 faixas instrumentais que combinem com o roteiro: tempo (BPM), começo contido, virada de energia, fim que resolva. Meça a virada (salto de volume) e calcule a entrada: `entrada = tempo da virada na faixa − tempo do momento forte no vídeo`.
3. Monte as prévias com a narração já no lugar e mande para a pessoa escolher:
   ```bash
   python3 .claude/skills/video-aiescola/scripts/previa_musica.py renders/<so_voz>.mp4 --html motion/index.html --saida renders/previas-musica --faixa faixa1.mp3:7.0 --faixa faixa2.mp3:4.03
   ```
4. Transcreva a janela usada de cada faixa para checar voz cantada. Frases soltas em línguas diferentes a cada rodada são alucinação do modelo, não canto; confirme de ouvido.
5. Escolhida: copie para `motion/assets/musica/`, escreva `LICENCA.md` ao lado (faixa, artista, fonte, link do arquivo, licença, data da conferência, o que proíbe) e ponha o `<audio id="music" ... data-media-start="<entrada>" data-volume="0.34" data-fade-in="0.6" data-fade-out="2.5">`. Ajuste o `data-volume` para a música ficar perto de −18 LUFS sem voz.
6. `envelope_musica.py motion/index.html` escreve a curva que abaixa a música 9 dB sob cada fala. Rode de novo sempre que mexer em fala ou na música.

## Efeitos sonoros

Sintetizados pelo `efeitos.py`, sem licença de terceiro: `clique`, `toque`, `tic`,
`mensagem` (duas notas subindo, genérico; nunca o som do WhatsApp), `faisca`, `pop`,
`whoosh` e `impacto` (batida grave para o quadro 0 de um reel). Os ajudantes `cursor().clique`, `toque`, `troca` e `fecho` já registram os
seus; o resto se marca na cena com `sfx("tipo", t)`.

```bash
python3 .claude/skills/video-aiescola/scripts/ler_sfx.py videos/<pasta>/motion --saida videos/<pasta>/audio/efeitos_tempos.json
python3 .claude/skills/video-aiescola/scripts/efeitos.py videos/<pasta>/audio/efeitos_tempos.json --saida videos/<pasta>/motion/assets/efeitos/efeitos.wav --dur 34
```

`<audio id="sfx" src="assets/efeitos/efeitos.wav" data-start="0" data-duration="34" data-volume="0.35">`.
Picos dos efeitos entre −15 e −20 dBFS no vídeo pronto ficam audíveis sem cobrir a voz.
O `ler_sfx.py` abre a cena no Chrome headless e precisa de rede para carregar o GSAP.
