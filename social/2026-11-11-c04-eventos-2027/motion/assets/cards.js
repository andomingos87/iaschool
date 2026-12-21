/* Kit dos carrosséis em motion da AIESCOLA (4:5, 1080x1350).
 *
 * Uma composição por carrossel: cada card ocupa uma janela de D segundos
 * (card i vai de i*D a (i+1)*D). O render sai inteiro e o ffmpeg corta um MP4 por
 * card. Por isso cada card aparece e some entre quadros (T - 0,02 s), nunca no
 * quadro do corte.
 *
 * Usa os ajudantes de aie.js (init, go, setAt, add). Tudo determinístico.
 */
(function () {
  "use strict";

  function criar(A, o) {
    const { init, go, setAt, add, $ } = A;
    const D = o.d;
    const N = o.n;
    const palco = $("#palco");

    /* card(i, { fundo: "papel" | "tinta" | "azul", numero: true }) */
    function card(i, op = {}) {
      const T = i * D;
      const el = add(palco, `<section class="card card-${op.fundo || "papel"}"></section>`);
      init(el, { autoAlpha: i === 0 ? 1 : 0 });
      if (i > 0) setAt(el, T - 0.02, { autoAlpha: 1 });
      if (i < N - 1) setAt(el, T + D - 0.02, { autoAlpha: 0 });
      if (op.numero !== false && i > 0) add(el, `<span class="numero">${i + 1}/${N}</span>`);
      return { el, T, D, i };
    }

    /* título palavra por palavra. linhas: ["texto", ["texto", "az"]] (classe por linha) */
    function titulo(c, linhas, op = {}) {
      const box = add(c.el, `<h1 class="tt" style="top:${op.top ?? 150}px;font-size:${op.size ?? 84}px;${op.estilo || ""}"></h1>`);
      const t0 = c.T + (op.t ?? 0.12);
      let k = 0;
      linhas.forEach((ln) => {
        const [txt, cls] = Array.isArray(ln) ? ln : [ln, ""];
        const l = add(box, `<div class="ln ${cls}"></div>`);
        txt.split(" ").forEach((w) => {
          const s = add(l, `<span class="wd">${w}</span>`);
          /* padrão: título já na tela no 1º quadro, que vira a miniatura do card no Instagram */
          if (op.anima) {
            init(s, { y: 38, autoAlpha: 0 });
            go(s, t0 + k * 0.06, 0.5, { y: 0, autoAlpha: 1 }, "back.out(1.6)");
          }
          k++;
        });
      });
      return box;
    }

    /* texto de apoio que sobe e aparece */
    function apoio(c, html, op = {}) {
      const p = add(c.el, `<p class="ap ${op.classe || ""}" style="top:${op.top}px;${op.estilo || ""}">${html}</p>`);
      init(p, { y: 24, autoAlpha: 0 });
      go(p, c.T + (op.t ?? 0.6), 0.5, { y: 0, autoAlpha: 1 }, "power2.out");
      return p;
    }

    /* entra com escala */
    function pop(el, at, op = {}) {
      init(el, { scale: op.de ?? 0.6, autoAlpha: 0 });
      go(el, at, op.dur ?? 0.42, { scale: 1, autoAlpha: 1 }, op.ease || "back.out(1.8)");
      return el;
    }

    /* sobe de baixo */
    function sobe(el, at, op = {}) {
      init(el, { y: op.de ?? 60, autoAlpha: 0 });
      go(el, at, op.dur ?? 0.55, { y: 0, autoAlpha: 1 }, op.ease || "power3.out");
      return el;
    }

    /* desenha os traços (path, line, circle, polyline com pathLength="1" e class="dr") */
    function desenha(root, at, op = {}) {
      const ps = root.matches && root.matches(".dr") ? [root] : [...root.querySelectorAll(".dr")];
      ps.forEach((p, k) => {
        const t = at + k * (op.passo ?? 0.12);
        init(p, { strokeDashoffset: 1, opacity: 0 }); /* opacidade 0: a ponta redonda de traço vazio vira um pingo */
        setAt(p, t, { opacity: 1 });
        go(p, t, op.dur ?? 0.6, { strokeDashoffset: 0 }, op.ease || "power2.inOut");
      });
    }

    /* movimento de espera, ida e volta, até o fim do card. Use num invólucro só dele. */
    function balanca(el, c, de, op = {}) {
      const prop = op.prop || "y";
      const amp = op.amp ?? 10;
      const per = op.per ?? 1.6;
      const base = prop === "scale" ? 1 : 0;
      init(el, { [prop]: base });
      let t = de;
      let lado = 1;
      const fim = c.T + c.D;
      while (t + per / 2 <= fim + 0.001) {
        go(el, t, per / 2, { [prop]: base + lado * amp }, "sine.inOut");
        lado = -lado;
        t += per / 2;
      }
    }

    /* logo oficial, centralizado embaixo */
    function logo(c, op = {}) {
      const arq = op.branco ? "aiescola-logo-branco.svg" : "aiescola-logo.svg";
      const box = add(c.el, `<div class="logo" style="top:${op.top ?? 1170}px"><img src="assets/${arq}" style="height:${op.altura ?? 72}px"/></div>`);
      init(box, { autoAlpha: 0, y: 16 });
      go(box, c.T + (op.t ?? 1.2), 0.5, { autoAlpha: 1, y: 0 }, "power2.out");
      return box;
    }

    return { D, N, card, titulo, apoio, pop, sobe, desenha, balanca, logo };
  }

  window.CARDS = { criar };
})();
