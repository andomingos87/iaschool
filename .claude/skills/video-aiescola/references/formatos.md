# Formatos e canais

Padrões para quando o pedido não disser. Ofereça o padrão como opção recomendada e
deixe a pessoa trocar. Limite de duração e especificação de cada rede mudam: confira
na página oficial da rede antes de publicar e anote a data no `roteiro.md`.

## Por tipo de vídeo

| Tipo | Formato padrão | Duração sugerida | Som | Legenda | Ritmo |
| --- | --- | --- | --- | --- | --- |
| Reel, TikTok, Shorts | vertical 1080x1920 | 15–30 s | narração + música + efeitos | queimada, sempre | gancho no 1º segundo; uma ideia por cena; corte a cada 1,5–3 s |
| Story | vertical 1080x1920 | 8–15 s por story | música ou narração curta | queimada | uma ideia; convite claro no fim |
| Promocional (landing, LinkedIn, abertura de demonstração) | horizontal 1920x1080 | 30–40 s | narração + música + efeitos | `.vtt` na landing; queimada no LinkedIn | mostra o fluxo do produto, fecho com a marca |
| Tutorial | horizontal 1920x1080 (vertical se for só para rede) | 45–90 s, um assunto | narração passo a passo + música baixa | `.vtt`/`.srt` e queimada nas redes | números dos passos na tela, cursor e cliques, rótulos idênticos aos do app |
| Animação, vinheta, abertura | o do vídeo que ela abre | 3–8 s | efeitos + música | — | logo, Faísca, uma frase no máximo |
| Feed (Instagram, Facebook) | 4:5 1080x1350 ou 1:1 1080x1080 | 15–30 s | narração ou só música | queimada | a grade do perfil corta as laterais para 3:4 |

`novo_video.py --formato`: `horizontal` (1920x1080), `vertical` (1080x1920),
`quadrado` (1080x1080), `feed` (1080x1350). 30 fps em todos.

## Área segura

A interface das redes cobre partes do vídeo. Texto e o que importa ficam fora delas.

- **9:16 (Reels, Stories, TikTok, Shorts):** margem de 72 px nas laterais; nada de texto nos 250 px de cima nem nos 340 px de baixo. O molde põe a legenda em y = 1400 e o fecho em coluna dentro dessa faixa.
- **4:5:** a grade do perfil mostra só o miolo 3:4; nada essencial encostado nas laterais.
- **1:1 e 16:9:** margem de 64–72 px.

## Texto na tela

- Título em Bricolage Grotesque 800; texto da marca e legenda em Plus Jakarta Sans; telas do app em Inter, como o app.
- Fonte mínima de 28 px no 1080 do lado curto (o `check` do HyperFrames avisa abaixo disso). Rótulo dentro de ilustração é textura: marque com `data-layout-ignore`.
- Tempo mínimo de leitura: cerca de 0,5 s + 0,3 s por palavra. O `check` avisa (`line_unread`) quando o texto sai antes.
- Contraste AA. Faísca (#F26B1D) com texto branco não passa: use texto Tinta sobre Faísca ou Faísca só em ícone e título grande.

## Som por canal

- **Rede social:** a maioria assiste sem som. A legenda queimada carrega a mensagem; a narração reforça.
- **Landing:** o vídeo só toca no clique e com som; legenda em `.vtt` no `<track>`.
- **Volume de entrega:** −14 LUFS, pico até −1,5 dBTP (teto no master do molde).
