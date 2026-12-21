import { describe, expect, it } from "vitest";
import indexHtml from "../../index.html?raw";
import landingSource from "../pages/landing.tsx?raw";

/**
 * Frases reprovadas em marketing/07-conformidade/regras-de-comunicacao.md e na
 * tabela de certo e errado de marketing/02-marca/voz-e-tom.md. A landing é
 * pública: nenhuma delas pode voltar ao texto da página nem às descrições do
 * index.html.
 */
const REPROVADAS: [RegExp, string][] = [
  [/nunca as de outro aluno|fotos de outro aluno/i, "promessa de exclusividade: colega aparece em foto de grupo"],
  [/só (com )?as fotos/i, 'promessa com "só", que lê como exclusividade'],
  [/ECA Digital|LGPD/i, "declaração de conformidade: só volta depois da revisão jurídica"],
  [/milhares de fotos|em minutos/i, "número não medido"],
  [/(agrupad[ao]s|filtrar?) por evento/i, "álbum agrupado por evento não está publicado"],
  [/baixam quando quiserem/i, "o acesso ao álbum tem prazo"],
  [/sai identificada como tal/i, "o aviso de IA está na mensagem de compartilhamento, não na imagem"],
  [/Leve o próximo evento/i, "convite a usar com foto real de aluno"],
];

describe("copy da landing", () => {
  it.each([
    ["src/pages/landing.tsx", landingSource],
    ["index.html", indexHtml],
  ])("%s não traz frase reprovada nas regras de comunicação", (_file, source) => {
    const found = REPROVADAS.filter(([pattern]) => pattern.test(source)).map(([pattern, why]) => `${pattern}: ${why}`);
    expect(found).toEqual([]);
  });

  it("mantém a promessa na forma aprovada", () => {
    expect(landingSource).toContain("as fotos em que o próprio filho foi confirmado");
    expect(landingSource).toContain("Outras crianças podem aparecer nas fotos que a família recebe?");
  });
});
