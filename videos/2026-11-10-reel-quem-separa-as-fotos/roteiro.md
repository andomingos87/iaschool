# Reel: Depois da festa, quem separa as fotos?

**Status:** v04 com narração mais natural e música mais presente, renderizada em 11/11/2026
(`renders/reel-quem-separa-as-fotos_v04.mp4`, 23 s) e exportada para redes
(`renders/social/reel-quem-separa-as-fotos_v04.mp4`, 7,5 MB, −13,2 LUFS, pico −1,9 dBTP, com capa).
Ninguém ouviu ainda. Não publicado.

- v01 (10/11/2026, 24 s): primeira versão. O revisor de reels deu 7,9 (não aprovado; revisão em
  `_revisao/reel-quem-separa-as-fotos/revisao_v01.md`).
- v02 (11/11/2026, 22 s): itens 1 a 3 da revisão. Pergunta inteira no quadro 0, com impacto sonoro,
  introdução da música 5 dB mais alta, o dobro de fotos entrando pelas laterais e empurrão de câmera
  mais forte; 2 batidas cortadas no fim da cena 2 e 2 no fim da cena 4; câmera aproxima nos cliques
  da escola e nos toques no celular; o símbolo cai enquanto o azul abre e o convite fica 3,3 s, sem
  o toque animado. Itens 4 (link na bio) e 5 (texto pequeno) ficaram de fora. O revisor deu 8,5
  (`_revisao/reel-quem-separa-as-fotos/revisao_v02.md`).
- v03 (11/11/2026, 24,5 s): narração por IA (voz cedar), pedida em 11/11/2026, texto aprovado no mesmo dia.
  O gancho ganhou 3 batidas para a pergunta caber na voz, o corte da cena 2 saiu e a música entra
  1,485 s antes para a virada continuar logo depois da pergunta. Os itens pendentes da revisão da v02
  (zoom, textos pequenos, link na bio, pilha no quadro 0, destaque da IA) não entraram.
- v04 (11/11/2026, 23 s): a v03 soou robótica e a música quase sumia. A voz continua cedar (escolhida
  entre 4 amostras: cedar, ash, marin e coral), mas c1 a c5 saem de uma tomada única da narração
  inteira, com tom de conversa, cortada nas frases e sem apertar pausas; c6 (marca) saiu à parte em 6
  tomadas. A voz ficou mais rápida, e o gancho voltou a 2 batidas a mais, com os cortes da v02 nas
  cenas 2 e 4. Música em volume 0,5, abaixando 5 dB sob a voz (eram 0,36 e 8 dB).

Peça 5 do [calendário de novembro](../../marketing/05-conteudo/calendario-novembro-2026.md).
O calendário previa gravação de tela em modo demonstração; o pedido de 10/11/2026 trocou por motion.

| Item | Decisão |
| --- | --- |
| Tipo | reel |
| Formato | vertical, 1080x1920, 30 fps |
| Duração | 23 s (o calendário pede 20 a 30 s) |
| Canal | Instagram Reels, fixado |
| Público | coordenação, secretaria e marketing escolar; direção como público de confiança |
| Objetivo e convite | alcance e mostrar o fluxo; "Agende uma demonstração" |
| Áudio | narração por IA (voz cedar), texto na tela, música e efeitos; sem legenda queimada (os títulos já levam a mensagem) |
| Fonte das telas | telas ilustradas e resumidas, com dados fictícios; não são cópia fiel do app |

## A ideia em uma linha

As mesmas fotos atravessam o vídeo: saem da pilha da festa, sobem para o evento, recebem a
sugestão da IA, passam pela conferência da escola e chegam ao celular da família.

## Filtro de comunicação

Textos na tela vieram do pedido, sem troca. A narração (v03) reaproveita frases já revisadas no vídeo de apresentação e nas regras de comunicação. O que foi cuidado no que aparece e no que se ouve:

- **Sem WhatsApp e sem canal de entrega.** A regra 5 só libera o WhatsApp nas peças aprovadas pela
  direção (vídeo de apresentação e landing); este reel não está entre elas. As fotos confirmadas
  viram "Link do álbum" e a família toca no link; o vídeo não diz por onde o link chega.
- **"A IA sugere", nunca "identifica".** A sugestão tem anel tracejado e "Lia M.?"; a pessoa da
  escola (cursor "Escola") recusa uma sugestão errada antes de confirmar.
- **"Fotos em que a Lia foi confirmada pela escola"** no álbum, não "só as fotos do seu filho":
  colegas aparecem nas fotos e saem nítidos, como na entrega atual (sem desfoque).
- **Sem número medido.** "12 fotos" e "3 fotos" são a contagem da cena.
- **"O acesso tem prazo e a escola pode cancelar"** no álbum; nada de "baixe quando quiser".
- **Fecho só com logotipo e convite.** Sem slogan (ainda não definido) e sem site: o domínio
  `aiescola.com.br` ainda não está ligado ([BACKLOG](../../BACKLOG.md)).
