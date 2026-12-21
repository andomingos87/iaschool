# Brief: depois da formatura, onde vão parar as fotos?

**Data:** 31/10/2026. **Status:** peça para revisão. Não publicada nem agendada.
**Calendário:** semana 1 de novembro de 2026 (3 a 6/11), tema "Depois da formatura, onde vão parar as fotos?" (`marketing/05-conteudo/calendario-novembro-2026.md`). Pilar Rotina, abre pela dor. Jurídico: não (o texto não fala de autorização nem de dado de criança).
**Orçamento:** 1 chamada paga, qualidade medium. Sem segunda geração.

| Campo | Entendimento |
| --- | --- |
| Objetivo | Abrir a conversa pela dor do fim de ano (as fotos da formatura se perdem) e convidar para a demonstração. |
| Canal e formato | Instagram feed 4:5. PNG final 1080x1350, IA em 1088x1360. |
| Público | Direção e coordenação de escolas particulares. Tom: controle e prova. |
| Mensagem principal | Depois da formatura, cada família recebe as fotos em que o filho foi confirmado pela escola. |
| CTA | Agende uma demonstração. Sem domínio nem link na arte; na legenda, `[LINK DA DEMONSTRAÇÃO]`. |
| Visual | Formatura sem pessoas: capelos sobre cadeiras dobráveis, canudos de diploma, uma câmera. Terço de cima livre para o título. |

## Trocas em relação ao brief

| Brief | Peça | Regra |
| --- | --- | --- |
| "as fotos ficam prontas em minutos" | Saiu da arte. Na legenda entra "a equipe sobe todas as fotos do evento de uma vez". | Regra 3 de `marketing/07-conformidade/regras-de-comunicacao.md` (número não medido). A tabela "Outras promessas sem base no produto" do mesmo arquivo cita "ficam prontas em minutos" como texto a não reutilizar, e `marketing/02-marca/voz-e-tom.md` troca "Fotos prontas em minutos" por "O evento inteiro sobe de uma vez". |
| "cada família recebe as fotos do seu filho" | "Cada família recebe as fotos em que o filho foi confirmado." | A frase do brief não é proibida (é o hero A da copy v2), mas foto de formatura é quase sempre de turma: colegas aparecem. A revisão ECA do calendário ([OBSERVAR] sobre entrega) pede "fotos em que o filho foi confirmado pela escola" nas peças sobre entrega, e o achado [BLOQUEIA] das regras de comunicação proíbe a leitura de que só o filho aparece. |
| "Com a AIESCOLA," | Saiu do texto; o logo oficial fica logo abaixo. | Limite de 25 palavras na peça. |

## Texto da peça

- **Título (7 palavras):** Depois da formatura, onde vão parar as fotos?
- **Apoio (11 palavras):** Cada família recebe as fotos em que o filho foi confirmado.
- **CTA (3 palavras):** Agende uma demonstração
- **Aviso (4 palavras):** Imagem gerada por IA
- **Total:** 25 palavras.

Fontes: título do calendário de novembro; apoio na forma da copy v2, seção Segurança ("só as fotos em que o próprio filho foi confirmado pela escola", sem o "só"); CTA da copy v2 e da regra 8.

## Visual e geração

Ver `prompt-1.txt`. Formatura escolar sem nenhuma pessoa, fotografia editorial, paleta da marca, área livre no alto.

Uma chamada: `gpt-image-2.5-flare`, 1088x1360, medium (`fundo-1.json`).

## Inspeção de `fundo-1.png`

- **Sem pessoa, sem criança, sem mão, sem rosto.** Só cadeiras dobráveis, capelos, canudos, câmera e confete.
- **Sem texto legível nem marca.** A câmera não tem nome de fabricante. O anel da lente tem marquinhas que imitam a gravação de uma lente real: ampliadas 3 vezes, não formam letra nem número, e no PNG final a câmera tem uns 140 px de largura. Aceito, mas fica para a revisão humana conferir.
- **Paleta:** cortina Tinta, capelos azul-marinho, borla Giz, laço Azul Caderno, canudos Papel, brilho quente no chão. Sem cor fora da paleta dominando.
- **Área livre menor que a pedida.** A cortina limpa vai até uns 33% da altura, não 45%. O texto desce até uns 36%.

**Compensação:** véu do topo próprio (0,9 a 0,82 de 0% a 39%, some em 54%), cobrindo toda a faixa do título e do apoio; as cadeiras do fundo, desfocadas, ficam sob a transição. Véu de baixo curto (0,82 até 17%, some em 27%) para o logo, o botão e o aviso, sem escurecer o capelo e a câmera.

## Checklist do PNG final

- Título com 7 palavras; peça com 25 palavras contando o aviso.
- Uma mensagem, um CTA, sem domínio nem link.
- Acentos conferidos em recorte: "vão", "família", "demonstração".
- Logo `aiescola-logo-escuro.svg` (fundo escuro), inteiro, a 56 px de altura.
- Texto branco e Giz sobre véu Tinta de 0,82 ou mais; botão branco sobre Azul Caderno (7,1:1).
- Tudo dentro da margem de 72 px; nada essencial encostado na lateral (corte 3:4 da grade).
- Aviso "Imagem gerada por IA" na arte e "Imagem gerada por inteligência artificial." na legenda.
- `render.mjs` sem erro de fonte.
