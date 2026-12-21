/* {{TITULO}} — {{FORMATO}} {{LARG}}x{{ALT}}, {{DUR}} s.
 *
 * Cena de exemplo do molde da skill video-aiescola: título, fotos ilustradas com a
 * sugestão da IA, legenda queimada (fora do 16:9) e o fecho da marca. Troque as cenas
 * pelas do roteiro. Ajudantes em aie.js; padrões e armadilhas em
 * .claude/skills/video-aiescola/references/motion.md.
 */
(function () {
  "use strict";
  const A = AIE.criar({ warp: [[0, 0]] });
  const { DUR, LARG, ALT, FORMATO, $, add, init, go, sfx, foto, titulo, legendas, fecho } = A;
  const palco = $("#palco");
  const hud = $("#hud");

  /* CENA 1 — gancho */
  titulo(hud, [["Depois do evento,", 0.3], ["começa o trabalho.", 0.75]], 2.9);

  /* CENA 2 — fotos ilustradas entram; a IA marca uma sugestão */
  const horizontal = FORMATO === "horizontal";
  const cols = horizontal ? 4 : 2;
  const linhas = horizontal ? 1 : 2;
  const gap = Math.round(LARG * 0.025);
  const larg = { horizontal: 0.78, vertical: 0.84, feed: 0.7, quadrado: 0.6 }[FORMATO];
  const w = Math.round((LARG * larg - gap * (cols - 1)) / cols);
  const h = Math.round(w * 0.75);
  const x0 = (LARG - (w * cols + gap * (cols - 1))) / 2;
  const y0 = ALT * { horizontal: 0.42, vertical: 0.36, feed: 0.38, quadrado: 0.36 }[FORMATO];
  const ESTRELA = { skin: "#D9A27A", hair: "#2B1A10", shirt: "#FFD25A", plaid: true, hat: true, pig: true };
  for (let i = 0; i < cols * linhas; i++) {
    const c = i % cols;
    const l = Math.floor(i / cols);
    const destaque = i === 1;
    const card = add(palco, `<div class="ph" style="left:${x0 + c * (w + gap)}px;top:${y0 + l * (h + gap)}px;width:${w}px;height:${h}px">${foto(40 + i, destaque ? { destaque: ESTRELA, anel: "ia", rotulo: "Lia M.?" } : {})}</div>`);
    const t = 3.1 + i * 0.12;
    init(card, { autoAlpha: 0, y: 40, scale: 0.92 });
    go(card, t, 0.45, { autoAlpha: 1, y: 0, scale: 1 }, "back.out(1.6)");
    sfx("pop", t);
    go(card, DUR - 4.9, 0.35, { autoAlpha: 0, y: -30 }, "power2.in");
  }
  titulo(hud, [["A IA sugere.", 3.4], ["A escola confere.", 4.4]], DUR - 5.0);

  /* legenda queimada: reels, stories, TikTok e Shorts são vistos sem som */
  const FECHO = DUR - 4.5;
  if (!horizontal && window.FALAS && window.FALAS.length) legendas($("#legendas"), window.FALAS, { ate: A.W(FECHO) });

  /* CENA 3 — fecho */
  fecho($("#fecho"), { em: FECHO, slogan: "Fotos da escola, entregues a cada família.", cta: "Agende uma demonstração", site: "aiescola.com.br" });

  A.fim();
})();