- **"IA" em Tinta com a Faísca como ícone.** Faísca em texto sobre Papel deu 2,84:1 no `check`.

## Roteiro cena a cena

Tempos da v01. A v02 tira 0,99 s depois de 4,7 s e mais 0,99 s depois de 13,27 s (cortes em batidas
inteiras, `CUTS` no `scene.js`) e o fecho começa em 17,3 s. A v03 (`SEGS` no `scene.js`) estica o
gancho de 0,42 a 1,72 s em 3 batidas, mantém a cena 2 inteira e só o corte da cena 4: a cena 2 começa
em 3,47 s, a 3 em 7,43 s, a 4 em 11,39 s, a 5 em 15,35 s e o fecho em 19,76 s. A v04 estica o gancho em 2 batidas e
volta a cortar 2 batidas na cena 2 e 2 na cena 4: a cena 2 começa em 2,97 s, a 3 em 5,94 s, a 4 em
9,90 s, a 5 em 13,86 s e o fecho em 18,27 s. Cortes na batida da música (121 BPM); a
virada da faixa cai na entrada da cena 2.

| # | Tempo | O que se vê | Texto na tela |
| --- | --- | --- | --- |
| 1 | 0,0–1,98 | Pilha de fotos da festa junina (ilustrações sem rosto). Mais fotos caem na pilha a cada batida. | **Depois da festa, quem separa as fotos?** |
| 2 | 1,98–5,94 | Entra o painel "Festa junina 2026 · Escola Horizonte". As 12 fotos voam da pilha para a grade; "Enviando N de 12" e barra; selo "12 fotos enviadas". | **A escola sobe todas as fotos.** |
| 3 | 5,94–9,90 | Uma linha laranja varre a grade, uma fileira por batida; cada foto ganha anel tracejado e rótulo ("Lia M.?", "Davi S.?", "Bia R.?"). Selo "12 sugestões". Uma foto cresce para mostrar a sugestão de perto. | **A IA sugere.** |
| 4 | 9,90–14,85 | Revisão da Lia: "4 sugestões da IA". O cursor "Escola" clica na foto de outra criança com a mesma roupa: "Não é a Lia", botão passa a "Confirmar 3 fotos". Clique: anéis azuis "Lia M. ✓", "3 fotos confirmadas", selo "Conferido pela escola". Rodapé: "Só as fotos confirmadas vão para a família." | **A escola confere.** |
| 5 | 14,85–19,80 | As 3 fotos viram "Link do álbum". O celular sobe, toque no link, abre "Álbum privado · Festa junina 2026 · Fotos em que a Lia foi confirmada pela escola". Toque em "Baixar as 3 fotos": "3 fotos baixadas". | **A família recebe.** |
| 6 | 19,80–24,0 | O azul sai da tela do celular e toma o quadro. Símbolo, logotipo e a Faísca pousando no "i". Toque no convite. | logotipo e **Agende uma demonstração** |

**Narração (v04):** 42 palavras, cerca de 15 s de voz, uma fala por cena. Tempos no vídeo final.

| Fala | Entra em | Texto |
| --- | --- | --- |
| c1 | 0,08 | "Depois da festa, quem separa as fotos?" |
| c2 | 3,02 | "A escola sobe o evento inteiro." |
| c3 | 5,94 | "A IA sugere quem está em cada foto." |
| c4 | 9,95 | "Uma pessoa da escola confere e corrige." ("confere" cai 0,4 s antes do clique em "Confirmar 3 fotos") |
| c5 | 13,91 | "A família recebe as fotos em que o filho foi confirmado." |
| c6 | 18,74 | "AIESCOLA. Agende uma demonstração." (a marca junto do logotipo) |

Sem legenda queimada: os títulos das cenas carregam a mensagem para quem assiste sem som.

## Telas

Ilustradas para caber em 4 a 5 s por etapa. O que foi resumido em relação ao app:

| Cena | No reel | No app (`artifacts/iaschool-app/src/`) |
| --- | --- | --- |
| 2 | Painel único com área de envio e grade | Evento com "Arraste a pasta com as fotos do evento" e "Todas as N fotos processadas" |
| 4 | Revisão e confirmação num clique | "Revisão dos rostos" e, depois, aprovação do álbum em "Entregas aos responsáveis" |
| 5 | "Baixar as 3 fotos" | "Baixar estas (3)" no álbum privado |

A autorização do responsável, que vem antes da entrega, não aparece neste reel.

## Som

