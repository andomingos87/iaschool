# Aprendizados

Caderno da skill. Depois de cada vídeo, acrescente o que deu errado ou custou caro e
como resolveu, com a data e o vídeo. Quando um aprendizado virar regra, leve para o
`SKILL.md` ou para a referência certa e marque aqui com "→ virou regra".

## 10/11/2026 — vídeo de apresentação (`videos/2026-11-10-apresentacao-motion/`)

- Roteiro primeiro, aprovado pela pessoa, economizou retrabalho: as telas mudaram três vezes no roteiro e nenhuma na animação. → virou regra
- Gravar a tela do app real não deu fidelidade nem controle; recriar as telas em HTML a partir dos componentes, com dados fictícios, deu as duas coisas. → virou regra
- As falas das cenas 1 e 2 tinham cerca de 8 s de voz para 6,8 s de cena. Esticar a abertura com um mapa de tempo resolveu sem reescrever as animações; o vídeo foi de 30 s para 34 s. → `warp` no `aie.js`
- "Aiescola" escrito assim foi lido "a escola". "EiÁi Escola" com orientação de pronúncia e 4 tomadas, escolhidas pela transcrição, resolveu. → `narrar.py`
- Montei amostras de voz num laço de zsh com `"[$i:a]"`: o `:a` é modificador de caminho no zsh e o ffmpeg repetiu a primeira fala sete vezes. Só a transcrição do arquivo inteiro mostrou o erro. Conferir o arquivo final, não só as partes.
- Fala mono a −16 LUFS virou −13,2 LUFS no MP4 estéreo. Alvo por fala passou a −17 LUFS. → `prepara_narracao.py`
- O `gpt-4o-transcribe` devolveu só a primeira frase de um áudio de 30 s com pausas; o `whisper-1` com tempo por palavra trouxe tudo.
- Transcrever música pura dá frases soltas em línguas aleatórias; não é voz cantada.
- Contraste: texto branco sobre Faísca reprova (2,1:1). Tinta sobre Faísca passa.
- Capa do vídeo na landing repetia o título da seção de baixo; troquei por um quadro da revisão dos rostos.
- O merge na main foi feito pela pessoa enquanto eu esperava o CI; ler o status do PR antes de mergear evitou um merge duplo.
- A regra 5 de comunicação (não anunciar WhatsApp) ficou em conflito com o vídeo publicado. Decisão da direção em 10/11/2026; a regra ainda precisa ser atualizada.

## 10/11/2026 — reel "Depois da festa, quem separa as fotos?" (`videos/2026-11-10-reel-quem-separa-as-fotos/`)

- Sem narração, a música sozinha leva o vídeo a −14 LUFS com `data-volume` perto de 0,5. Efeito a 0,35 ficou no nível da música (pico do efeito igual ao RMS da música no mesmo trecho) e sumiria; com 1,3 os efeitos ficam de 2 a 7 dB acima. Medido, não ouvido: falta alguém da equipe confirmar.
- Teto do master em −1,5 dBTP virou −1,2 dBTP depois do AAC. Com o teto em −2 o MP4 saiu em −1,6.
- A virada de "Hazy After Hours" está em 15,03 s da faixa e a grade de batidas (121 BPM, 0,4955 s) passa por 14,90 e 15,89. A detecção por fluxo espectral apontou 14,89 para a virada; o ataque certo saiu do volume em janelas de 10 ms.
- `aie.foto` não devolve a posição da cabeça. Para anel e rótulo animados em HTML (sugestão, confirmado, "não é") a cena copiou o desenho da foto. Vale `aie.foto` devolver a cabeça.
- `aie.fecho` sem slogan deixa o convite longe do logotipo no vertical e a pílula com 34 px. O reel reposicionou o convite (`F.cta.style.top`) e aumentou a fonte no CSS.
- O grifo do título (`.ul`) ficava fora das palavras animadas e continuou na tela depois que o título saiu; o `check` acusou como `text_occluded`. Tudo que entra precisa de saída.
- Rótulo do cursor e ponto de toque cobriam o texto do botão. Conferir com recorte do quadro no instante do clique.
- Faísca em texto sobre Papel dá 2,84:1. "IA" ficou em Tinta com a Faísca como ícone ao lado.
- Frase que fica menos de 1 s na tela (área de envio, selo de sugestão) o `check` acusa como `line_unread`: tirar a frase resolveu melhor que esticar a cena.

## 11/11/2026 — reel v02 (mesma pasta)

