---
name: video-aiescola
description: >-
  Cria vídeos da marca AIESCOLA de ponta a ponta: roteiro, telas do app recriadas em
  HTML com dados fictícios, motion 2D e 3D no HyperFrames, narração por IA com a
  pronúncia certa da marca, música com licença registrada, efeitos sonoros, legenda,
  conferência por transcrição e medição, e entrega para a landing e para as redes.
  Use sempre que pedirem vídeo, reel, story, TikTok, Shorts, tutorial em vídeo, vídeo
  promocional, demonstração gravada, animação, vinheta, abertura, motion ou vídeo para
  landing, LinkedIn, Instagram, YouTube ou WhatsApp da AIESCOLA, mesmo que o pedido
  não diga "vídeo" (ex.: "um reel mostrando a revisão dos rostos", "anima o logo",
  "um tutorial de como subir as fotos"). Também para mexer em vídeo já feito na pasta
  videos/ (voz, música, legenda, ritmo, nova versão, exportar). Não use para imagem
  estática (post, carrossel, capa: agente designer-social), para estratégia e copy sem
  vídeo (agente social-media) nem para editar gravação de câmera de outros projetos.
---

# Vídeos da AIESCOLA

Esta skill nasceu do vídeo de apresentação de 10/11/2026
(`videos/2026-11-10-apresentacao-motion/`), que é o exemplo completo: mundo 3D com
as telas do app, cursor e cliques, celular com WhatsApp, narração, música e efeitos.
Quando um pedido parecer com ele, abra o `motion/scene.js` de lá e reaproveite.

## O que sai

Uma pasta `videos/AAAA-MM-DD-<slug>/` com `roteiro.md` (decisões e pendências),
`audio/falas.json` (texto da narração), `motion/` (composição HyperFrames),
`renders/apresentacao_vNN.mp4` (uma versão por render, nunca sobrescrita) e as
exportações para web ou redes. Na conversa: o vídeo enviado à pessoa, o que foi
conferido e o que ninguém conferiu ainda.

## Leia antes

Nesta ordem; quando dois divergirem, vale o primeiro.

1. `marketing/07-conformidade/regras-de-comunicacao.md`: o que pode e o que não pode ser dito. Filtro de toda frase do roteiro e de todo texto na tela.
2. `marketing/02-marca/voz-e-tom.md` e `marketing/02-marca/identidade-visual.md`: vocabulário, cores, fontes, regras de imagem.
3. `marketing/03-canais/landing/copy-landing-v2.md`: frases já revisadas; prefira reaproveitar.
4. `BACKLOG.md` e `docs/pendencias-producao.md`: o que está publicado. Recurso só local não aparece como disponível.
5. Skill `eca-digital` sempre que a cena mostrar autorização, foto de aluno, WhatsApp, reconhecimento facial ou dado de criança. O vídeo é público: vale a mesma regra do produto.

Depois, conforme a etapa: [formatos](references/formatos.md), [roteiro](references/roteiro.md),
[motion](references/motion.md), [áudio](references/audio.md), [conferência](references/qa.md),
[entrega](references/entrega.md) e os [aprendizados](references/aprendizados.md) dos vídeos anteriores.

## Decisões que são da pessoa

Pergunte, com recomendação, e espere a resposta:

- **Formato, duração e canal**, se o pedido não disser. Os padrões por tipo estão em `references/formatos.md`; use-os como a opção recomendada.
- **Roteiro aprovado** antes de animar. Roteiro é barato de mudar; animação não.
- **Voz:** mande amostras para a pessoa ouvir (você não consegue julgar timbre). Padrão: `cedar`.
- **Música:** mande 2 ou 3 prévias com a faixa sob a narração e deixe a pessoa escolher. Baixar faixa nova pede permissão (nome, fonte e tamanho).
- **WhatsApp na tela:** a regra 5 de comunicação proíbe anunciar entrega por WhatsApp. Em 10/11/2026 a direção aprovou mostrar o envio no vídeo de apresentação e na landing, mas a regra não foi atualizada. Confirme antes de cada vídeo novo que mostre WhatsApp e registre a decisão no `roteiro.md`.
- **Publicar, commitar, abrir PR, subir para a landing:** só com pedido explícito. Merge na main publica a landing em produção.

## Fluxo

Uma etapa por vez. No fim de cada uma, mostre o resultado (texto, quadros ou áudio) antes de seguir.

