# Brief: peça 3 da semana 1, carrossel "os caminhos de sempre"

**Data:** 31/10/2026. **Status:** para revisão. Não publicado nem agendado.
**Fonte da copy:** `marketing/05-conteudo/novembro-2026-semana-1.md`, seção "3.", tabela "Texto dos cards" e bloco "Pedido para a arte". Copy aprovada para arte; títulos e apoios usados sem nenhuma troca.
**Calendário:** Sex 06/11, Instagram, carrossel de 8 cards (semana 1 de novembro, tema da época).
**Público:** dono ou direção de rede particular de 5 a 20 unidades em Guarulhos e São Paulo.
**Geração:** nenhuma chamada paga. A capa reaproveita `social/2026-10-31-formatura-onde-vao-as-fotos/fundo-1.png` (copiado para esta pasta como `fundo-1.png`; `gpt-image-2.5-flare`, 1088x1360, medium, gerado em 31/10/2026 para a outra peça).

Filtro de `marketing/07-conformidade/regras-de-comunicacao.md`: passa em todos os cards. Card 7 usa "fotos em que o filho foi confirmado" e "a IA sugere, a escola confere"; nenhum card cita WhatsApp, número, recurso local, conformidade legal, "grupo da turma" ou domínio. O card 3 cita autorização de forma geral; o doc da semana deixa isso "a confirmar".

## Layout

Família visual comum em `carrossel.css`. Margem lateral de 96 px em todos os cards.

| Card | Fundo | Texto | Elemento |
| --- | --- | --- | --- |
| 1 | `fundo-1.png` com véu Tinta no topo | Título branco, "para onde?" em Giz; apoio branco | Aviso "Imagem gerada por IA" embaixo à esquerda; seta Giz embaixo à direita (sem texto) |
| 2 a 6 | Papel | Título Tinta (Bricolage 800, 96 px), apoio Tinta (Plus Jakarta 500, 44 px) | Ícone SVG Azul Caderno em bloco Névoa: pasta, celular com grade de perfil, câmera, três setas saindo do mesmo ponto, lupa |
| 7 | Azul Caderno | Branco | Mesmo celular-álbum da peça 2 (seis quadrados Névoa, sem pessoa) |
| 8 | Tinta | Pergunta branca; "Conte nos comentários." em Giz | Logo `aiescola-logo-escuro.svg`, faísca Giz |

Numeração "n/8" de 28 px no canto de cima, à direita, nos cards 2 a 8: Azul Caderno sobre Papel (6,6:1), branco sobre Azul Caderno (7,1:1), `#9DB0FF` sobre Tinta (8,2:1). Sem logo nos cards 1 a 7, para os textos alternativos do doc continuarem exatos.

## Compensação na capa

O fundo tem cortina limpa só até uns 33% da altura, e título e apoio descem até y 521 (39%). Véu do topo próprio: 0,9 a 0,82 de 0% a 42% (y 567), some em 56%, cobrindo toda a faixa do texto antes do capelo e da câmera. Véu de baixo curto: 0,82 até 13% (de y 1175 para baixo), some em 22%, cobrindo o aviso de IA. Branco e Giz sobre véu Tinta de 0,82 ou mais.

Inspeção do fundo (herdada do brief da peça de formatura e conferida de novo): sem pessoa, sem criança, sem texto, sem marca; a lente da câmera tem marquinhas que não formam letra.

## Fora do checklist (não corrigido, porque a copy está travada)

- **Card 5:** o título "Numa rede, cada unidade pode ir por um caminho" tem 9 palavras; o checklist pede até 8. Saiu em 3 linhas a 96 px, legível no card.

## Acréscimo na legenda

A legenda do doc não traz o aviso de IA. Acrescentei a linha "Imagem gerada por inteligência artificial." antes das hashtags (regra 7 de `regras-de-comunicacao.md` e checklist do agente: capa com visual de IA). O resto da legenda está igual ao doc.

## Checklist

- Uma mensagem e um CTA (comentar) no carrossel. Cada card com até 25 palavras.
- Acentos conferidos em recorte ampliado de cada card: "vão", "famílias", "família", "não", "Fotógrafo", "fotógrafo", "é", "três", "comentários".
- Logo oficial no card 8, proporção medida 5,442 (igual ao viewBox), sem distorção.
- Texto em par da tabela ou sobre véu de 0,82 ou mais.
- Tudo entre x 96 e 984 e entre y 72 e 1278. Capa sem nada essencial nas laterais (corte 3:4 da grade).
- Aviso "Imagem gerada por IA" na capa e na legenda. Cards 2 a 8 sem IA.
- Sem criança, sem pessoa.
- `render.mjs` sem erro de fonte nos 8 cards.
