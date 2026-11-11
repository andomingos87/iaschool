# Motion da hero da landing

**Pedido (Anderson, 10/11/2026):** animar a ilustração da hero simulando o envio de várias
fotos, o reconhecimento facial, a separação e o envio pelo WhatsApp, com o logo oficial do
WhatsApp e um iPhone com a tela do WhatsApp. Fundo transparente, sem som, autoexplicativo,
alta qualidade. Depois de pronto, entrar na hero da landing.

**Formato:** loop de 16,5 s, 30 fps, 540×540 lógico exportado em 1080×1080 com alfa. Sem
narração, música ou efeito. O primeiro e o último quadro são iguais (conferido: PSNR infinito).

## Cenas

| Tempo | Legenda na tela | O que acontece |
| --- | --- | --- |
| 0,3–3,5 s | A escola envia as fotos do evento | Cursor arrasta a pilha de 48 fotos e solta no painel "Festa junina 2026"; as fotos abrem na grade, a barra enche, o selo conta até 48 |
| 3,5–6,0 s | O reconhecimento facial sugere cada aluno | Linha de varredura, cantoneiras no rosto, etiqueta com o nome e anel **tracejado** (sugestão da IA) |
| 6,0–10,0 s | A equipe confere e separa por aluno | Cartão "3 rostos para revisar · A equipe confirma antes de enviar"; o cursor confirma, os anéis ficam **cheios** e as fotos vão para a pasta de Lia, Theo e Bia |
| 10,0–15,2 s | Cada família recebe o álbum no WhatsApp | O painel recua, entra o iPhone com a conversa, a pasta da Lia vira mensagem com o link, as três pastas ganham o selo de enviado e surge o cartão "Álbum da família · 12 fotos prontas" |
| 15,2–16,5 s | — | Tudo volta ao painel vazio para o loop fechar |

## Decisões

- **WhatsApp na tela:** pedido explícito do Anderson em 10/11/2026 para este motion. A regra 5
  de `marketing/07-conformidade/regras-de-comunicacao.md` ("sem anunciar entrega por WhatsApp")
  continua sem atualização; fica como pendência antes de publicar a landing.
- **A IA sugere, a escola confere:** a legenda diz "sugere", o anel só fica cheio depois do
  clique da equipe.
- **Fontes da landing** (Bricolage Grotesque e Plus Jakarta Sans), não Inter: a peça fica no
  lugar da ilustração da hero, não é tela do app recriada. O celular usa a fonte do sistema.
- **Mensagem do WhatsApp:** mesmo texto do vídeo de apresentação (título do evento, frase da
  escola, link exclusivo). Só texto e link, sem miniatura, como o envio real.
- **Dados fictícios:** Escola Horizonte, Lia, Theo e Bia; fotos em silhueta, sem rosto.
- **Contagens** (48 fotos, 12 fotos prontas, 3 rostos) são da cena, não promessa.

## Exportar

```bash
bash exportar.sh              # renderiza e grava em artifacts/iaschool-app/public/video/
bash exportar.sh --sem-render # só recodifica os quadros de renders/frames
```

Saídas: `hero-fluxo.webm` (VP9 com alfa; Chrome, Edge, Firefox), `hero-fluxo.mov` (HEVC com
alfa; Safari) e `hero-fluxo-capa.webp` (primeiro quadro). Só roda em macOS, por causa do
VideoToolbox.

## Conferido em 10/11/2026

- `hyperframes check`: 0 erros. Avisos lidos: filme sem som (pedido) e textos abaixo de 14 px
  (rótulos da ilustração e tela do celular).
- Quadros lidos em cada etapa e no retorno ao início.
- WebM e HEVC decodificados e comparados com os quadros de origem: canto transparente nos dois,
  cores a poucos níveis da origem, HEVC marcado como BT.709.
- Landing local: Chromium em 1024 px e 375 px, e WebKit (motor do Safari) num WKWebView.

## Não conferido

- Safari e iPhone de verdade (só o WebKit do macOS, fora do Safari).
- Navegador sem aceleração para HEVC e modo de pouca energia do iPhone: o código cai na
  ilustração estática, mas esse caminho não foi exercitado num aparelho.

## Aprendizados

- Vídeo com fundo transparente na web pede dois arquivos. Safari só mostra alfa em HEVC; os
  outros, em WebM VP9. Se o Safari receber o WebM, o fundo sai preto.
- `hevc_videotoolbox` marca o fluxo como alfa pré-multiplicado (`alpha_channel_use_idc = 1`).
  Os quadros precisam entrar pré-multiplicados (`premultiply=inplace=1`), senão a sombra vira
  halo claro.
- Com entrada BGRA o VideoToolbox converte a cor por conta própria e não marca a matriz: verde
  e azul desviam. Converter antes para AYUV em BT.709 e usar `setparams` resolve.
- Em zsh, variável sem aspas não vira vários argumentos do ffmpeg: o script é bash com arrays.
- Texto de 12 px no quadro de 540 px vira 7 px no celular. Legenda da etapa em 16 px e rótulos
  em 14 px seguram a leitura em 375 px de tela.