1. **Pedido.** Tipo (tutorial, promocional, reel, story, TikTok, Shorts, animação, landing), canal, público, mensagem principal e convite. Faltou a mensagem principal: pergunte.
2. **Roteiro.** Monte cena a cena com tempo, imagem, texto na tela e narração (`references/roteiro.md`). Passe cada frase pelo filtro de comunicação e registre as trocas. Conte as palavras: em ritmo calmo a voz faz cerca de 2,3 palavras por segundo. Mostre e espere o "ok".
3. **Pasta.** `python3 .claude/skills/video-aiescola/scripts/novo_video.py <slug> --formato vertical --dur 20 --titulo "..." --tipo reel`. Copie o roteiro aprovado para `roteiro.md` e as falas para `audio/falas.json`.
4. **Motion.** Escreva as cenas em `motion/scene.js` com os ajudantes de `aie.js` (`references/motion.md`). Telas do app: recrie a partir dos componentes reais, com os mesmos rótulos e dados fictícios. Depois de cada mudança: `npx --yes hyperframes@0.9.26 check` dentro de `motion/` e `snapshot --at` nos momentos que mudaram; leia os quadros antes de responder.
5. **Voz.** `scripts/narrar.py <pasta>/audio` gera as falas e escolhe a melhor tomada pela transcrição. Mande as falas para a pessoa ouvir. Depois `scripts/prepara_narracao.py` e um `<audio id="vo<id>">` por fala no `index.html`. Se a fala não couber na cena, estique a cena pelo `warp`, não acelere a voz (`references/audio.md`).
6. **Música.** Prévias com `scripts/previa_musica.py`, escolha da pessoa, `LICENCA.md` na pasta da faixa, `<audio id="music">` e `scripts/envelope_musica.py` para a música abaixar sob a voz.
7. **Efeitos e legenda.** `scripts/ler_sfx.py` → `scripts/efeitos.py` → `<audio id="sfx">`. `scripts/legendas.py` gera `assets/falas.js` (legenda queimada nos verticais) e os arquivos `.vtt`/`.srt`.
8. **Render e conferência.** `npx --yes hyperframes@0.9.26 render -o ../renders/<nome>_vNN.mp4` com NN novo. Confira pelo `references/qa.md`: transcrição com tempo por palavra, volume, quadros nos pontos de sincronia. Diga o que mediu e o que só um humano ouvindo pode julgar.
9. **Entrega.** `scripts/exportar.py` (web ou social), legenda do post com o aviso de IA, e, se pedido, landing e git (`references/entrega.md`).
10. **Aprendizados.** Anote em `references/aprendizados.md` o que deu errado e como resolveu, com a data. É assim que o próximo vídeo sai melhor.

## Regras que não mudam

- **Sem foto real de criança ou adolescente.** Pessoas só como ilustração sem rosto (`aie.foto`). Regra do projeto até as pendências de produção fecharem.
- **Dados fictícios em toda tela:** aluna Lia Martins, responsável Carla Martins, Escola Horizonte, telefone mascarado como no app. Nunca dado real de escola, aluno ou responsável.
- **A IA sugere, a escola confere.** Nunca "a IA identifica". Mostre a pessoa da escola corrigindo uma sugestão quando o vídeo falar de reconhecimento.
- **Sem número não medido** (tempo, volume, precisão) e **sem declarar conformidade** com lei. Contagem na tela é da cena, não promessa.
- **Convite é demonstração** ("Agende uma demonstração"), não "use com seus alunos agora".
- **Voz por IA declarada:** "Narração gerada por inteligência artificial." na legenda do post ou junto do vídeo. A política do TTS da OpenAI pede.
- **A marca se diz "êi-ái escola"** (a sigla AI em inglês). O `narrar.py` escreve "EiÁi Escola" para a voz e confere a leitura. Na tela, o logotipo; no texto, AIESCOLA.
- **Código determinístico:** nada de `Math.random`, `Date` ou `fetch` na cena. Use `rng(semente)`. O HyperFrames pula para qualquer quadro.
- **Versões fixas:** HyperFrames 0.9.26 e GSAP 3.15.0. Atualizar é decisão à parte.
- **Render nunca sobrescreve** uma versão já mostrada: v01, v02, v03.
- **Repositório público:** MP4, tomadas brutas e música de terceiro ficam fora do git (o `.gitignore` do molde já faz isso). A licença da música cobre usar a faixa dentro do vídeo, não publicar o arquivo.
- **Nunca push direto na main.** Branch, PR, CI verde, merge.

## Scripts

Todos em `.claude/skills/video-aiescola/scripts/`, com `--help` e exemplo no topo do arquivo. A chave da OpenAI vem do `.env.local` e nunca é impressa.

| Script | Faz |
| --- | --- |
| `novo_video.py` | Cria a pasta do vídeo a partir do molde (16:9, 9:16, 1:1 ou 4:5) |
| `narrar.py` | Gera as falas por IA, várias tomadas para a marca, escolhe pela transcrição (custa API) |
| `transcrever.py` | Transcreve áudio ou vídeo, com tempo por palavra (custa API) |
| `prepara_narracao.py` | Corta silêncio, encurta pausas, nivela as falas em −17 LUFS |
| `previa_musica.py` | Prévias do render com cada faixa sob a voz |
| `envelope_musica.py` | Escreve a curva que abaixa a música sob as falas |
| `ler_sfx.py` | Lê a lista de efeitos da cena pelo Chrome headless |
| `efeitos.py` | Sintetiza clique, toque, tic, mensagem, faísca, pop e whoosh na faixa de efeitos |
| `legendas.py` | Gera `falas.js` (legenda queimada) e `.vtt`/`.srt` |
| `icones.py` | Acrescenta ícones lucide do app ao `icons.js` |
| `exportar.py` | MP4 leve para a landing (com capa e SSIM) ou para as redes (com volume conferido) |

Molde em `assets/molde/` (composição com `aie.js`, `index.html` e uma cena de exemplo) e marca em `assets/marca/` (logos, logotipo sem a Faísca para animar o pouso, ícones).