- Revisor de reels deu 7,9 à v01: gancho morno, trechos parados, ações pequenas e convite curto. A v02 atacou os três primeiros.
- Para cortar trechos parados sem reescrever os tempos, o `scene.js` passou a embrulhar `go`/`setAt`/`sfx`/`counter` com `J(t)`, que tira intervalos em batidas inteiras (`CUTS`). O `warp` do `aie.js` não serve para cortar: é contínuo e esmaga a animação que começa dentro do trecho. Cortar em batida inteira mantém tudo o que vem depois na batida. `aie.fecho` não passa pelo embrulho: chame com `em: J(t)`.
- Gancho: pergunta inteira no quadro 0 (só um tranco de escala), fotos novas entrando pelas laterais abaixo do título (caindo de cima, cobriam o texto) e o efeito novo `impacto` no quadro 0. A introdução da música estava 7 a 10 dB abaixo do resto; `data-volume` maior com curva (`data-automation`) que desce na virada resolveu.
- Zoom nos cliques: `#world` com `x`, `y` e `scale` em torno de (540, 1040), limitado para o painel ou o celular não subir para baixo do título (topo ≥ ~470 px).
- `aie.fecho` desenha um fundo azul que, por cima do azul vindo do celular, deixou um véu translúcido por 0,3 s. `F.fundo.style.display = "none"` quando a transição já traz o azul.
- O `pattern_type glob` do ffmpeg ordena por texto (q_10 antes de q_2): na folha de quadros, nomeie com zeros à esquerda.

## 11/11/2026 — reel v03, narração num reel já animado (mesma pasta)

- Estimei 2,3 palavras/s e a voz cedar, com o tom "vídeo curto, um pouco mais vivo", fez cerca de 2 palavras/s: "A escola sobe o evento inteiro." deu 3,3 s, não 2,6. Gere e meça antes de prometer duração; o texto aprovado coube só com a cena 1 esticada.
- `CUTS` virou `SEGS` (`[início, duração, batidas]`): batidas positivas esticam o trecho (mais lento, contínuo), negativas cortam. Esticar o gancho depois do tranco de escala (0,42 s) manteve o impacto do quadro 0 e espalhou a chegada das fotos pela fala.
- Ao esticar antes da virada da música, recue o `data-media-start` na mesma medida para a virada continuar no mesmo ponto da cena.
- A curva da v02 (introdução da música 5 dB mais alta) sai quando entra narração: o `envelope_musica.py` reescreve o `data-automation`. Volume 0,36 e `--duck -8` deram −13,5 LUFS com a voz sempre acima; medido, falta ouvir.
- `exportar.py --perfil social` não gera capa (`--capa-em` só vale para web). Capa do reel saiu com `ffmpeg -ss 1.5 -frames:v 1`.
- A tomada escolhida da marca foi transcrita "AI Escola"; das 4, duas leram "EI Escola"/"EI-A Escola". Mande a fala c6 para a pessoa ouvir.

## 11/11/2026 — carrosséis em motion C02, C04 e C08 (`social/2026-11-11-c0*/`)

- Carrossel em vídeo saiu como uma composição só, com N cards de D segundos, cortada depois em um MP4 por card (`scripts/cortar_carrossel.py`). Mostrar e esconder cada card em `T - 0,02 s`, entre quadros: no quadro exato do corte o `setAt` ainda está no estado anterior e o card vizinho vazaria.
- O 1º quadro de cada card vira a miniatura no Instagram e o `check` acusa `first_frame_empty`. Título já na tela no quadro 0 (kit `cards.js`, `titulo` sem animação por padrão) e só a ilustração se mexe.
- Traço de SVG com ponta redonda e `strokeDashoffset: 1` ainda desenha um pingo. Opacidade 0 até o traço começar resolveu.
- Movimento de espera em `scale` não pode partir de 0: o `balanca` passou a usar base 1 para escala. O `check` mostrou como `text_below_floor` a 0 px.
- `dead_stretch` continua aparecendo com um balanço de 7–10 px; é aviso, não erro. Nos carrosséis, a espera é deliberada (tempo de leitura).

## 11/11/2026 — reel v04, voz menos robótica e música presente (mesma pasta)

- A pessoa achou a v03 "muito robótica". Causas prováveis: cada frase gerada isolada (toda frase termina com a mesma cadência) e pausas internas apertadas para 0,2 s. O que funcionou: a narração inteira numa tomada só, com instruções de conversa ("coordenadora contando para uma colega", "nada de terminar toda frase do mesmo jeito"), cortada nas frases pelos silêncios (`silencedetect`) e `prepara_narracao.py --pausa-max 0.6`. A fala da marca sai à parte em 6 tomadas, porque na tomada longa a marca saiu "EIA escola".
- Com esse tom a cedar ficou bem mais rápida: 42 palavras em ~15 s (eram ~20 s). Encurtar o mapa de tempo de novo (gancho +2 batidas, cortes da v02 de volta).
- O `narrar.py` escolheu uma tomada da marca com 0,84 s de pausa antes de "Agende" (nota igual às outras). Confira as pausas, não só o texto; troquei à mão pela tomada 6 e anotei no `relatorio.md`.
- "Quero música de fundo" com a música já no vídeo: ela sumia sob a voz (volume 0,36, −8 dB). Com narração quase contínua, use `--duck -5` e volume perto de 0,5 num reel.
- Amostras de voz: mande a mesma narração inteira em 4 vozes (cedar, ash, marin, coral), lidas numa tomada só; a pessoa julga melhor ouvindo o texto real.
