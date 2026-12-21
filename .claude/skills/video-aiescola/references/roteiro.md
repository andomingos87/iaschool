# Roteiro

O roteiro é onde o vídeo é decidido. Ele fica em `roteiro.md` (molde criado pelo
`novo_video.py`) e vai para a pessoa aprovar antes de qualquer animação.

## Tabela cena a cena

| # | Tempo | O que se vê | Texto na tela | Narração |
| --- | --- | --- | --- | --- |

- **O que se vê:** ação concreta ("o cursor arrasta a pasta 'Festa junina' para a área de envio"), não adjetivo.
- **Texto na tela:** 2 a 6 palavras por linha, no máximo 2 linhas. Complementa a narração; não repete palavra por palavra.
- **Narração:** frase curta, verbo de ação, vocabulário de escola. Escreva AIESCOLA em caixa alta; o `narrar.py` cuida da pronúncia.
- **Rótulos do app entre aspas** e iguais ao código: abra o componente em `artifacts/iaschool-app/src/` e copie o texto.

## Medir antes de animar

- Voz calma: cerca de 2,3 palavras por segundo. Some as palavras de cada cena e confira se cabe no tempo. Frase que não cabe pede cena mais longa ou texto mais curto; voz acelerada soa apressada.
- Deixe 0,3–0,5 s de respiro entre falas e um trecho só de música na virada (no vídeo de apresentação, a entrada do logo).
- Fecho: 4–6 s, com a marca falada quando o logotipo aparece.

## Filtro de comunicação

Passe cada frase por `marketing/07-conformidade/regras-de-comunicacao.md` e registre
as trocas no `roteiro.md`. As que mais aparecem em vídeo:

| Não diga | Diga |
| --- | --- |
| "A IA identifica cada aluno" | "A IA sugere quem está em cada foto. Uma pessoa da escola confere." |
| "Só o seu filho aparece", "nunca as de outro aluno" | "As fotos em que o seu filho foi confirmado" |
| "Em minutos", "milhares de fotos" | "O evento inteiro, de uma vez." |
| "De acordo com o ECA Digital", "100% seguro" | "A família autoriza cada uso e pode retirar a autorização." |
| "Baixam quando quiserem" | (o acesso tem prazo; não prometa) |
| "Use com seus alunos agora" | "Agende uma demonstração" |

WhatsApp: veja a decisão vigente no `SKILL.md` (seção "Decisões que são da pessoa").

## Estruturas por tipo

**Reel, TikTok, Shorts (15–30 s).**
1. Gancho (0–2 s): a dor ou a pergunta, em texto grande ("Depois do evento, começa o trabalho que ninguém vê.").
2. Virada (2–4 s): a marca ou o produto entra.
3. Três passos curtos, um por cena, cada um com uma ação visível na tela.
4. Fecho (4–5 s): logotipo, assinatura, "Agende uma demonstração".

**Story (8–15 s).** Uma ideia, um convite. Texto grande no terço de cima, ação no meio, convite no fim.

**Promocional (30–40 s).** O fluxo do produto contado por quem usa: a escola no computador (cursor), a família no celular. Modelo completo em `videos/2026-11-10-apresentacao-motion/roteiro.md`.

**Tutorial (45–90 s, um assunto).**
1. Título com o resultado ("Como subir as fotos de um evento").
2. Passos numerados na tela (1, 2, 3), cada um com a tela do app recriada, o cursor indo ao botão certo e o clique.
3. Narração no imperativo e com o nome exato do botão ("Clique em 'Enviar fotos'").
4. Fecho curto com o que acontece depois e onde pedir ajuda ou demonstração.
Tutorial mostra só o que está publicado (confira no `BACKLOG.md`).

**Animação, vinheta, abertura (3–8 s).** Símbolo 3D, logotipo abrindo, Faísca pousando no "i" (`aie.fecho` já faz isso), no máximo uma frase.

## A ideia que funcionou

No vídeo de apresentação: "o cursor é a escola e o celular é a família". A escola
autoriza, sobe, confere e aprova no computador; a família recebe no celular. Uma
metáfora assim, dita em uma linha no topo do roteiro, guia todas as cenas.
