/* Carrossel C02 — "A família não precisa baixar mais um aplicativo."
 * Feed 4:5, 1080x1350. 6 cards de 5 s (30 s no total), cortados em um MP4 por card.
 * Fonte da pauta: planilha "AIESCOLA - Conteúdos para Instagram", aba Carrossel, C02.
 * Sem rosto, sem WhatsApp, sem dizer por onde o link chega (cuidados da pauta).
 */
(function () {
  "use strict";
  const A = AIE.criar({ warp: [[0, 0]] });
  const { add, init, go, setAt, ic, toque, aperta } = A;
  const K = CARDS.criar(A, { n: 6, d: 5 });

  /* celular desenhado, sempre no mesmo lugar: arrastar para o lado parece a mesma tela mudando */
  const CEL_TOP = 500;
  function celular(c) {
    const bal = add(c.el, `<div class="bal" data-layout-ignore></div>`);
    const cel = add(bal, `<div class="cel" style="top:${CEL_TOP}px"><div class="tela"><div class="ilha"></div></div></div>`);
    K.balanca(bal, c, c.T + 0.15, { amp: 7, per: 1.6 });
    return { cel, tela: cel.querySelector(".tela") };
  }
  const linkCard = (tela) =>
    add(tela, `<div class="lk"><div class="lk-ic">${ic("link", 40)}</div><div><b>Fotos da formatura</b><span>Toque para abrir</span></div></div>`);
  const grade = (tela, top, n = 6) => {
    const g = add(tela, `<div class="grade" style="top:${top}px"></div>`);
    const tiles = [];
    for (let k = 0; k < n; k++) tiles.push(add(g, `<div class="tile">${ic("images", 54)}<i class="ok">${ic("check", 26)}</i></div>`));
    return { g, tiles };
  };
  const cabecalho = (tela) =>
    add(tela, `<div class="cab"><b>Álbum da família</b><span>Confirmadas pela escola</span></div>`);

  /* CARD 1 — capa */
  {
    const c = K.card(0);
    K.titulo(c, ["A família não precisa", ["baixar mais um aplicativo.", "az"]], { size: 86 });
    const { tela } = celular(c);
    const app = add(tela, `<div class="app">${ic("download", 96)}</div>`);
    const btn = add(tela, `<div class="instalar">Instalar</div>`);
    aperta(btn, c.T + 0.9);
    toque(tela, c.T + 0.9, 194, 418);
    const x = add(tela, `<svg class="xis" viewBox="0 0 300 300"><line class="dr" pathLength="1" x1="40" y1="40" x2="260" y2="260"/><line class="dr" pathLength="1" x1="260" y1="40" x2="40" y2="260"/></svg>`);
    K.desenha(x, c.T + 1.3, { dur: 0.32, passo: 0.2, ease: "power3.out" });
    init(app, { opacity: 1 });
    init(btn, { opacity: 1 });
    go(app, c.T + 1.45, 0.4, { opacity: 0.35 });
    go(btn, c.T + 1.45, 0.4, { opacity: 0.35 });
  }

  /* CARD 2 — chega um link */
  {
    const c = K.card(1);
    K.titulo(c, ["O responsável", ["recebe um link.", "az"]]);
    const { tela } = celular(c);
    tela.classList.add("nevoa");
    const lk = linkCard(tela);
    init(lk, { y: -200, autoAlpha: 0 });
    go(lk, c.T + 0.4, 0.6, { y: 0, autoAlpha: 1 }, "back.out(1.4)");
    const anel = add(tela, `<div class="pulso"></div>`);
    init(anel, { scale: 1, autoAlpha: 0 });
    for (let k = 0; k < 3; k++) {
      const t = c.T + 1.2 + k * 1.1;
      setAt(anel, t - 0.01, { scale: 1, autoAlpha: 0.9 });
      go(anel, t, 0.9, { scale: 1.9, autoAlpha: 0 }, "power2.out");
    }
  }

  /* CARD 3 — abre no celular, sem instalar */
  {
    const c = K.card(2);
    K.titulo(c, ["Abre no celular,", ["sem instalar nada.", "az"]]);
    const { tela } = celular(c);
    tela.classList.add("nevoa");
    linkCard(tela);
    toque(tela, c.T + 1.1, 194, 132);
    const pag = add(tela, `<div class="pag"><div class="barra">${ic("lock", 26)}<i></i></div><div class="carrega"><i></i></div></div>`);
    init(pag, { y: 840 });
    go(pag, c.T + 1.35, 0.5, { y: 0 }, "power3.out");
    const fill = pag.querySelector(".carrega i");
    init(fill, { scaleX: 0 });
    go(fill, c.T + 1.75, 0.8, { scaleX: 1 }, "power1.inOut");
    const cab = cabecalho(pag);
    K.sobe(cab, c.T + 2.6, { de: 30, dur: 0.4 });
    const { tiles } = grade(pag, 230);
    tiles.forEach((t, k) => {
      t.classList.add("vazio");
      K.pop(t, c.T + 2.75 + k * 0.08, { de: 0.85 });
    });
  }

  /* CARD 4 — fotos em que o filho foi confirmado */
  {
    const c = K.card(3);
    K.titulo(c, ["Aparecem as fotos em que", ["o filho foi confirmado pela escola.", "az"]], { size: 72 });
    const { tela } = celular(c);
    cabecalho(tela);
    const { tiles } = grade(tela, 160);
    tiles.forEach((t, k) => {
      const img = t.querySelector("svg");
      init(img, { opacity: 0.25 });
      go(img, c.T + 0.7 + k * 0.16, 0.3, { opacity: 1 });
      init(t, { scale: 1 });
      go(t, c.T + 0.7 + k * 0.16, 0.14, { scale: 1.06 }, "power1.out");
      go(t, c.T + 0.84 + k * 0.16, 0.2, { scale: 1 }, "back.out(2)");
      const ok = t.querySelector(".ok");
      K.pop(ok, c.T + 0.8 + k * 0.16, { de: 0.2 });
    });
  }

  /* CARD 5 — baixa de uma vez */
  {
    const c = K.card(4);
    K.titulo(c, ["Baixa as fotos", ["de uma vez.", "az"]]);
    const { tela } = celular(c);
    cabecalho(tela);
    const { g, tiles } = grade(tela, 160, 4);
    tiles.forEach((t) => t.querySelector(".ok").classList.add("on"));
    const btn = add(tela, `<div class="baixar">${ic("download", 34)}<span>Baixar fotos</span></div>`);
    K.pop(btn, c.T + 0.6, { de: 0.8 });
    toque(tela, c.T + 1.3, 194, 605);
    aperta(btn, c.T + 1.3);
    const prog = add(tela, `<div class="prog"><i></i></div>`);
    init(prog, { autoAlpha: 0 });
    go(prog, c.T + 1.45, 0.2, { autoAlpha: 1 });
    const pf = prog.querySelector("i");
    init(pf, { scaleX: 0 });
    go(pf, c.T + 1.5, 1.1, { scaleX: 1 }, "power1.inOut");
    init(g, { opacity: 1 });
    go(g, c.T + 2.6, 0.3, { opacity: 0.12 });
    const pronto = add(tela, `<div class="pronto"><div class="bola">${ic("check", 84)}</div><b>Pronto</b></div>`);
    K.pop(pronto, c.T + 2.7, { de: 0.3, dur: 0.5 });
  }

  /* CARD 6 — prazo e cancelamento; convite */
  {
    const c = K.card(5, { fundo: "tinta" });
    K.titulo(c, ["O acesso tem prazo.", ["E a escola pode cancelar o link.", "gz"]], { size: 80 });
    const box = add(
      c.el,
      `<div class="acesso" data-layout-ignore>
        <div class="lk-ic">${ic("link", 44)}</div>
        <div class="txt"><b>Link do álbum</b><span class="rel">${ic("clock", 30)}Com prazo</span></div>
        <div class="chave"><i></i></div>
      </div>`
    );
    const ponteiro = add(box.querySelector(".rel"), `<span class="pt"></span>`);
    K.balanca(ponteiro, c, c.T + 0.8, { prop: "rotation", amp: 40, per: 1.2 });
    const chave = box.querySelector(".chave");
    const bolinha = chave.querySelector("i");
    init(bolinha, { x: 0 });
    init(chave, { backgroundColor: "#2447D6" });
    toque(c.el, c.T + 1.1, 902, 650);
    go(bolinha, c.T + 1.15, 0.28, { x: -46 }, "power2.inOut");
    go(chave, c.T + 1.15, 0.28, { backgroundColor: "#8A93AD" });
    const estado = add(box, `<div class="estado"><span class="on">Ativo</span><span class="off">Cancelado</span></div>`);
    const on = estado.querySelector(".on");
    const off = estado.querySelector(".off");
    init(on, { autoAlpha: 1 });
    init(off, { autoAlpha: 0 });
    go(on, c.T + 1.2, 0.2, { autoAlpha: 0 });
    go(off, c.T + 1.25, 0.2, { autoAlpha: 1 });
    K.apoio(c, "Mande para quem cuida das fotos na sua escola.", { top: 880, t: 1.6, classe: "gz", estilo: "font-size:46px" });
    K.logo(c, { branco: true, top: 1150, t: 2.0, altura: 70 });
  }

  A.fim();
})();
