/* AIESCOLA — motion da hero da landing (16,5 s em loop, 540×540 lógico, fundo transparente).
 * Quatro etapas: a escola envia as fotos, o reconhecimento facial sugere cada aluno
 * (anel tracejado), a equipe confere (anel cheio) e separa, a família recebe o link do
 * álbum no WhatsApp. A IA sugere, a escola confirma: nunca o contrário.
 * Dados fictícios e fotos em silhueta, sem rosto (regra de marca: nada de foto real de
 * criança). O último quadro é igual ao primeiro, para o loop não ter emenda.
 */
(function () {
  "use strict";
  const stage = document.querySelector("#stage");
  const DUR = 16.5;

  const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });
  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;

  /* ---------- utilidades ---------- */
  const ic = (n, s = 16, sw = 2) =>
    `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${window.ICONS[n]}</svg>`;
  /* glifo oficial do WhatsApp, branco sobre o verde da marca (#25D366) */
  const WA_PATH =
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
  const waGlyph = (s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path fill="#fff" d="${WA_PATH}"/></svg>`;
  const waLogo = (d) => `<span class="wa" style="width:${d}px;height:${d}px">${waGlyph(Math.round(d * 0.62))}</span>`;
  const SPARK = "M12 2Q13.2 10.8 22 12Q13.2 13.2 12 22Q10.8 13.2 2 12Q10.8 10.8 12 2Z";
  const CURSOR =
    '<svg id="cursor" width="22" height="28" viewBox="0 0 34 44"><path d="M3 2 L3 33 L10.5 26 L15.5 38 L21 35.6 L16 24 L26 24 Z" fill="#0F1A3D" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>';

  function add(parent, html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    const e = t.content.firstElementChild;
    parent.appendChild(e);
    return e;
  }

  /* estado conhecido de cada alvo: toda animação parte de valores explícitos */
  const ST = new Map();
  function init(t, props) {
    ST.set(t, Object.assign({}, ST.get(t) || {}, props));
    tl.set(t, props, 0);
  }
  function go(t, at, dur, props, ease = "power2.inOut") {
    const cur = ST.get(t) || {};
    const from = {};
    for (const k in props) {
      if (!(k in cur)) throw new Error("sem estado inicial: " + k + " em " + (t.id || t.className || t));
      from[k] = cur[k];
    }
    tl.fromTo(t, from, Object.assign({}, props, { duration: dur, ease, immediateRender: false }), at);
    ST.set(t, Object.assign({}, cur, props));
  }
  const setAt = (t, at, props) => go(t, at, 0.001, props, "none");

  /* ---------- dados de demonstração ---------- */
  const STUDENTS = [
    { name: "Lia", color: "#2447D6", ink: "#fff" },
    { name: "Theo", color: "#F26B1D", ink: "#0F1A3D" },
    { name: "Bia", color: "#FFD25A", ink: "#0F1A3D" },
  ];
  /* cor do azulejo, cor da silhueta e aluno reconhecido (índice em STUDENTS) */
  const TILES = [
    { c: "#2447D6", sil: "rgba(255,255,255,.42)", s: 1 },
    { c: "#FFD25A", sil: "rgba(255,255,255,.6)", s: 0 },
    { c: "#F26B1D", sil: "rgba(255,255,255,.45)", s: 2 },
    { c: "#DCE2F4", sil: "rgba(255,255,255,.85)", s: 0 },
    { c: "#0F1A3D", sil: "rgba(255,255,255,.34)", s: 1 },
    { c: "#7C93F0", sil: "rgba(255,255,255,.48)", s: 1 },
    { c: "#FFE9A8", sil: "rgba(255,255,255,.8)", s: 0 },
    { c: "#F9A66E", sil: "rgba(255,255,255,.52)", s: 2 },
  ];
  const SIZE = 101;
  const STEP = 113;
  const MINI = 46;
  const ROW_STEP = 76;

  /* ---------- etapas: segmentos e legendas ---------- */
  const segs = add(stage, `<div id="segs">${'<div class="seg"><i></i></div>'.repeat(4)}</div>`);
  const fills = [...segs.querySelectorAll("i")];
  const CAPS = [
    [`<span class="ico">${ic("upload", 15, 2.2)}</span>`, "A escola envia as fotos do evento"],
    [`<span class="ico">${ic("scan", 15, 2.2)}</span>`, "O reconhecimento facial sugere cada aluno"],
    [`<span class="ico">${ic("usercheck", 15, 2.2)}</span>`, "A equipe confere e separa por aluno"],
    [waLogo(26), "Cada família recebe o álbum no WhatsApp"],
  ];
  const caps = CAPS.map(([icon, text]) => add(stage, `<div class="cap">${icon}<span>${text}</span></div>`));

  /* ---------- painel ---------- */
  const panel = add(
    stage,
    `<div id="panel">
      <div class="bar"><i style="background:#F26B1D;opacity:.7"></i><i style="background:#FFD25A"></i><i style="background:#2447D6;opacity:.5"></i><span data-layout-ignore>Eventos › Festa junina 2026</span></div>
      <div class="hd"><div class="t disp">Festa junina 2026</div><div class="s">Educação infantil · 6 turmas</div></div>
      <div class="chip idle">Aguardando fotos</div>
      <div class="chip work">${ic("upload", 13, 2.4)}<span>Enviando <span id="num">0</span>/48</span></div>
      <div class="chip ok">${ic("check", 13, 3)}48 fotos enviadas</div>
      <div class="chip work">${ic("scan", 13, 2.4)}Reconhecendo rostos</div>
      <div class="chip ok">${ic("check", 13, 3)}Separado por aluno</div>
      <div id="bar"><i></i></div>
      <div id="grid"></div>
    </div>`
  );
  const chips = [...panel.querySelectorAll(".chip")];
  const num = panel.querySelector("#num");
  const barFill = panel.querySelector("#bar i");
  const grid = panel.querySelector("#grid");

  const drop = add(
    grid,
    `<div id="drop"><div class="ic">${ic("upload", 26, 2)}</div><b>Solte as fotos do evento aqui</b><span>A separação por aluno começa em seguida</span></div>`
  );
  const dropHi = add(grid, `<div id="dropHi"></div>`);

  const rows = STUDENTS.map((st, r) => {
    const n = TILES.filter((t) => t.s === r).length;
    return add(
      grid,
      `<div class="row" style="top:${r * ROW_STEP}px"><div class="hi"></div>
        <div class="av" style="background:${st.color};color:${st.ink}">${st.name[0]}</div>
        <div class="nm">${st.name}</div><div class="ct">${n} fotos</div>
        <div class="sent">${waLogo(20)}${ic("check", 14, 3)}</div>
      </div>`
    );
  });

  const BRK =
    '<svg class="brk" viewBox="0 0 50 50" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M2 14V8a6 6 0 0 1 6-6h6"/><path d="M36 2h6a6 6 0 0 1 6 6v6"/><path d="M48 36v6a6 6 0 0 1-6 6h-6"/><path d="M14 48H8a6 6 0 0 1-6-6v-6"/></svg>';
  const tiles = TILES.map((t, i) => {
    const st = STUDENTS[t.s];
    const x = (i % 4) * STEP;
    const y = Math.floor(i / 4) * STEP;
    const node = add(
      grid,
      `<div class="tile" style="left:${x}px;top:${y}px;background:${t.c}">
        <i class="h" style="background:${t.sil}"></i><i class="b" style="background:${t.sil}"></i>
        <div class="shade"></div><div class="veil"></div>
        <div class="ring sug" style="color:${st.color}"></div><div class="ring ok" style="color:${st.color}"></div>${BRK}
        <div class="tag"><i style="background:${st.color}"></i>${st.name}</div>
      </div>`
    );
    return { node, x, y, s: t.s, veil: node.querySelector(".veil"), sug: node.querySelector(".ring.sug"), ok: node.querySelector(".ring.ok"), brk: node.querySelector(".brk"), tag: node.querySelector(".tag") };
  });

  const scanClip = add(grid, `<div id="scanClip"><div id="scan"><div class="band"></div><div class="line"></div></div></div>`);
  const scan = scanClip.querySelector("#scan");

  /* ---------- cartões, celular e cursor ---------- */
  const review = add(
    stage,
    `<div id="review">
      <div class="ib a">${ic("scan", 20, 2)}</div><div class="ib b">${ic("check", 20, 3)}</div>
      <div class="t ta">3 rostos para revisar</div><div class="t tb">3 rostos confirmados</div>
      <div class="s">A equipe confirma antes de enviar</div>
    </div>`
  );
  const ripple = add(stage, `<div id="ripple"></div>`);

  const phone = add(
    stage,
    `<div id="phone" data-layout-ignore>
      <i class="key" style="left:-2px;top:84px;height:16px"></i><i class="key" style="left:-2px;top:114px;height:28px"></i><i class="key" style="left:-2px;top:148px;height:28px"></i><i class="key" style="right:-2px;top:126px;height:44px"></i>
      <div class="bz"><div class="scr">
        <div class="isl"></div>
        <div class="nav">
          <div class="sb"><span>18:42</span><span>
            <svg width="12" height="8" viewBox="0 0 17 11" fill="#111b21"><rect y="7" width="3" height="4" rx=".8"/><rect x="4.6" y="5" width="3" height="6" rx=".8"/><rect x="9.2" y="2.6" width="3" height="8.4" rx=".8"/><rect x="13.8" width="3" height="11" rx=".8"/></svg>
            <svg width="11" height="8" viewBox="0 0 16 12" fill="#111b21"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1-1.1A10.3 10.3 0 0 0 8 .6C5.3.6 2.8 1.7 1 3.5l1 1.1a8.7 8.7 0 0 1 6-2.4Z"/><path d="M8 5.8c1.3 0 2.5.5 3.4 1.4l1-1.1A6.6 6.6 0 0 0 8 4.2c-1.7 0-3.3.7-4.4 1.9l1 1.1c.9-.9 2.1-1.4 3.4-1.4Z"/><path d="M8 7.8c-.9 0-1.6.3-2.2.9L8 11.2l2.2-2.5c-.6-.6-1.3-.9-2.2-.9Z"/></svg>
            <svg width="18" height="8" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="#111b21" opacity=".4"/><rect x="2" y="2" width="19" height="8" rx="2" fill="#111b21"/><path d="M24 4v4c.8-.3 1.4-1.1 1.4-2S24.8 4.3 24 4Z" fill="#111b21" opacity=".45"/></svg>
          </span></div>
          <div class="nr">${ic("chevleft", 19, 2.2)}<div class="avt"><img src="assets/aiescola-simbolo.svg" alt="" /></div><div class="who"><b>AIESCOLA</b><span>Conta comercial</span></div>${ic("video", 16, 1.8)}<span style="width:5px"></span>${ic("phone", 14, 1.8)}</div>
        </div>
        <div class="chat">
          <div class="date">Hoje</div>
          <div class="bub"><b>Festa junina 2026</b><br/>Separamos as fotos da festa para vocês.<br/>Escola Horizonte<br/><span style="display:block;height:6px"></span>Acesse seu álbum pelo link exclusivo: <a>aiescola.com.br/album/Lm93xQ</a><span class="tm">18:42</span></div>
        </div>
        <div class="inp">${ic("plus", 18, 1.8).replace("<svg", '<svg style="left:8px"')}<div class="f"></div>${ic("camera", 17, 1.7).replace("<svg", '<svg style="right:30px"')}${ic("mic", 17, 1.7).replace("<svg", '<svg style="right:8px"')}<div class="homei"></div></div>
      </div></div>
    </div>`
  );
  const bubble = phone.querySelector(".bub");
  const wabadge = add(stage, `<div id="wabadge">${waGlyph(28)}</div>`);
  const packet = add(stage, `<div id="packet">${waLogo(20)}Álbum da Lia</div>`);
  const album = add(
    stage,
    `<div id="album">
      <div class="k"><span>Álbum da família</span><svg viewBox="0 0 24 24" width="15" height="15"><path fill="#FFD25A" d="${SPARK}"/></svg></div>
      <div class="v disp">12 fotos prontas</div>
      <div class="l">${ic("link", 14, 2)}Link exclusivo do responsável</div>
      <div class="l">${ic("download", 14, 2)}Baixar uma a uma ou em ZIP</div>
    </div>`
  );

  const hand = add(
    stage,
    `<div id="hand"><div id="stack">
      <i class="c" style="background:#F26B1D;transform:rotate(-11deg) translate(-5px,2px)"></i>
      <i class="c" style="background:#FFD25A;transform:rotate(4deg)"></i>
      <i class="c" style="background:#2447D6;transform:rotate(13deg) translate(6px,2px)"></i>
      <span class="n">48</span>
    </div>${CURSOR}</div>`
  );
  const stack = hand.querySelector("#stack");

  /* =========================================================
   * ESTADO INICIAL (igual ao do fim, para o loop fechar)
   * ========================================================= */
  fills.forEach((f) => init(f, { scaleX: 0, autoAlpha: 1 }));
  caps.forEach((c, i) => init(c, { xPercent: -50, y: i ? 8 : 0, autoAlpha: i ? 0 : 1 }));
  chips.forEach((c, i) => init(c, { y: i ? 5 : 0, autoAlpha: i ? 0 : 1 }));
  init(barFill, { scaleX: 0, autoAlpha: 1 });
  init(drop, { autoAlpha: 1 });
  init(dropHi, { autoAlpha: 0 });
  init(panel, { x: 0, scale: 1 });
  init(scan, { y: -64, autoAlpha: 0 });
  rows.forEach((r) => {
    init(r, { autoAlpha: 0, y: 10 });
    init(r.querySelector(".hi"), { autoAlpha: 0 });
    init(r.querySelector(".sent"), { autoAlpha: 0, scale: 0.4 });
  });
  const ROT = [-18, 12, -8, 16, 10, -14, 6, -10];
  tiles.forEach((t, i) => {
    /* nasce no centro da área de soltar e abre até a vaga da grade */
    init(t.node, { x: 220 - (t.x + SIZE / 2), y: 107 - (t.y + SIZE / 2), scale: 0.25, rotation: ROT[i], autoAlpha: 0 });
    init(t.veil, { autoAlpha: 1 });
    init(t.sug, { autoAlpha: 0 });
    init(t.ok, { autoAlpha: 0 });
    init(t.brk, { autoAlpha: 0, scale: 1.4 });
    init(t.tag, { xPercent: -50, y: 6, scale: 0.8, autoAlpha: 0 });
  });
  init(review, { autoAlpha: 0, x: -16, scale: 0.94 });
  const ibA = review.querySelector(".ib.a");
  const ibB = review.querySelector(".ib.b");
  const tA = review.querySelector(".ta");
  const tB = review.querySelector(".tb");
  init(ibA, { autoAlpha: 1, scale: 1 });
  init(ibB, { autoAlpha: 0, scale: 0.5 });
  init(tA, { autoAlpha: 1 });
  init(tB, { autoAlpha: 0 });
  init(ripple, { autoAlpha: 0, scale: 0.4 });
  init(phone, { autoAlpha: 0, x: 46, y: 10, rotation: 5, scale: 0.94 });
  init(bubble, { autoAlpha: 0, scale: 0.5 });
  init(wabadge, { autoAlpha: 0, scale: 0.3 });
  init(packet, { autoAlpha: 0, x: 156, y: 240, scale: 0.7 });
  init(album, { autoAlpha: 0, y: 14, scale: 0.92 });
  init(hand, { autoAlpha: 0, x: 64, y: 462, scale: 1 });
  init(stack, { autoAlpha: 1, scale: 1 });

  const swapCap = (a, b, at) => {
    go(caps[a], at, 0.22, { autoAlpha: 0, y: -8 }, "power2.in");
    go(caps[b], at + 0.18, 0.34, { autoAlpha: 1, y: 0 }, "power3.out");
  };
  const swapChip = (a, b, at) => {
    go(chips[a], at, 0.18, { autoAlpha: 0, y: -5 }, "power2.in");
    go(chips[b], at + 0.12, 0.28, { autoAlpha: 1, y: 0 }, "power3.out");
  };

  /* começo de cada etapa e da volta ao início */
  const T = { envio: 0.3, rosto: 3.5, separa: 6.0, whats: 10.0, volta: 15.2 };

  /* =========================================================
   * ETAPA 1 — a escola envia as fotos
   * ========================================================= */
  go(fills[0], T.envio, T.rosto - T.envio, { scaleX: 1 }, "none");
  go(hand, 0.35, 0.25, { autoAlpha: 1 }, "none");
  go(hand, 0.5, 0.9, { x: 234, y: 285 }, "power2.inOut");
  go(dropHi, 1.05, 0.25, { autoAlpha: 1 }, "power1.out");

  /* solta: a pilha vira os azulejos da grade */
  go(stack, 1.42, 0.18, { autoAlpha: 0, scale: 0.6 }, "power2.in");
  go(drop, 1.42, 0.22, { autoAlpha: 0 }, "power1.out");
  go(dropHi, 1.42, 0.22, { autoAlpha: 0 }, "power1.out");
  tiles.forEach((t, i) => {
    const at = 1.42 + i * 0.07;
    go(t.node, at, 0.14, { autoAlpha: 1 }, "none");
    go(t.node, at, 0.62, { x: 0, y: 0, scale: 1, rotation: 0 }, "back.out(1.3)");
    go(t.veil, 2.0 + i * 0.1, 0.26, { autoAlpha: 0 }, "power1.out");
  });
  go(hand, 1.6, 0.6, { x: 330, y: 486 }, "power2.inOut");
  go(hand, 1.95, 0.25, { autoAlpha: 0 }, "none");

  swapChip(0, 1, 1.42);
  go(barFill, 1.5, 1.25, { scaleX: 1 }, "power1.inOut");
  const count = { v: 0 };
  tl.fromTo(count, { v: 0 }, { v: 48, duration: 1.25, ease: "power1.inOut", immediateRender: false, onUpdate: () => (num.textContent = String(Math.round(count.v))) }, 1.5);
  swapChip(1, 2, 2.8);

  /* =========================================================
   * ETAPA 2 — reconhecimento facial
   * ========================================================= */
  go(fills[1], T.rosto, T.separa - T.rosto, { scaleX: 1 }, "none");
  swapCap(0, 1, T.rosto);
  swapChip(2, 3, 3.75);
  go(scan, 3.7, 0.15, { autoAlpha: 1 }, "none");
  go(scan, 3.7, 1.2, { y: 164 }, "power1.inOut");
  go(scan, 4.82, 0.2, { autoAlpha: 0 }, "none");
  tiles.forEach((t, i) => {
    const at = (i < 4 ? 4.04 : 4.44) + (i % 4) * 0.05;
    go(t.brk, at, 0.3, { autoAlpha: 1, scale: 1 }, "back.out(2)");
    go(t.sug, at + 0.26, 0.25, { autoAlpha: 1 }, "power1.out");
    go(t.tag, at + 0.26, 0.32, { autoAlpha: 1, y: 0, scale: 1 }, "back.out(1.8)");
  });

  /* =========================================================
   * ETAPA 3 — a equipe confere e separa por aluno
   * ========================================================= */
  go(fills[2], T.separa, T.whats - T.separa, { scaleX: 1 }, "none");
  swapCap(1, 2, T.separa);
  go(review, 6.15, 0.42, { autoAlpha: 1, x: 0, scale: 1 }, "back.out(1.4)");

  /* a pessoa da escola confirma: o cursor clica no cartão */
  setAt(stack, 5.6, { autoAlpha: 0 });
  setAt(hand, 5.6, { x: 384, y: 494 });
  go(hand, 6.4, 0.2, { autoAlpha: 1 }, "none");
  go(hand, 6.5, 0.7, { x: 133, y: 474 }, "power2.inOut");
  go(hand, 7.26, 0.08, { scale: 0.84 }, "power2.in");
  go(hand, 7.34, 0.16, { scale: 1 }, "power2.out");
  go(ripple, 7.3, 0.1, { autoAlpha: 0.35 }, "none");
  go(ripple, 7.3, 0.4, { scale: 1.5 }, "power2.out");
  go(ripple, 7.44, 0.26, { autoAlpha: 0 }, "power1.out");
  go(ibA, 7.36, 0.14, { autoAlpha: 0, scale: 0.6 }, "power2.in");
  go(ibB, 7.4, 0.34, { autoAlpha: 1, scale: 1 }, "back.out(2.4)");
  go(tA, 7.36, 0.14, { autoAlpha: 0 }, "none");
  go(tB, 7.44, 0.2, { autoAlpha: 1 }, "none");
  /* confirmado pela escola: o anel tracejado da sugestão vira anel cheio */
  tiles.forEach((t, i) => {
    go(t.sug, 7.46 + i * 0.035, 0.2, { autoAlpha: 0 }, "none");
    go(t.ok, 7.46 + i * 0.035, 0.24, { autoAlpha: 1 }, "power1.out");
  });
  go(hand, 7.66, 0.5, { x: 236, y: 506 }, "power2.inOut");
  go(hand, 7.8, 0.25, { autoAlpha: 0 }, "none");
  go(review, 8.4, 0.3, { autoAlpha: 0, x: -14 }, "power2.in");

  /* as fotos saem da grade e vão para a pasta de cada aluno */
  const slot = [0, 0, 0];
  tiles.forEach((t) => {
    const j = slot[t.s]++;
    const tx = 150 + j * (MINI + 8);
    const ty = t.s * ROW_STEP + 8;
    go(t.tag, 8.18, 0.2, { autoAlpha: 0 }, "none");
    go(t.brk, 8.18, 0.2, { autoAlpha: 0 }, "none");
    go(
      t.node,
      8.36 + t.s * 0.1 + j * 0.05,
      0.78,
      { x: tx + MINI / 2 - (t.x + SIZE / 2), y: ty + MINI / 2 - (t.y + SIZE / 2), scale: MINI / SIZE },
      "power3.inOut"
    );
  });
  rows.forEach((r, i) => go(r, 8.3 + i * 0.09, 0.4, { autoAlpha: 1, y: 0 }, "power2.out"));
  swapChip(3, 4, 9.0);

  /* =========================================================
   * ETAPA 4 — a família recebe no WhatsApp
   * ========================================================= */
  go(fills[3], T.whats, T.volta - T.whats, { scaleX: 1 }, "none");
  swapCap(2, 3, T.whats);
  go(panel, T.whats, 0.7, { scale: 0.82, x: -18 }, "power3.inOut");
  /* o celular passa por cima do selo do painel: ele sai antes */
  go(chips[4], 10.22, 0.2, { autoAlpha: 0, y: -5 }, "power2.in");
  go(phone, 10.3, 0.2, { autoAlpha: 1 }, "none");
  go(phone, 10.3, 0.78, { x: 0, y: 0, rotation: 0, scale: 1 }, "power3.out");
  go(wabadge, 10.85, 0.45, { autoAlpha: 1, scale: 1 }, "back.out(2.2)");

  /* a pasta da Lia vira mensagem e viaja até o celular da família */
  const hi0 = rows[0].querySelector(".hi");
  go(hi0, 11.1, 0.25, { autoAlpha: 1 }, "power1.out");
  go(packet, 11.25, 0.3, { autoAlpha: 1, scale: 1 }, "back.out(2)");
  go(packet, 11.58, 0.62, { x: 366 }, "power2.inOut");
  go(packet, 11.58, 0.31, { y: 212 }, "power1.out");
  go(packet, 11.89, 0.31, { y: 250 }, "power1.in");
  go(packet, 12.1, 0.12, { autoAlpha: 0, scale: 0.6 }, "power1.in");
  go(bubble, 12.16, 0.42, { autoAlpha: 1, scale: 1 }, "back.out(1.7)");
  go(phone, 12.16, 0.12, { scale: 1.03 }, "power2.out");
  go(phone, 12.28, 0.3, { scale: 1 }, "power2.inOut");
  rows.forEach((r, i) => go(r.querySelector(".sent"), 12.3 + i * 0.22, 0.36, { autoAlpha: 1, scale: 1 }, "back.out(2.2)"));
  go(hi0, 12.5, 0.3, { autoAlpha: 0 }, "power1.out");
  go(album, 13.0, 0.46, { autoAlpha: 1, y: 0, scale: 1 }, "back.out(1.5)");

  /* =========================================================
   * VOLTA AO INÍCIO
   * ========================================================= */
  const V = T.volta;
  go(caps[3], V, 0.22, { autoAlpha: 0, y: -8 }, "power2.in");
  go(album, V, 0.25, { autoAlpha: 0, y: 10 }, "power2.in");
  go(wabadge, V + 0.05, 0.2, { autoAlpha: 0, scale: 0.5 }, "power2.in");
  go(phone, V + 0.1, 0.35, { autoAlpha: 0, x: 36 }, "power2.in");
  rows.forEach((r) => {
    go(r.querySelector(".sent"), V + 0.05, 0.2, { autoAlpha: 0 }, "none");
    go(r, V + 0.2, 0.3, { autoAlpha: 0 }, "power1.out");
  });
  tiles.forEach((t) => go(t.node, V + 0.2, 0.3, { autoAlpha: 0 }, "power1.out"));
  fills.forEach((f) => {
    go(f, V + 0.1, 0.35, { autoAlpha: 0 }, "power1.out");
    setAt(f, V + 0.6, { scaleX: 0 });
    setAt(f, V + 0.65, { autoAlpha: 1 });
  });
  go(barFill, V + 0.2, 0.3, { autoAlpha: 0 }, "power1.out");
  setAt(barFill, V + 0.6, { scaleX: 0 });
  setAt(barFill, V + 0.65, { autoAlpha: 1 });
  go(panel, V + 0.3, 0.55, { scale: 1, x: 0 }, "power3.inOut");
  setAt(chips[0], V, { y: 5 });
  go(chips[0], V + 0.56, 0.28, { autoAlpha: 1, y: 0 }, "power3.out");
  go(drop, V + 0.58, 0.32, { autoAlpha: 1 }, "power1.out");
  setAt(caps[0], V, { y: 8 });
  go(caps[0], V + 0.54, 0.34, { autoAlpha: 1, y: 0 }, "power3.out");

  tl.set({}, {}, DUR);
  tl.seek(0);
})();