- Voz: `gpt-4o-mini-tts`, voz cedar, tom de conversa (instruções em `audio/falas.json`). v04: c1 a c5
  cortadas da tomada única `audio/amostras/tomadas/cedar_1.wav` (amostras das 4 vozes em `audio/amostras/`);
  c6 em 6 tomadas, escolhida a 6 ("AI Escola" no whisper e no gpt-4o-transcribe, sem pausa longa; ver
  `audio/falas/cedar/relatorio.md`). Falas a −17 LUFS, pausas internas até 0,6 s. As falas da v03 ficaram
  em `audio/falas/cedar/v03/`.
- Música: "Hazy After Hours" (Mixkit), a mesma do vídeo de apresentação; licença em
  `motion/assets/musica/LICENCA.md`, conferida em 10/11/2026. Entra em 12,91 s da faixa; a virada
  (15,03 s da faixa) cai em 2,12 s do vídeo, junto com o título da cena 2. Na v04 entra em 11,92 s e a
  virada cai em 3,11 s; volume 0,5 e curva que abaixa 5 dB sob a voz (`envelope_musica.py --duck -5`).
  Na v03 eram 0,36 e 8 dB, e a música quase sumia. Usada sem prévias
  porque já era a faixa da marca: a escolha ainda é de vocês.
- Efeitos: 41 na v02, v03 e v04, sintetizados (`audio/efeitos_tempos.json` → `motion/assets/efeitos/efeitos.wav`),
  com o "impacto" novo no quadro 0. Volume 1,3 para não sumirem sob a música; teto do master em −2 dBTP.

## Conferência da v04 (11/11/2026)

| O quê | Resultado |
| --- | --- |
| `hyperframes check` | sem erro |
| Quadros | 7 quadros (gancho, troca para a cena 2, cenas 2, 4 e 5, fecho), lidos |
| Formato | 1080x1920, 30 fps, 23,0 s |
| Volume | −13,2 LUFS, pico −1,9 dBTP |
| Narração | transcrição do MP4 exportado igual ao texto aprovado; marca lida "AI Escola"; "fotos" da pergunta termina em 2,5 s e o título sai em 2,7 s |

## Conferência da v03 (11/11/2026)

| O quê | Resultado |
| --- | --- |
| `hyperframes check` | sem erro e sem aviso |
| Quadros | 6 quadros nos pontos que mudaram (gancho em 1,5 s, 3,0 s e 3,4 s, cena 2, cena 4, fecho), lidos |
| Formato | 1080x1920, 30 fps, 24,5 s, H.264 + AAC 48 kHz |
| Volume | −13,5 LUFS, pico −1,9 dBTP; janelas de 0,5 s entre −11 e −18 dB até o fim da voz |
| Narração | transcrição do MP4 exportado (whisper com tempo por palavra) igual ao texto aprovado, com a marca lida "AI Escola"; "fotos" da pergunta termina em 3,1 s, quando o título começa a sair |

## Conferência da v02 (11/11/2026)

| O quê | Resultado |
| --- | --- |
| `hyperframes check` | sem erro; o mesmo aviso de lint da v01 |
| Quadros | 15 quadros do MP4 exportado, lidos; pergunta legível no quadro 0, sem foto por cima do título |
| Formato | 1080x1920, 30 fps, 22,0 s, H.264 High + AAC 48 kHz |
| Volume | −13,8 LUFS, pico −1,9 dBTP; 0 a 0,5 s em −7,7 dB RMS (era o trecho mais baixo na v01) |
| Efeitos | atraso 0 ms contra a faixa de origem |

## Conferência da v01 (10/11/2026)

| O quê | Resultado |
| --- | --- |
| `hyperframes check` | sem erro; 1 aviso de lint (`z-index: -1` do grifo, que tem contexto próprio e aparece nos quadros) |
| Quadros | 13 quadros do MP4 exportado, um ou mais por cena, lidos |
| Formato | 1080x1920, 30 fps, 24,0 s, H.264 High + AAC 48 kHz |
| Volume | −13,9 LUFS, pico −1,6 dBTP |
| Música e efeitos | atraso 0 ms contra as faixas de origem (correlação) |

## Pendências

1. Ouvir a v04: se a voz soa natural agora, a marca "êi-ái escola" e o equilíbrio entre voz, música e efeitos não se julgam por medição.
2. Itens da revisão da v02 ainda abertos: zoom descentrado e baixo, textos pequenos, "link na bio" (depende de aprovação), pilha calma no quadro 0 e destaque da IA. Depois, nova revisão.
3. Música: manter "Hazy After Hours" ou ouvir outras prévias.
4. Legenda do post com "Narração gerada por inteligência artificial." e o link da demonstração (o calendário ainda está com `[LINK DA DEMONSTRAÇÃO]`).
5. A entrega à família hoje depende do WhatsApp, desligado para uso comercial: o reel mostra o fluxo da demonstração.
6. `aiescola.com.br` aparece na barra de endereço do celular, como no vídeo de apresentação; o domínio ainda não está ligado.
