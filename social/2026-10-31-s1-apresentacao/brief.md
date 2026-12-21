# Brief: peça 2 da semana 1, apresentação do perfil

**Data:** 31/10/2026. **Status:** para revisão. Não publicada nem agendada.
**Fonte da copy:** `marketing/05-conteudo/novembro-2026-semana-1.md`, seção "2.", texto da arte e bloco "Pedido para a arte". Copy aprovada para arte; texto usado sem nenhuma troca.
**Calendário:** Qua 04/11, Instagram, post 4:5 fixado no perfil (semana 1 de novembro, tema da época).
**Público:** dono ou direção de rede particular de 5 a 20 unidades em Guarulhos e São Paulo.
**Geração:** sem IA, nenhuma chamada paga. Sem aviso de IA.

## Texto da arte

- **Título (8 palavras):** Cada família recebe as fotos do seu filho.
- **Apoio (14 palavras):** A IA sugere quem está em cada foto. A escola confere antes de enviar.
- Peça com 22 palavras.

Filtro de `marketing/07-conformidade/regras-de-comunicacao.md`: passa. O título é o hero A da copy v2, sem "só" nem promessa de exclusividade; o apoio usa a forma "a IA sugere, a escola confere"; sem número, sem WhatsApp, sem recurso local, sem domínio.

## Layout

- 1080x1350, fundo Azul Caderno.
- Título Bricolage Grotesque 800, 108 px, branco, no terço de cima (y 96 a 435).
- Apoio Plus Jakarta Sans 500, 38 px, Névoa.
- Celular desenhado em HTML/CSS embaixo à direita: moldura Tinta, tela branca, cabeçalho em barras (sem texto), seis quadrados Névoa com um ícone genérico de imagem (sol e montanha), botão de baixar sem texto. Sem pessoa, sem rosto. Faísca Giz ao lado do celular e halo Tinta a 18% atrás dele, só decoração.
- Logo `aiescola-logo-branco.svg` (variação para Azul Caderno) a 60 px de altura, embaixo à esquerda.
- Margem lateral de 96 px no texto e 128 px no celular: o corte 3:4 da grade do perfil tira uns 34 px de cada lado e não pega nada essencial.

## Contraste

- Branco sobre Azul Caderno: 7,1:1 (tabela).
- **Névoa sobre Azul Caderno: 5,93:1, calculado.** Passa 4,5:1, mas o par não está na tabela do agente. Usado porque o pedido para a arte pede o apoio em Névoa. Se a revisão quiser só pares da tabela, troque `color: var(--nevoa)` por `#fff` no `.apoio`.

## Checklist

- Título com 8 palavras; peça com 22. Uma mensagem; CTA (seguir o perfil) fica na legenda.
- Acentos conferidos em recorte ampliado: "família", "está".
- Logo oficial, proporção medida 5,442 (igual ao viewBox do SVG), sem distorção.
- Tudo entre x 96 e 984 e entre y 86 e 1278, dentro da margem de 72 px.
- Sem criança, sem pessoa, sem foto.
- `render.mjs` sem erro de fonte.
