# Brief: fotos da festa junina

**Data:** 31/10/2026. **Status:** post de teste do pipeline (uma chamada paga, qualidade medium). Não publicar.

| Campo | Entendimento |
| --- | --- |
| Objetivo | Mostrar à escola que as fotos do evento chegam a cada família separadas por aluno, com autorização registrada. Validar o pipeline de ponta a ponta. |
| Canal e formato | Instagram feed 4:5. PNG final 1080x1350, IA em 1088x1360. |
| Público | Direção e coordenação de escolas. Tom: controle e prova. |
| Mensagem principal | As fotos do evento são separadas por aluno e cada responsável recebe só as fotos em que o filho aparece, com a autorização registrada. |
| CTA | aiescola.com.br |
| Visual | Festa junina escolar no pátio, fim de tarde, bandeirinhas. Sem pessoas (nenhum rosto de criança). Terço superior livre para o título. |

## Ajustes em relação ao pedido

- **"Prontas em minutos" saiu.** Nenhum tempo de entrega aparece em `artifacts/iaschool-app/src/pages/landing.tsx` nem em `AGENTS.md`. `marketing/07-conformidade/regras-de-comunicacao.md` cita essa frase como "tempo não medido, não reutilizar", e `marketing/02-marca/voz-e-tom.md` dá "Fotos prontas em minutos" como exemplo do que não escrever. O único número no repositório (~7 min para 2.000 fotos, `docs/spike-reconhecimento-facial.md`) é de um spike numa máquina local, sem a revisão humana que vem antes da entrega.
- **"Só as fotos do seu filho" virou "só as fotos em que o filho aparece".** `marketing/07-conformidade/regras-de-comunicacao.md` marca como BLOQUEIA a promessa de que a família nunca vê outro aluno: as entregas usam foto nítida e colegas aparecem em foto de grupo. A forma nova é literalmente verdadeira.

## Texto da peça

- **Título (7 palavras):** As fotos da festa, separadas por aluno.
- **Apoio (15 palavras):** Cada responsável recebe só as fotos em que o filho aparece, com a autorização registrada.
- **CTA:** aiescola.com.br
- Total na peça: 23 palavras.

Fontes das afirmações: `landing.tsx` (hero: "separa por aluno", "a equipe confere"; selo "Autorização registrada") e `marketing/03-canais/landing/copy-landing-v2.md` (hero B, item de segurança "só as fotos em que o próprio filho foi confirmado").
