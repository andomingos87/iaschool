/* Carrossel C08 — "E se a IA errar?"
 * Feed 4:5, 1080x1350. 5 cards de 5 s (25 s no total), cortados em um MP4 por card.
 * Fonte da pauta: planilha "AIESCOLA - Conteúdos para Instagram", aba Carrossel, C08.
 * A IA sugere (anel tracejado Faísca, rótulo com "?"), a escola confere e corrige
 * (anel Azul, rótulo confirmado). Foto é marcador sem rosto. Sem taxa de acerto.
 * Nomes fictícios: Lia M. e Theo S.
 */
(function () {
  "use strict";
  const A = AIE.criar({ warp: [[0, 0]] });
  const { add, init, go, setAt, ic, spark, cursor, aperta } = A;
  const K = CARDS.criar(A, { n: 5, d: 5 });

  /* cartão de revisão: marcador de foto sem rosto, anel e rótulo */
  function revisao(pai, op) {
    const w = op.w;
    const h = Math.round(w * 0.86);
    const r = Math.round(w * 0.15);
    const cx = w / 2;
    const cy = Math.round(h * 0.42);
    const fs = Math.max(28, Math.round(w * 0.085));
    const el = add(
      pai,
      `<div class="rev" style="left:${op.x}px;top:${op.y}px;width:${w}px">
        <div class="ft" style="height:${h}px">
          <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#C5CDE6"/><path d="M${cx - r * 2.1} ${h} Q${cx - r * 2.1} ${cy + r * 1.35} ${cx} ${cy + r * 1.35} Q${cx + r * 2.1} ${cy + r * 1.35} ${cx + r * 2.1} ${h} Z" fill="#C5CDE6"/></svg>
          <div class="anel ia" style="left:${cx - r * 1.55}px;top:${cy - r * 1.55}px;width:${r * 3.1}px;height:${r * 3.1}px"></div>
          <div class="anel ok" style="left:${cx - r * 1.55}px;top:${cy - r * 1.55}px;width:${r * 3.1}px;height:${r * 3.1}px"></div>
          <div class="erro"></div>
        </div>
        <div class="rot" style="font-size:${fs}px">
          <span class="chip ia">${spark(Math.round(fs * 0.8))}${op.nome}</span>
          <span class="chip ok">${ic("check", Math.round(fs * 0.9))}${op.certo || ""}</span>
        </div>
      </div>`
    );
    const q = (s) => el.querySelector(s);
    const parts = { el, ia: q(".anel.ia"), ok: q(".anel.ok"), chipIa: q(".chip.ia"), chipOk: q(".chip.ok"), erro: q(".erro"), w, h };
    init(parts.ia, { autoAlpha: 1 });
    init(parts.ok, { autoAlpha: 0, scale: 0.7 });
    init(parts.chipIa, { autoAlpha: 1 });
    init(parts.chipOk, { autoAlpha: 0 });
    init(parts.erro, { autoAlpha: 0 });
    return parts;
  }
  /* anel tracejado girando: a IA ainda está sugerindo */
  function gira(anel, c, de) {
    init(anel, { rotation: 0 });
    go(anel, de, c.T + c.D - de, { rotation: 120 }, "none");
  }
  /* a escola corrige: troca o rótulo e o anel */
  function corrige(p, at) {
    go(p.ia, at, 0.2, { autoAlpha: 0 });
    go(p.ok, at, 0.35, { autoAlpha: 1, scale: 1 }, "back.out(2)");
    go(p.chipIa, at, 0.15, { autoAlpha: 0 });
    go(p.chipOk, at + 0.1, 0.25, { autoAlpha: 1 });
  }

  /* CARD 1 — capa */
  {
    const c = K.card(0);
    K.titulo(c, ["E se a IA", ["errar?", "az"]], { size: 150 });
    const bal = add(c.el, `<div class="giro" data-layout-ignore></div>`);
    const p = revisao(bal, { x: 300, y: 520, w: 480, nome: "Lia M.?" });
    init(bal, { rotation: -4 });
    gira(p.ia, c, c.T);
    const x = add(c.el, `<svg class="xis" viewBox="0 0 300 300" data-layout-ignore><line class="dr" pathLength="1" x1="40" y1="40" x2="260" y2="260"/><line class="dr" pathLength="1" x1="260" y1="40" x2="40" y2="260"/></svg>`);
    K.desenha(x, c.T + 1.1, { dur: 0.3, passo: 0.18, ease: "power3.out" });
    [1.3, 1.38, 1.46, 1.54].forEach((t, k) => go(bal, c.T + t, 0.08, { rotation: k % 2 ? -7 : -1 }, "power1.inOut"));
    go(bal, c.T + 1.62, 0.2, { rotation: -4 }, "power2.out");
    K.balanca(x, c, c.T + 2.0, { prop: "scale", amp: 0.04, per: 1.4 });
  }

  /* CARD 2 — ela erra; a IA só sugere */
  {
    const c = K.card(1);
    K.titulo(c, ["Ela erra.", ["A IA só sugere quem está na foto.", "az"]], { size: 80 });
    const nomes = ["Lia M.?", "Theo S.?", "Lia M.?"];
    const ps = nomes.map((n, k) => {
      const box = add(c.el, `<div class="giro" data-layout-ignore></div>`);
      const p = revisao(box, { x: 96 + k * 309, y: 620, w: 270, nome: n });
      gira(p.ia, c, c.T);
      init(p.el, { y: 0 });
      return { box, p };
    });
    /* a terceira sugestão está errada: o cartão treme e ganha o contorno Faísca */
    const errado = ps[2];
    go(errado.p.erro, c.T + 1.3, 0.25, { autoAlpha: 1 });
    init(errado.box, { rotation: 0 });
    [1.35, 1.43, 1.51, 1.59].forEach((t, k) => go(errado.box, c.T + t, 0.08, { rotation: k % 2 ? -3 : 3 }, "power1.inOut"));
    go(errado.box, c.T + 1.67, 0.15, { rotation: 0 });
    const alerta = add(c.el, `<div class="alerta" data-layout-ignore style="left:${96 + 2 * 309 + 206}px;top:596px">!</div>`);
    K.pop(alerta, c.T + 1.4, { de: 0.2 });
    K.balanca(alerta, c, c.T + 2.0, { amp: 8, per: 1.2 });
  }

  /* CARD 3 — alguém da escola confere e corrige */
  {
    const c = K.card(2);
    K.titulo(c, ["Por isso, a escola", ["confere e corrige.", "az"]], { size: 88 });
    const p = revisao(c.el, { x: 300, y: 470, w: 480, nome: "Lia M.?", certo: "Theo S." });
    p.el.setAttribute("data-layout-ignore", "");
    setAt(p.erro, c.T, { autoAlpha: 1 });
    gira(p.ia, c, c.T);
    const cur = cursor(c.el, { x: 1000, y: 1250, scale: 1.25, autoAlpha: 0 });
    cur.ir(c.T + 0.3, 0.7, { x: 560, y: 940, autoAlpha: 1 });
    cur.clique(c.T + 1.15, { x: 560, y: 935 });
    aperta(p.chipIa.parentNode, c.T + 1.15);
    corrige(p, c.T + 1.25);
    go(p.erro, c.T + 1.25, 0.2, { autoAlpha: 0 });
    cur.ir(c.T + 1.6, 0.6, { x: 860, y: 1180 });
    const selo = add(c.el, `<div class="selo" data-layout-ignore>${ic("check", 34)}Corrigido</div>`);
    K.pop(selo, c.T + 1.7, { de: 0.4 });
    K.balanca(selo, c, c.T + 2.3, { amp: 6, per: 1.4 });
  }

  /* CARD 4 — a escola aprova; fica registrado */
  {
    const c = K.card(3);
    K.titulo(c, ["A escola aprova o que vai", ["para cada família.", "az"]], { size: 76 });
    const painel = add(
      c.el,
      `<div class="painel" data-layout-ignore>
        <div class="topo"><b>Fica registrado</b><span class="aprovar">${ic("check", 30)}Aprovar</span></div>
      </div>`
    );
    const linhas = ["Sugestão corrigida", "Aprovado pela escola", "O que foi enviado"];
    const btn = painel.querySelector(".aprovar");
    const cur = cursor(c.el, { x: 1000, y: 1250, scale: 1.25, autoAlpha: 0 });
    cur.ir(c.T + 0.3, 0.6, { x: 870, y: 540, autoAlpha: 1 });
    cur.clique(c.T + 1.0, { x: 870, y: 535 });
    aperta(btn, c.T + 1.0);
    cur.ir(c.T + 1.3, 0.5, { x: 1010, y: 700, autoAlpha: 0 });
    linhas.forEach((txt, k) => {
      const row = add(painel, `<div class="linha"><span class="ck">${ic("check", 30)}</span><b>${txt}</b><span class="hora">14:3${2 + k}</span></div>`);
      K.sobe(row, c.T + 1.3 + k * 0.35, { de: 30, dur: 0.4 });
    });
  }

  /* CARD 5 — convite */
  {
    const c = K.card(4, { fundo: "azul" });
    K.titulo(c, ["Quer ver uma correção", "acontecendo?"], { size: 84 });
    const p = revisao(c.el, { x: 405, y: 400, w: 270, nome: "Lia M.?", certo: "Theo S." });
    p.el.setAttribute("data-layout-ignore", "");
    gira(p.ia, c, c.T);
    corrige(p, c.T + 1.0);
    const cta = add(c.el, `<div class="cta-bal"><div class="pilula">Agende uma demonstração</div></div>`);
    K.pop(cta, c.T + 0.5, { de: 0.8 });
    K.balanca(cta.firstElementChild, c, c.T + 1.4, { prop: "scale", amp: 0.03, per: 1.3 });
    K.apoio(c, "Com material de teste.", { top: 905, t: 0.8, estilo: "text-align:center" });
    K.logo(c, { branco: true, top: 1150, t: 1.2, altura: 70 });
  }

  A.fim();
})();
