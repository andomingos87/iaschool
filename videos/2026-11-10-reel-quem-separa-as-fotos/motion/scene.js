/* Reel: Depois da festa, quem separa as fotos? — vertical 1080x1920, 23 s (v04, com narração).
 *
 * As mesmas fotos atravessam o vídeo: saem da pilha da festa, sobem para o evento, recebem a
 * sugestão da IA, passam pela conferência da escola e chegam ao celular da família.
 * Todos os dados são fictícios e as fotos são ilustrações sem rosto (regra de marca: nada de
 * foto real de criança). O vídeo não diz por onde o link chega à família.
 * Ajudantes em aie.js; padrões em .claude/skills/video-aiescola/references/motion.md.
 */
(function () {
  "use strict";
  const A = AIE.criar({ warp: [[0, 0]] });
  const { $, add, init, ic, spark, rng, fecho } = A;
  const world = add($("#palco"), `<div id="world"></div>`);
  const hud = $("#hud");
  const fim = $("#fecho");

  /* tempo: a virada da música cai em T0 e os eventos principais caem nas batidas (121 BPM) */
  const T0 = 1.98;
  const BEAT = 0.4951;
  const B = (n) => Math.round((T0 + n * BEAT) * 1000) / 1000;

  /* mapa de tempo: os tempos deste arquivo são os da v01. Cada trecho [início, duração, batidas]
   * no tempo escrito ganha (batidas > 0, fica mais lento) ou perde (batidas < 0, corte) batidas
   * inteiras, para tudo que vem depois continuar na batida.
   * v03 (narração frase a frase) pedia 3 batidas no gancho e a cena 2 inteira. v04 (narração
   * numa tomada só, mais solta e mais rápida): o gancho ganha 2 batidas e voltam os cortes da v02
   * nas cenas 2 e 4. */
  const SEGS = [[0.42, 1.3, 2], [4.7, 2 * BEAT, -2], [13.27, 2 * BEAT, -2]];
  const J = (t) => SEGS.reduce((s, [c, d, n]) => s + (Math.min(Math.max(t - c, 0), d) / d) * n * BEAT, t);
  const go = (el, at, dur, props, ease) => A.go(el, J(at), Math.max(J(at + dur) - J(at), 0.001), props, ease);
  const setAt = (el, at, props) => A.setAt(el, J(at), props);
  const sfx = (k, at) => A.sfx(k, J(at));
  const counter = (node, at, dur, a, b, fmt, ease) => A.counter(node, J(at), Math.max(J(at + dur) - J(at), 0.001), a, b, fmt, ease);

  function swap(a, b, at, dur = 0.16) {
    go(a, at, dur, { autoAlpha: 0 }, "power1.out");
    go(b, at, dur, { autoAlpha: 1 }, "power1.out");
  }
  function press(node, at) {
    go(node, at - 0.05, 0.05, { scale: 0.96 }, "power1.in");
    go(node, at, 0.2, { scale: 1 }, "back.out(2.4)");
  }

  /* ---------- fotos ilustradas (sem rosto, sem pessoa real) ----------
   * Cópia local do desenho de aie.foto: aqui a cena precisa da posição da cabeça para
   * animar o anel e o rótulo em HTML (sugestão → confirmado → "não é"). */
  const SKIES = [["#FFE9A8", "#F9A66E"], ["#E6EAF7", "#9DB0FF"], ["#FFE3CF", "#F7A36B"], ["#DCE6FF", "#7C93F0"], ["#FFF1C9", "#FFC56B"]];
  const GROUNDS = ["#E9D3A8", "#D8E7C5", "#E8DCC4"];
  const FLAGS = ["#2447D6", "#F26B1D", "#FFD25A", "#3BA55C", "#7C93F0", "#E8437A"];
  const SKINS = ["#F1C9A5", "#A86F4C", "#6B4532", "#E8B48F", "#C68A62"];
  const HAIRS = ["#2B1A10", "#1B1B1B", "#C98B4A", "#5A3A22", "#8A5A2B"];
  const SHIRTS = ["#7C93F0", "#3BA55C", "#0F1A3D", "#9DB0FF", "#F26B1D"];
  const LOOKS = {
    lia: { skin: "#D9A27A", hair: "#2B1A10", shirt: "#FFD25A", plaid: true, hat: true, pig: true },
    look: { skin: "#E8B48F", hair: "#8A5A2B", shirt: "#FFD25A", plaid: true, hat: true, pig: false },
    davi: { skin: "#A86F4C", hair: "#1B1B1B", shirt: "#2447D6", plaid: false, hat: false, pig: false },
    bia: { skin: "#F1C9A5", hair: "#C98B4A", shirt: "#E8437A", plaid: false, hat: false, pig: true },
  };
  const NAMES = { lia: "Lia M.", look: "Lia M.", davi: "Davi S.", bia: "Bia R." };
  let uid = 0;

  function figure(x, g, h, o) {
    const w = h * 0.62;
    const r = h * 0.27;
    const top = g - h;
    const hy = top - r * 0.82;
    let s = "";
    s += `<path d="M${x - w / 2} ${g} L${x - w / 2} ${top + w * 0.35} Q${x - w / 2} ${top} ${x} ${top} Q${x + w / 2} ${top} ${x + w / 2} ${top + w * 0.35} L${x + w / 2} ${g} Z" fill="${o.shirt}"/>`;
    if (o.plaid)
      s += `<path d="M${x - w / 2} ${top + h * 0.38} H${x + w / 2} M${x - w / 2} ${top + h * 0.66} H${x + w / 2} M${x - w * 0.14} ${top + 3} V${g} M${x + w * 0.2} ${top + 3} V${g}" stroke="#F26B1D" stroke-width="${Math.max(2, h * 0.035)}" opacity=".75"/>`;
    if (o.pig) s += `<circle cx="${x - r * 1.02}" cy="${hy + r * 0.25}" r="${r * 0.42}" fill="${o.hair}"/><circle cx="${x + r * 1.02}" cy="${hy + r * 0.25}" r="${r * 0.42}" fill="${o.hair}"/>`;
    s += `<circle cx="${x}" cy="${hy}" r="${r}" fill="${o.skin}"/>`;
    s += `<path d="M${x - r} ${hy - r * 0.08} A${r} ${r} 0 0 1 ${x + r} ${hy - r * 0.08} Z" fill="${o.hair}"/>`;
    if (o.hat)
      s += `<path d="M${x - r * 1.75} ${hy - r * 0.42} L${x + r * 1.75} ${hy - r * 0.42} L${x} ${hy - r * 1.95} Z" fill="#E8C66A"/><path d="M${x - r * 0.95} ${hy - r * 0.78} L${x + r * 0.95} ${hy - r * 0.78}" stroke="#C0392B" stroke-width="${r * 0.18}"/>`;
    return { s, head: { x, y: hy, r } };
  }

  /* cena de festa junina em 400×300; devolve o SVG e a cabeça da criança principal */
  function photo(seed, who, count) {
    const R = rng(seed * 7919 + 13);
    const id = "f" + uid++;
    const sky = SKIES[Math.floor(R() * SKIES.length)];
    const ground = GROUNDS[Math.floor(R() * GROUNDS.length)];
    let s = `<svg data-layout-ignore viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>`;
    s += `<rect width="400" height="300" fill="url(#${id}g)"/>`;
    const kind = Math.floor(R() * 3);
    if (kind === 0) {
      const bx = 20 + R() * 230;
      s += `<rect x="${bx}" y="124" width="140" height="96" fill="#fff" opacity=".92"/>`;
      for (let i = 0; i < 5; i++) s += `<path d="M${bx + i * 28} 124 L${bx + 28 + i * 28} 124 L${bx + 14 + i * 28} 98 Z" fill="${i % 2 ? "#F26B1D" : "#fff"}"/>`;
      s += `<rect x="${bx}" y="150" width="140" height="10" fill="#F26B1D" opacity=".85"/>`;
    } else if (kind === 1) {
      const fx = 50 + R() * 290;
      s += `<path d="M${fx - 34} 224 L${fx + 34} 208 M${fx - 34} 208 L${fx + 34} 224" stroke="#6B4532" stroke-width="9" stroke-linecap="round"/><path d="M${fx - 24} 212 Q${fx - 20} 172 ${fx} 150 Q${fx + 20} 172 ${fx + 24} 212 Z" fill="#F26B1D"/><path d="M${fx - 12} 212 Q${fx - 8} 186 ${fx} 172 Q${fx + 9} 188 ${fx + 12} 212 Z" fill="#FFD25A"/>`;
    } else {
      for (let i = 0; i < 3; i++) {
        const lx = 50 + R() * 300;
        const ly = 96 + R() * 46;
        s += `<line x1="${lx}" y1="${ly - 44}" x2="${lx}" y2="${ly - 14}" stroke="#0F1A3D" stroke-width="1.5" opacity=".35"/><rect x="${lx - 11}" y="${ly - 14}" width="22" height="30" rx="8" fill="${FLAGS[(i + seed) % FLAGS.length]}"/>`;
      }
    }
    s += `<rect y="216" width="400" height="84" fill="${ground}"/>`;
    const sag = 16 + R() * 16;
    const y0 = 30 + R() * 10;
    const n = 11;
    let line = "";
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      line += (i ? " L" : "M") + (-6 + t * 412).toFixed(1) + " " + (y0 + Math.sin(t * Math.PI) * sag).toFixed(1);
    }
    s += `<path d="${line}" stroke="#0F1A3D" stroke-width="1.5" fill="none" opacity=".4"/>`;
    for (let i = 0; i < n - 1; i++) {
      const t = (i + 0.5) / (n - 1);
      const x = -6 + t * 412;
      const y = y0 + Math.sin(t * Math.PI) * sag;
      s += `<path d="M${(x - 14).toFixed(1)} ${y.toFixed(1)} L${(x + 14).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y + 26).toFixed(1)} Z" fill="${FLAGS[(i + seed) % FLAGS.length]}"/>`;
    }
    const mainIdx = Math.floor(count / 2);
    const people = [];
    for (let i = 0; i < count; i++) {
      const x = 60 + ((i + 0.5) / count) * 280 + (R() - 0.5) * 30;
      const g = 270 + R() * 18;
      const h = (i === mainIdx ? 126 : 100) + R() * 22;
      const look =
        i === mainIdx
          ? LOOKS[who]
          : { skin: SKINS[Math.floor(R() * SKINS.length)], hair: HAIRS[Math.floor(R() * HAIRS.length)], shirt: SHIRTS[Math.floor(R() * SHIRTS.length)], hat: R() < 0.3, pig: R() < 0.3 };
      people.push({ x, g, h, look, main: i === mainIdx });
    }
    people.sort((a, b) => a.g - b.g);
    let head = null;
    for (const p of people) {
      const f = figure(p.x, p.g, p.h, p.look);
      if (p.main) head = f.head;
      s += f.s;
    }
    return { svg: s + "</svg>", head };
  }

  /* cartão de foto: 286×178, origem no centro; x e y são o canto de cima à esquerda em escala 1.
   * O rótulo dentro da foto é textura (data-layout-ignore): ele cresce no destaque e na revisão. */
  const PW = 286;
  const PHH = 178;
  const SC = PW / 400;
  const OY = (PHH - 300 * SC) / 2;
  function mk(parent, seed, who, count, plain) {
    const p = photo(seed, who, count);
    const hx = p.head.x * SC;
    const hy = p.head.y * SC + OY;
    const rr = (p.head.r + 13) * SC;
    const box = `left:${(hx - rr).toFixed(1)}px;top:${(hy - rr).toFixed(1)}px;width:${(2 * rr).toFixed(1)}px;height:${(2 * rr).toFixed(1)}px`;
    const tpos = `left:${hx.toFixed(1)}px;top:${(hy + rr + 3).toFixed(1)}px`;
    const marks = plain
      ? ""
      : `<div class="ring rq" style="${box}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="13" opacity=".9"/><circle cx="50" cy="50" r="46" fill="none" stroke="#F26B1D" stroke-width="8" stroke-dasharray="17 12" stroke-linecap="round"/></svg></div>
         <div class="ring rk" style="${box}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="13" opacity=".9"/><circle cx="50" cy="50" r="46" fill="none" stroke="#2447D6" stroke-width="8"/></svg></div>
         <div class="tag tq" data-layout-ignore style="${tpos}">${spark(15, "#F26B1D")}${NAMES[who]}?</div>
         <div class="tag tk" data-layout-ignore style="${tpos}">${ic("check", 17, "stroke-width:3.4")}${NAMES[who]}</div>
         <div class="tag tx" data-layout-ignore style="${tpos}">${ic("x", 17, "stroke-width:3.4")}Não é a Lia</div>`;
    const e = add(parent, `<div class="fo"><div class="img">${p.svg}</div><div class="veil"></div><div class="frame"></div><div class="lift"></div>${marks}<div class="okb">${ic("check", 22, "stroke-width:3.6")}</div></div>`);
    const o = { el: e, veil: $(".veil", e), frame: $(".frame", e), lift: $(".lift", e), okb: $(".okb", e) };
    init(o.veil, { autoAlpha: 0 });
    init(o.frame, { autoAlpha: 0 });
    init(o.lift, { autoAlpha: 0 });
    init(o.okb, { autoAlpha: 0, scale: 0.2 });
    if (!plain) {
      o.rq = $(".rq", e);
      o.rqs = $(".rq svg", e);
      o.rk = $(".rk", e);
      o.tq = $(".tq", e);
      o.tk = $(".tk", e);
      o.tx = $(".tx", e);
      init(o.rq, { autoAlpha: 0, scale: 0.3 });
      init(o.rqs, { rotation: 0 });
      init(o.rk, { autoAlpha: 0, scale: 1.35 });
      [o.tq, o.tk, o.tx].forEach((t) => init(t, { autoAlpha: 0, xPercent: -50, scale: 0.7 }));
    }
    return o;
  }
  /* canto (X, Y) com a foto em escala s */
  const pos = (X, Y, s) => ({ x: X + (PW * (s - 1)) / 2, y: Y + (PHH * (s - 1)) / 2, scale: s });
  /* centro (cx, cy) */
  const cen = (cx, cy) => ({ x: cx - PW / 2, y: cy - PHH / 2 });

  /* ---------- câmera: empurra, assenta em cada virada e chega perto das ações ----------
   * Origem do zoom em (540, 1040). Nos cliques da escola e nos toques da família a câmera
   * aproxima sem deixar o painel ou o celular subir para baixo do título (topo ≥ ~470 px). */
  init(world, { scale: 1, x: 0, y: 0, autoAlpha: 1 });
  [
    [0, 1.86, { scale: 1.08 }, "power1.in"], [1.86, 0.5, { scale: 1 }, "power3.out"], [2.36, 3.5, { scale: 1.03 }, "none"],
    [5.86, 0.45, { scale: 1 }, "power3.out"], [6.31, 2.05, { scale: 1.025 }, "none"], [8.4, 1.3, { scale: 1.055 }, "power2.out"],
    [9.72, 0.6, { scale: 1 }, "power3.inOut"],
    /* cena 4: perto da coluna da direita, onde ficam a foto errada e o botão */
    [10.32, 0.5, { scale: 1.22, x: -40 }, "power3.inOut"], [10.82, 1.95, { scale: 1.25, x: -45 }, "none"],
    [12.83, 0.5, { scale: 1, x: 0 }, "power3.inOut"],
    /* cena 5: perto do celular nos dois toques */
    [15.2, 0.5, { scale: 1.2, y: -30 }, "power3.inOut"], [15.7, 2.8, { scale: 1.22, y: -34 }, "none"],
    [18.55, 0.45, { scale: 1, y: 0 }, "power3.inOut"],
  ].forEach(([at, d, p, e]) => go(world, at, d, p, e));

  /* ---------- títulos (centralizados, com grifo em Giz) ---------- */
  /* lines: [[palavra | [palavra, classe, tempoDoGrifo]]] */
  function headline(lines, tIn, tOut, top) {
    const box = add(hud, `<div class="tit disp" style="top:${top}px"></div>`);
    const words = [];
    lines.forEach((ln, li) => {
      const row = add(box, `<div></div>`);
      ln.forEach((w, wi) => {
        const [txt, cls, uAt] = Array.isArray(w) ? w : [w, "", null];
        const s = add(row, `<span class="wd ${cls || ""}">${txt}${uAt != null ? '<i class="ul"></i>' : ""}</span>`);
        init(s, { y: 64, autoAlpha: 0, rotationX: -70 });
        go(s, tIn + li * 0.14 + wi * 0.06, 0.46, { y: 0, autoAlpha: 1, rotationX: 0 }, "back.out(1.5)");
        if (uAt != null) {
          const u = $(".ul", s);
          init(u, { scaleX: 0 });
          go(u, uAt, 0.34, { scaleX: 1 }, "power3.out");
        }
        words.push(s);
      });
    });
    words.forEach((s, i) => go(s, tOut + i * 0.02, 0.24, { y: -44, autoAlpha: 0 }, "power2.in"));
    return box;
  }

  /* marcador das quatro etapas */
  const pager = add(hud, `<div id="pager">${[0, 1, 2, 3].map(() => `<div class="dot"><i></i></div>`).join("")}</div>`);
  const dots = [...pager.querySelectorAll(".dot")];
  init(pager, { autoAlpha: 0, y: -10 });
  dots.forEach((d) => {
    init(d, { width: 20 });
    init($("i", d), { autoAlpha: 0 });
  });
  function step(n, at) {
    go(dots[n], at, 0.36, { width: 84 }, "power3.out");
    go($("i", dots[n]), at, 0.2, { autoAlpha: 1 }, "none");
    if (n > 0) go(dots[n - 1], at, 0.36, { width: 20 }, "power3.out");
  }

  /* ---------- peças do palco (a ordem no DOM é a ordem de pintura) ---------- */
  const panel = add(
    world,
    `<div id="panel">
      <div class="hd hdA" data-layout-allow-overlap><div class="ib">${ic("calendar", 36)}</div><div class="t">Festa junina 2026</div><div class="s">Escola Horizonte</div></div>
      <div class="hd hdB" data-layout-allow-overlap><div class="ib av">L</div><div class="t">Lia M.</div><div class="s">4 sugestões da IA</div></div>
      <div data-layout-allow-overlap class="chip work cUp">${ic("upload", 28)}<span>Enviando <b class="n" style="display:inline-block;min-width:34px;text-align:right">0</b> de 12</span></div>
      <div data-layout-allow-overlap class="chip ok cDone">${ic("checkc", 28)}12 fotos enviadas</div>
      <div data-layout-allow-overlap class="chip ai cAi">${spark(26, "#F26B1D")}IA sugerindo…</div>
      <div data-layout-allow-overlap class="chip ai cSug">${spark(26, "#F26B1D")}12 sugestões</div>
      <div data-layout-allow-overlap class="chip rev cRev">${ic("search", 26)}Em revisão</div>
      <div data-layout-allow-overlap class="chip ok cOk">${ic("checkc", 28)}Conferido pela escola</div>
      <div id="pbar"><i></i></div>
      <div id="drop"><div class="ic">${ic("upload", 56)}</div></div>
      <div id="btn" data-layout-allow-overlap><div class="st a">${ic("check", 38, "stroke-width:3")}Confirmar 4 fotos</div><div class="st b">${ic("check", 38, "stroke-width:3")}Confirmar 3 fotos</div><div class="st c">${ic("checkc", 40)}3 fotos confirmadas</div></div>
      <div id="foot">Só as fotos confirmadas vão para a família.</div>
    </div>`
  );
  const photos = add(world, `<div id="photos" style="position:absolute;inset:0"></div>`);
  const scanClip = add(world, `<div id="scanClip"><div id="scan"><div class="band"></div><div class="line"></div></div></div>`);
  add(
    world,
    `<div id="phone" data-layout-allow-overflow><div class="scr"><div class="isl"></div>
      <div class="stat" data-layout-ignore><span>18:42</span><span class="bat"><i></i></span></div>
      <div class="pane" id="pA"><div class="hint">Toque para abrir o álbum</div></div>
      <div class="pane" id="pB" data-layout-allow-overflow>
        <div class="url" data-layout-ignore>${ic("lock", 22)}aiescola.com.br</div><div class="load"></div>
        <div class="k" data-layout-ignore>${ic("lock", 20)}ÁLBUM PRIVADO</div>
        <div class="t">Festa junina 2026</div>
        <div class="s">Fotos em que a Lia foi<br/>confirmada pela escola</div>
        <div class="dl" data-layout-allow-overlap><div class="st a">${ic("download", 34)}Baixar as 3 fotos</div><div class="st b">${ic("checkc", 34)}3 fotos baixadas</div></div>
        <div class="fine" data-layout-ignore>O acesso tem prazo e a escola pode cancelar.</div>
      </div>
    </div></div>`
  );
  const phone = $("#phone");
  const link = add(world, `<div id="link"><span class="ic">${ic("link", 34, "stroke-width:2.4")}</span>Link do álbum</div>`);
  const cursor = add(
    world,
    `<div id="cursor"><svg width="71" height="92" viewBox="0 0 34 44"><path d="M3 2 L3 33 L10.5 26 L15.5 38 L21 35.6 L16 24 L26 24 Z" fill="#0F1A3D" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg><span class="who">Escola</span></div>`
  );
  const touch = add(world, `<div id="touch"></div>`);
  function ripple(parent, at, x, y) {
    const r = add(parent, `<div class="ripple"></div>`);
    init(r, { x, y, scale: 0.3, autoAlpha: 0 });
    setAt(r, at, { autoAlpha: 1 });
    go(r, at, 0.5, { scale: 1.5, autoAlpha: 0 }, "power2.out");
  }

  /* as 12 fotos do evento: Lia em 0, 4 e 8; a foto 10 é outra criança com a mesma roupa */
  const WHO = ["lia", "davi", "bia", "davi", "lia", "bia", "bia", "davi", "lia", "davi", "look", "bia"];
  const SEEDS = [101, 212, 305, 417, 502, 611, 726, 804, 915, 1023, 1108, 1217];
  const COUNTS = [3, 2, 3, 3, 3, 2, 3, 2, 3, 3, 3, 2];
  const P = WHO.map((w, i) => mk(photos, SEEDS[i], w, COUNTS[i], false));
  const slot = (i) => ({ x: 95 + (i % 3) * 302, y: 740 + Math.floor(i / 3) * 194 });

  /* =========================================================
   * CENA 1 — gancho: a pilha de fotos depois da festa (0 a 1,98 s)
   * ========================================================= */
  const PILE = [
    [300, 1100, -12, 1.22], [565, 1050, 6, 1.25], [805, 1120, 14, 1.2], [255, 1310, 8, 1.2], [525, 1270, -7, 1.3], [815, 1340, -15, 1.22],
    [385, 1480, -4, 1.2], [700, 1490, 10, 1.24], [545, 1160, -18, 1.15], [240, 1510, 15, 1.1], [865, 1505, -9, 1.12], [540, 1395, 3, 1.34],
  ];
  const FROM = [null, null, null, null, null, null, [-420, 1560, -40], [1500, 1420, 38], [-420, 1010, 30], [300, 2300, -30], [1500, 1120, -34], [640, 2320, 24]];
  P.forEach((p, i) => {
    const [cx, cy, rot, sc] = PILE[i];
    const f = FROM[i];
    init(p.frame, { autoAlpha: 1 });
    if (!f) {
      init(p.el, Object.assign(cen(cx, cy), { rotation: rot, scale: sc, autoAlpha: 1, zIndex: 0 }));
    } else {
      const land = B(-3 + Math.floor((i - 6) / 2)) + (i % 2) * 0.09;
      init(p.el, Object.assign(cen(f[0], f[1]), { rotation: f[2], scale: sc * 1.15, autoAlpha: 1, zIndex: 0 }));
      go(p.el, land - 0.36, 0.5, Object.assign(cen(cx, cy), { rotation: rot, scale: sc }), "back.out(1.25)");
      if (i % 2 === 0) sfx("pop", land);
    }
  });

  /* mais fotos chegando pelas laterais, abaixo do título, e transbordando o quadro */
  const extraBox = add(world, `<div style="position:absolute;inset:0"></div>`);
  const XLAND = [
    [130, 1180, -20, 1.2], [960, 1235, 18, 1.18], [140, 1460, 12, 1.22], [945, 1430, -14, 1.2], [420, 1640, 8, 1.15],
    [690, 1655, -10, 1.18], [790, 985, 16, 1.12], [300, 990, -9, 1.12], [540, 1590, -4, 1.25], [40, 1330, 25, 1.1],
  ];
  const XS = [1301, 1402, 1503, 1604, 1705, 1806, 1907, 2008, 2109, 2210];
  const extras = XLAND.map(([cx, cy, rot, sc], i) => {
    const p = mk(extraBox, XS[i], ["davi", "bia", "lia", "bia", "davi", "lia", "bia", "davi", "bia", "davi"][i], 2 + (i % 2), true);
    const land = 0.22 + i * 0.14;
    init(p.frame, { autoAlpha: 1 });
    /* entram pela lateral, numa curva que nunca passa por cima do título (y ≥ 760);
     * as primeiras já estão no ar no quadro 0 */
    const side = cx < 540 ? -1 : 1;
    const t0 = Math.max(0, land - 0.5);
    const k = land - 0.5 < 0 ? (0.5 - land) / 0.5 : 0;
    const x0 = cx + side * 720 * (1 - k);
    const y0 = Math.max(760, cy - 260 * (1 - k));
    init(p.el, Object.assign(cen(x0, y0), { rotation: rot - side * 40 * (1 - k), scale: sc * 1.1, autoAlpha: 1 }));
    go(p.el, t0, land - t0, Object.assign(cen(cx, cy), { rotation: rot, scale: sc }), "power2.in");
    if (i % 3 === 1) sfx("pop", land);
    /* vão para o envio junto com as outras */
    go(p.el, 1.9 + i * 0.05, 0.45, Object.assign(cen(540, 1150), { rotation: 0, scale: 0.35, autoAlpha: 0 }), "power3.in");
    return p;
  });
  sfx("impacto", 0);

  const hook = add(
    hud,
    `<div id="hook" data-layout-allow-overlap><div class="l1">Depois da festa,</div>
      <div class="disp big"><span class="wd">quem</span><span class="wd">separa</span></div>
      <div class="disp big"><span class="ug"><span class="wd">as</span><span class="wd">fotos?</span><i class="ul"></i></span></div></div>`
  );
  const hl1 = $(".l1", hook);
  const hw = [...hook.querySelectorAll(".wd")];
  const hul = $(".ul", hook);
  /* a pergunta inteira já está na tela no quadro 0; só assenta com um tranco */
  init(hl1, { y: 0, autoAlpha: 1 });
  init(hul, { scaleX: 0, autoAlpha: 1 });
  hook.style.transformOrigin = "540px 160px";
  init(hook, { scale: 1.12 });
  go(hook, 0, 0.42, { scale: 1 }, "back.out(2.2)");
  hw.forEach((w) => init(w, { y: 0, autoAlpha: 1, rotationX: 0 }));
  go(hul, 0.14, 0.34, { scaleX: 1 }, "power3.out");
  /* sai de baixo para cima: a linha de baixo libera primeiro o lugar do painel */
  go(hul, 1.72, 0.12, { autoAlpha: 0 }, "none");
  [hw[3], hw[2], hw[1], hw[0], hl1].forEach((w, i) => go(w, 1.72 + i * 0.035, 0.17, { y: -50, autoAlpha: 0 }, "power2.in"));

  /* =========================================================
   * CENA 2 — a escola sobe todas as fotos (1,98 a 5,94 s)
   * ========================================================= */
  const hdA = $(".hdA", panel);
  const hdB = $(".hdB", panel);
  const chips = { up: $(".cUp", panel), done: $(".cDone", panel), ai: $(".cAi", panel), sug: $(".cSug", panel), rev: $(".cRev", panel), ok: $(".cOk", panel) };
  const pbar = $("#pbar", panel);
  const pfill = $("#pbar i", panel);
  const drop = $("#drop", panel);
  const btn = $("#btn", panel);
  const bA = $(".a", btn);
  const bB = $(".b", btn);
  const bC = $(".c", btn);
  const foot = $("#foot", panel);
  init(panel, { autoAlpha: 0, y: 70, scale: 0.94 });
  init(hdA, { autoAlpha: 1 });
  init(hdB, { autoAlpha: 0 });
  Object.values(chips).forEach((c) => init(c, { autoAlpha: 0 }));
  init(chips.up, { autoAlpha: 1 });
  init(pbar, { autoAlpha: 1 });
  init(pfill, { scaleX: 0 });
  init(drop, { autoAlpha: 1 });
  init(btn, { autoAlpha: 0, y: 30, scale: 1 });
  init(bA, { autoAlpha: 1 });
  init(bB, { autoAlpha: 0 });
  init(bC, { autoAlpha: 0 });
  init(foot, { autoAlpha: 0 });

  go(panel, 1.84, 0.46, { autoAlpha: 1, y: 0, scale: 1 }, "power3.out");
  headline([["A", "escola", "sobe"], [["todas", "u", B(2)], "as", "fotos."]], B(0) + 0.05, 5.7, 305);
  go(pager, B(0), 0.3, { autoAlpha: 1, y: 0 }, "power2.out");
  step(0, B(0));
  sfx("whoosh", B(0));

  const FLY0 = 1.86;
  const GAP = 0.14;
  P.forEach((p, i) => {
    const t = FLY0 + i * GAP;
    setAt(p.el, t, { zIndex: 2 });
    go(p.el, t, 0.55, Object.assign({ rotation: 0, scale: 1 }, slot(i)), "power3.inOut");
    go(p.frame, t + 0.1, 0.35, { autoAlpha: 0 }, "power1.out");
    go(p.veil, t + 0.15, 0.3, { autoAlpha: 0.58 }, "none");
    go(p.veil, t + 0.65, 0.3, { autoAlpha: 0 }, "power1.out");
    setAt(p.el, t + 0.56, { zIndex: 0 });
    if (i % 3 === 1) sfx("pop", t + 0.55);
  });
  go(drop, 2.5, 0.5, { autoAlpha: 0 }, "power1.out");
  const UP0 = FLY0 + 0.65;
  const UPD = 11 * GAP + 0.3;
  go(pfill, UP0, UPD, { scaleX: 1 }, "none");
  counter($(".n", panel), UP0, UPD, 0, 12, String, "none");
  swap(chips.up, chips.done, 4.35);
  sfx("tic", 4.35);

  /* =========================================================
   * CENA 3 — a IA sugere (5,94 a 9,90 s)
   * ========================================================= */
  const scan = $("#scan");
  const hIA = headline([["A", ["IA", "ia", null], ["sugere.", "u", B(10)]]], B(8), 9.68, 360);
  const spk = add($(".ia", hIA), `<span class="spk">${spark(38, "#F26B1D")}</span>`);
  init(spk, { scale: 0, rotation: -120 });
  go(spk, B(9), 0.4, { scale: 1, rotation: 0 }, "back.out(2.6)");
  step(1, B(8));
  swap(chips.done, chips.ai, B(9) + 0.1);
  sfx("whoosh", B(8));

  /* a linha cruza o meio de cada fileira numa batida: B(9), B(10), B(11) e B(12) */
  const VEL = 194 / BEAT;
  const lineAt = (t) => 93 + (t - B(9)) * VEL;
  const S0 = 5.9;
  const S1 = B(9) + (830 - 93) / VEL;
  init(scanClip, { autoAlpha: 0 });
  init(scan, { y: lineAt(S0) - 170 });
  go(scanClip, S0, 0.12, { autoAlpha: 1 }, "none");
  go(scan, S0, S1 - S0, { y: lineAt(S1) - 170 }, "none");
  go(scanClip, S1 - 0.2, 0.2, { autoAlpha: 0 }, "none");
  P.forEach((p, i) => {
    const t = B(9 + Math.floor(i / 3)) + (i % 3) * 0.07;
    go(p.rq, t, 0.34, { autoAlpha: 1, scale: 1 }, "back.out(2.2)");
    go(p.tq, t + 0.08, 0.3, { autoAlpha: 1, scale: 1 }, "back.out(2)");
    go(p.rqs, t, 12.6 - t, { rotation: 38 * (12.6 - t) }, "none");
    if (i % 3 === 0) sfx("pop", t);
  });
  swap(chips.ai, chips.sug, B(12) + 0.25);

  /* destaque: uma sugestão de perto */
  const SPOT = B(13);
  setAt(P[0].el, SPOT, { zIndex: 5 });
  go(P[0].el, SPOT, 0.55, Object.assign(cen(540, 1110), { scale: 2.5 }), "power3.inOut");
  go(P[0].lift, SPOT, 0.3, { autoAlpha: 1 }, "none");
  P.forEach((p, i) => i && go(p.veil, SPOT, 0.3, { autoAlpha: 0.62 }, "none"));
  sfx("faisca", B(14));

  /* =========================================================
   * CENA 4 — a escola confere (9,90 a 14,85 s)
   * ========================================================= */
  const REV = [[0, 95, 740], [4, 548, 740], [8, 95, 1028], [10, 548, 1028]];
  const RS = 1.528;
  const M0 = 9.75;
  REV.forEach(([gi, X, Y], k) => {
    const p = P[gi];
    go(p.el, M0 + k * 0.04, 0.6, pos(X, Y, RS), "power3.inOut");
    if (gi) go(p.veil, M0, 0.3, { autoAlpha: 0 }, "none");
  });
  go(P[0].lift, M0, 0.4, { autoAlpha: 0 }, "none");
  setAt(P[0].el, M0 + 0.7, { zIndex: 0 });
  [1, 2, 3, 5, 6, 7, 9, 11].forEach((gi, k) => go(P[gi].el, M0 + k * 0.02, 0.3, { autoAlpha: 0, scale: 0.85 }, "power2.in"));
  swap(hdA, hdB, M0 + 0.05, 0.3);
  swap(chips.sug, chips.rev, M0 + 0.1);
  go(pbar, M0, 0.25, { autoAlpha: 0 }, "none");
  go(btn, 9.9, 0.4, { autoAlpha: 1, y: 0 }, "back.out(1.4)");
  go(foot, 10.1, 0.3, { autoAlpha: 1 }, "none");
  headline([["A", "escola", ["confere.", "u", B(18)]]], B(16), 14.3, 360);
  step(2, B(16));
  sfx("whoosh", B(16) - 0.05);

  /* o cursor é a pessoa da escola */
  const D = P[10];
  const C1 = B(18);
  const C2 = B(20);
  const CONF = B(21);
  const ptD = { x: 790, y: 1120 };
  const ptBtn = { x: 800, y: 1404 };
  init(cursor, { x: 1140, y: 1640, autoAlpha: 0, scale: 1 });
  function click(at, pt) {
    sfx("clique", at);
    go(cursor, at - 0.07, 0.07, { scale: 0.86 }, "power1.in");
    go(cursor, at, 0.14, { scale: 1 }, "power1.out");
    ripple(world, at, pt.x, pt.y);
  }
  go(cursor, 10.0, 0.15, { autoAlpha: 1 }, "none");
  go(cursor, 10.05, 0.7, ptD, "power2.inOut");
  click(C1, ptD);
  go(D.rq, C1 + 0.02, 0.16, { autoAlpha: 0, scale: 0.8 }, "power2.in");
  go(D.tq, C1 + 0.02, 0.14, { autoAlpha: 0, scale: 0.7 }, "power2.in");
  go(D.tx, C1 + 0.14, 0.3, { autoAlpha: 1, scale: 1 }, "back.out(2)");
  go(D.veil, C1 + 0.02, 0.25, { autoAlpha: 0.5 }, "none");
  go(D.el, C1 + 0.02, 0.3, pos(548 + 10, 1028 + 6, RS * 0.955), "power2.out");
  swap(bA, bB, C1 + 0.1);
  go(btn, C1 + 0.1, 0.1, { scale: 1.035 }, "power1.out");
  go(btn, C1 + 0.2, 0.25, { scale: 1 }, "back.out(2)");
  sfx("tic", C1 + 0.12);

  go(cursor, C1 + 0.3, 0.6, ptBtn, "power2.inOut");
  click(C2, ptBtn);
  press(btn, C2);
  [0, 4, 8].forEach((gi, k) => {
    const p = P[gi];
    const t = C2 + 0.08 + k * 0.12;
    go(p.rq, t, 0.14, { autoAlpha: 0, scale: 1.2 }, "power1.in");
    go(p.rk, t + 0.04, 0.3, { autoAlpha: 1, scale: 1 }, "back.out(2.2)");
    go(p.tq, t, 0.12, { autoAlpha: 0 }, "none");
    go(p.tk, t + 0.06, 0.28, { autoAlpha: 1, scale: 1 }, "back.out(2)");
    sfx("tic", t + 0.04);
  });
  swap(bB, bC, CONF);
  swap(chips.rev, chips.ok, CONF);
  go(btn, CONF, 0.1, { scale: 1.04 }, "power1.out");
  go(btn, CONF + 0.1, 0.3, { scale: 1 }, "back.out(2)");
  sfx("mensagem", CONF);
  go(cursor, CONF + 0.2, 0.55, { x: 1160, y: 1700 }, "power2.in");
  go(cursor, CONF + 0.6, 0.15, { autoAlpha: 0 }, "none");

  /* =========================================================
   * CENA 5 — a família recebe (14,85 a 19,80 s)
   * ========================================================= */
  const X0 = B(25);
  const pB = $("#pB");
  [0, 4, 8].forEach((gi, k) => go(P[gi].el, X0 + k * 0.05, 0.42, Object.assign(cen(540, 1040), { scale: 0.3, autoAlpha: 0 }), "power3.in"));
  go(D.el, X0, 0.3, { autoAlpha: 0 }, "none");
  go(panel, X0 + 0.05, 0.4, { autoAlpha: 0, y: -40, scale: 0.95 }, "power2.in");

  init(link, { x: 540, y: 1040, xPercent: -50, yPercent: -50, scale: 0.4, autoAlpha: 0 });
  go(link, X0 + 0.36, 0.4, { scale: 1, autoAlpha: 1 }, "back.out(1.9)");
  sfx("pop", X0 + 0.4);

  init(phone, { y: 1500, rotation: 7, autoAlpha: 1 });
  go(phone, X0 + 0.3, 0.8, { y: 0, rotation: 0 }, "power3.out");
  sfx("whoosh", X0 + 0.5);
  go(link, X0 + 0.95, 0.35, { y: 1072, scale: 0.92 }, "power2.inOut");
  headline([["A", "família", ["recebe.", "u", B(28)]]], B(26), 19.12, 360);
  step(3, B(26));

  /* toque no link: o álbum abre */
  const TAP1 = B(28);
  const TAP2 = B(32);
  init(touch, { x: 760, y: 1500, scale: 1, autoAlpha: 0 });
  function tap(at) {
    sfx("toque", at);
    go(touch, at - 0.08, 0.08, { scale: 0.72 }, "power1.in");
    go(touch, at, 0.2, { scale: 1 }, "back.out(2)");
  }
  go(touch, TAP1 - 0.6, 0.15, { autoAlpha: 1 }, "none");
  go(touch, TAP1 - 0.55, 0.45, { x: 690, y: 1082 }, "power2.inOut");
  tap(TAP1);
  go(link, TAP1 - 0.06, 0.06, { scale: 0.86 }, "power1.in");
  go(link, TAP1, 0.16, { scale: 0.92 }, "back.out(2)");

  const load = $(".load", pB);
  const dl = $(".dl", pB);
  const dA = $(".a", dl);
  const dB = $(".b", dl);
  const meta = [$(".k", pB), $(".t", pB), $(".s", pB)];
  const fine = $(".fine", pB);
  const hint = $("#pA .hint");
  init(hint, { autoAlpha: 1 });
  setAt(hint, TAP1 + 0.56, { autoAlpha: 0 });
  init(pB, { yPercent: 100 });
  init(load, { scaleX: 0, autoAlpha: 1 });
  init(dl, { autoAlpha: 0, y: 24, scale: 1 });
  init(dA, { autoAlpha: 1 });
  init(dB, { autoAlpha: 0 });
  init(fine, { autoAlpha: 0 });
  meta.forEach((m) => init(m, { autoAlpha: 0, y: 18 }));
  go(pB, TAP1 + 0.1, 0.45, { yPercent: 0 }, "power3.out");
  go(link, TAP1 + 0.16, 0.2, { autoAlpha: 0, scale: 0.7 }, "power2.in");
  go(touch, TAP1 + 0.2, 0.5, { x: 720, y: 1560 }, "power2.inOut");
  go(load, TAP1 + 0.15, 0.35, { scaleX: 1 }, "power1.inOut");
  go(load, TAP1 + 0.5, 0.15, { autoAlpha: 0 }, "none");
  meta.forEach((m, i) => go(m, TAP1 + 0.28 + i * 0.06, 0.3, { autoAlpha: 1, y: 0 }, "power2.out"));

  const ALB = [[0, 28, 332, 476 / PW], [4, 28, 642, 231 / PW], [8, 273, 642, 231 / PW]].map(([gi, X, Y, s], k) => {
    const p = mk(pB, SEEDS[gi], WHO[gi], COUNTS[gi], true);
    const to = pos(X, Y, s);
    init(p.el, { x: to.x, y: to.y + 30, scale: s * 0.8, autoAlpha: 0 });
    const t = B(29) + k * 0.12;
    go(p.el, t, 0.4, { y: to.y, scale: s, autoAlpha: 1 }, "back.out(1.7)");
    sfx("pop", t);
    return p;
  });
  go(dl, B(30) - 0.1, 0.35, { autoAlpha: 1, y: 0 }, "back.out(1.5)");
  go(fine, B(30) + 0.15, 0.3, { autoAlpha: 1 }, "none");

  /* toque em "Baixar as 3 fotos" */
  go(touch, TAP2 - 0.6, 0.48, { x: 735, y: 1472 }, "power2.inOut");
  tap(TAP2);
  press(dl, TAP2);
  ALB.forEach((p, k) => {
    const t = TAP2 + 0.14 + k * 0.12;
    go(p.okb, t, 0.3, { autoAlpha: 1, scale: 1 }, "back.out(2.6)");
    sfx("tic", t);
  });
  swap(dA, dB, B(33));
  go(dl, B(33), 0.1, { scale: 1.04 }, "power1.out");
  go(dl, B(33) + 0.1, 0.3, { scale: 1 }, "back.out(2)");
  sfx("mensagem", B(33));
  go(touch, B(33) + 0.1, 0.4, { x: 760, y: 1620, autoAlpha: 0 }, "power2.in");

  /* =========================================================
   * CENA 6 — fecho: logo e convite (19,80 a 24 s)
   * ========================================================= */
  /* o azul nasce da tela do celular e toma o quadro; depois entra o fecho da marca (aie.fecho),
   * com a Faísca pousando no "i" na batida B(38) */
  const F0 = 19.26;
  go(pager, 19.12, 0.25, { autoAlpha: 0 }, "none");
  const flood = add(fim, `<div id="flood"></div>`);
  init(flood, { left: 274, top: 614, width: 532, height: 1122, borderRadius: 72, autoAlpha: 0 });
  go(flood, F0, 0.12, { autoAlpha: 1 }, "power1.out");
  go(flood, F0 + 0.08, 0.5, { left: -40, top: -40, width: 1160, height: 2000, borderRadius: 0 }, "power3.inOut");
  sfx("whoosh", F0 + 0.33);
  setAt(world, F0 + 0.62, { autoAlpha: 0 });

  /* o símbolo cai enquanto o azul ainda abre, e o convite entra logo depois do pouso da Faísca
   * e fica até o fim (mais de 3 s). aie.fecho trabalha no tempo final, por isso J(). */
  const EM = B(37) - 0.92;
  const F = fecho(fim, { em: J(EM) });
  F.fundo.style.display = "none"; /* o azul já vem da tela do celular */
  const cta = add(fim, `<div class="cta" style="top:1060px"><div class="pill">Agende uma demonstração</div></div>`);
  init(cta, { autoAlpha: 0, scale: 0.85, xPercent: -50, x: 0 });
  cta.style.transform = "";
  go(cta, B(38) - 0.12, 0.45, { autoAlpha: 1, scale: 1 }, "back.out(1.8)");
  sfx("pop", B(38) - 0.05);

  A.fim();
})();
