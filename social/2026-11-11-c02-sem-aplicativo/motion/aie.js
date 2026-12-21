/* aie.js — ajudantes de motion da AIESCOLA para HyperFrames + GSAP (skill video-aiescola).
 *
 * Uso no scene.js:
 *   const A = AIE.criar({ dur: 20, warp: [[0, 0]] });
 *   const { go, setAt, init, add, titulo, fecho, sfx } = A;
 *   ...cenas...
 *   A.fim();
 *
 * Regras que tornam a cena determinística (o HyperFrames pula para qualquer quadro):
 * - todo alvo começa com init(alvo, {...}) e toda animação é go/setAt, que guardam o
 *   estado e fazem fromTo com immediateRender:false;
 * - nada de Math.random (use rng(semente)), Date ou fetch;
 * - os tempos que você escreve passam por W(): mude o ritmo no warp, não em cada linha.
 */
(function () {
  "use strict";

  const SPARK = "M12 0Q13.4 10.6 24 12Q13.4 13.4 12 24Q10.6 13.4 0 12Q10.6 10.6 12 0Z";
  const WA_PATH =
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
  const CURSOR =
    '<svg width="34" height="44" viewBox="0 0 34 44"><path d="M3 2 L3 33 L10.5 26 L15.5 38 L21 35.6 L16 24 L26 24 Z" fill="#0F1A3D" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>';

  /* paleta da marca (marketing/02-marca/identidade-visual.md) */
  const COR = { azul: "#2447D6", tinta: "#0F1A3D", faisca: "#F26B1D", giz: "#FFD25A", nevoa: "#E6EAF7", papel: "#F8F6F1", azulLateral: "#1a34a6" };

  function criar(o) {
    const root = document.querySelector("[data-composition-id]");
    const LARG = o.largura || +root.dataset.width;
    const ALT = o.altura || +root.dataset.height;
    const FORMATO = LARG > ALT ? "horizontal" : LARG === ALT ? "quadrado" : ALT / LARG > 1.5 ? "vertical" : "feed";
    const DUR = o.dur || +root.dataset.duration;
    const id = o.id || root.dataset.compositionId;

    const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });
    window.__timelines = window.__timelines || {};
    window.__timelines[id] = tl;

    /* ---------- mapa de tempo ---------- */
    const WARP = o.warp && o.warp.length ? o.warp : [[0, 0]];
    function W(t) {
      for (let i = 1; i < WARP.length; i++) {
        const [a0, b0] = WARP[i - 1];
        const [a1, b1] = WARP[i];
        if (t <= a1) return b0 + ((t - a0) * (b1 - b0)) / (a1 - a0);
      }
      const [a, b] = WARP[WARP.length - 1];
      return b + (t - a);
    }
    const span = (at, dur) => Math.max(W(at + dur) - W(at), 0.001);

    /* ---------- efeitos sonoros: scripts/ler_sfx.py lê window.__sfx ---------- */
    const SFX = [];
    const sfx = (k, at) => SFX.push([k, Math.round(W(at) * 1000) / 1000]);

    /* ---------- estado e animação ---------- */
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
      tl.fromTo(t, from, Object.assign({}, props, { duration: span(at, dur), ease, immediateRender: false }), W(at));
      ST.set(t, Object.assign({}, cur, props));
    }
    function setAt(t, at, props) {
      const cur = ST.get(t) || {};
      const from = {};
      for (const k in props) from[k] = k in cur ? cur[k] : props[k];
      tl.fromTo(t, from, Object.assign({}, props, { duration: 0.001, immediateRender: false }), W(at));
      ST.set(t, Object.assign({}, cur, props));
    }
    function counter(node, at, dur, from, to, fmt, ease = "power1.inOut") {
      const obj = { v: from };
      node.textContent = fmt(from);
      tl.fromTo(obj, { v: from }, { v: to, duration: span(at, dur), ease, immediateRender: false, onUpdate: () => (node.textContent = fmt(Math.round(obj.v))) }, W(at));
    }

    /* ---------- DOM ---------- */
    const $ = (s, r = document) => r.querySelector(s);
    function el(html) {
      const t = document.createElement("template");
      t.innerHTML = html.trim();
      return t.content.firstElementChild; // só o primeiro elemento: várias raízes pedem vários add()
    }
    function add(parent, html) {
      const e = el(html);
      parent.appendChild(e);
      return e;
    }
    const ic = (n, s = 18, style = "") => {
      if (!window.ICONS || !window.ICONS[n]) throw new Error("ícone sem desenho em assets/icons.js: " + n);
      return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;${style}">${window.ICONS[n]}</svg>`;
    };
    const spark = (s, c = COR.faisca) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" style="display:block"><path fill="${c}" d="${SPARK}"/></svg>`;
    const wa = (s, c = "#fff") => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" style="display:block"><path fill="${c}" d="${WA_PATH}"/></svg>`;

    function rng(seed) {
      let a = seed >>> 0;
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    /* ---------- fotos ilustradas: pessoas sem rosto, nunca foto real ---------- */
    const SKIES = [["#FFE9A8", "#F9A66E"], ["#E6EAF7", "#9DB0FF"], ["#FFE3CF", "#F7A36B"], ["#DCE6FF", "#7C93F0"], ["#FFF1C9", "#FFC56B"]];
    const GROUNDS = ["#E9D3A8", "#D8E7C5", "#E8DCC4"];
    const FLAGS = ["#2447D6", "#F26B1D", "#FFD25A", "#3BA55C", "#7C93F0", "#E8437A"];
    const SKINS = ["#F1C9A5", "#A86F4C", "#6B4532", "#E8B48F", "#C68A62"];
    const HAIRS = ["#2B1A10", "#1B1B1B", "#C98B4A", "#5A3A22", "#8A5A2B"];
    const SHIRTS = ["#2447D6", "#F26B1D", "#7C93F0", "#3BA55C", "#0F1A3D", "#E8437A", "#9DB0FF"];
    let uid = 0;
    function figura(x, g, h, p) {
      const w = h * 0.62, r = h * 0.27, top = g - h, hy = top - r * 0.82;
      let s = `<path d="M${x - w / 2} ${g} L${x - w / 2} ${top + w * 0.35} Q${x - w / 2} ${top} ${x} ${top} Q${x + w / 2} ${top} ${x + w / 2} ${top + w * 0.35} L${x + w / 2} ${g} Z" fill="${p.shirt}"/>`;
      if (p.plaid) s += `<path d="M${x - w / 2} ${top + h * 0.38} H${x + w / 2} M${x - w / 2} ${top + h * 0.66} H${x + w / 2} M${x - w * 0.14} ${top + 3} V${g} M${x + w * 0.2} ${top + 3} V${g}" stroke="#F26B1D" stroke-width="${Math.max(2, h * 0.035)}" opacity=".75"/>`;
      if (p.pig) s += `<circle cx="${x - r * 1.02}" cy="${hy + r * 0.25}" r="${r * 0.42}" fill="${p.hair}"/><circle cx="${x + r * 1.02}" cy="${hy + r * 0.25}" r="${r * 0.42}" fill="${p.hair}"/>`;
      s += `<circle cx="${x}" cy="${hy}" r="${r}" fill="${p.skin}"/><path d="M${x - r} ${hy - r * 0.08} A${r} ${r} 0 0 1 ${x + r} ${hy - r * 0.08} Z" fill="${p.hair}"/>`;
      if (p.hat) s += `<path d="M${x - r * 1.75} ${hy - r * 0.42} L${x + r * 1.75} ${hy - r * 0.42} L${x} ${hy - r * 1.95} Z" fill="#E8C66A"/><path d="M${x - r * 0.95} ${hy - r * 0.78} L${x + r * 0.95} ${hy - r * 0.78}" stroke="#C0392B" stroke-width="${r * 0.18}"/>`;
      return { s, head: { x, y: hy, r } };
    }
    /* foto(semente, { destaque: {skin,hair,shirt,plaid,hat,pig}, desfoca: bool, anel: "ia"|"ok"|null, rotulo, count }) */
    function foto(seed, op = {}) {
      const R = rng(seed * 7919 + 13);
      const fid = "f" + uid++;
      const sky = SKIES[Math.floor(R() * SKIES.length)];
      const ground = GROUNDS[Math.floor(R() * GROUNDS.length)];
      // data-layout-ignore: rótulos dentro da ilustração são textura, não texto de leitura
      let s = `<svg data-layout-ignore viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${fid}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><filter id="${fid}b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="400" height="300" fill="url(#${fid}g)"/>`;
      const kind = Math.floor(R() * 3);
      if (kind === 0) {
        const bx = 20 + R() * 230;
        s += `<rect x="${bx}" y="124" width="140" height="96" fill="#fff" opacity=".92"/>`;
        for (let i = 0; i < 5; i++) s += `<path d="M${bx + i * 28} 124 L${bx + 28 + i * 28} 124 L${bx + 14 + i * 28} 98 Z" fill="${i % 2 ? "#F26B1D" : "#fff"}"/>`;
      } else if (kind === 1) {
        const fx = 50 + R() * 290;
        s += `<path d="M${fx - 24} 212 Q${fx - 20} 172 ${fx} 150 Q${fx + 20} 172 ${fx + 24} 212 Z" fill="#F26B1D"/><path d="M${fx - 12} 212 Q${fx - 8} 186 ${fx} 172 Q${fx + 9} 188 ${fx + 12} 212 Z" fill="#FFD25A"/>`;
      } else {
        for (let i = 0; i < 3; i++) {
          const lx = 50 + R() * 300, ly = 96 + R() * 46;
          s += `<line x1="${lx}" y1="${ly - 44}" x2="${lx}" y2="${ly - 14}" stroke="#0F1A3D" stroke-width="1.5" opacity=".35"/><rect x="${lx - 11}" y="${ly - 14}" width="22" height="30" rx="8" fill="${FLAGS[(i + seed) % FLAGS.length]}"/>`;
        }
      }
      s += `<rect y="216" width="400" height="84" fill="${ground}"/>`;
      const sag = 16 + R() * 16, y0 = 22 + R() * 14, n = 11;
      for (let i = 0; i < n - 1; i++) {
        const t = (i + 0.5) / (n - 1), x = -6 + t * 412, y = y0 + Math.sin(t * Math.PI) * sag;
        s += `<path d="M${(x - 14).toFixed(1)} ${y.toFixed(1)} L${(x + 14).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y + 26).toFixed(1)} Z" fill="${FLAGS[(i + seed) % FLAGS.length]}"/>`;
      }
      const count = op.count || 2 + Math.floor(R() * 3);
      const mainIdx = op.destaque ? Math.floor(count / 2) : -1;
      const people = [];
      for (let i = 0; i < count; i++) {
        const look = i === mainIdx ? op.destaque : { skin: SKINS[Math.floor(R() * SKINS.length)], hair: HAIRS[Math.floor(R() * HAIRS.length)], shirt: SHIRTS[Math.floor(R() * SHIRTS.length)], hat: R() < 0.35, pig: R() < 0.3 };
        people.push({ x: 60 + ((i + 0.5) / count) * 280 + (R() - 0.5) * 30, g: 268 + R() * 22, h: (i === mainIdx ? 128 : 104) + R() * 26, look, main: i === mainIdx });
      }
      people.sort((a, b) => a.g - b.g);
      let head = null;
      for (const p of people) {
        const f = figura(p.x, p.g, p.h, p.look);
        if (p.main) head = f.head;
        s += op.desfoca && !p.main ? `<g filter="url(#${fid}b)">${f.s}</g>` : f.s;
      }
      if (op.anel && head) {
        // sugestão da IA: Faísca com texto Tinta (branco sobre Faísca não passa no contraste); confirmado: azul com branco
        const rr = head.r + 12, cor = op.anel === "ia" ? "#F26B1D" : "#2563EB", txt = op.anel === "ia" ? "#0F1A3D" : "#fff", tag = op.rotulo || (op.anel === "ia" ? "Aluno?" : "Aluno ✓");
        s += `<g class="anel"><circle cx="${head.x}" cy="${head.y}" r="${rr}" fill="none" stroke="${cor}" stroke-width="8" ${op.anel === "ia" ? 'stroke-dasharray="14 9"' : ""}/><rect x="${head.x - 50}" y="${head.y + rr + 6}" width="100" height="28" rx="8" fill="${cor}"/><text x="${head.x}" y="${head.y + rr + 25}" font-family="Inter" font-size="16" font-weight="700" fill="${txt}" text-anchor="middle">${tag}</text></g>`;
      }
      return s + "</svg>";
    }

    /* ---------- títulos: palavra por palavra ---------- */
    /* titulo(pai, [["Linha um", t], ["Linha dois", t2]], saida, { classe: "hl", estilo: "" }) */
    function titulo(parent, linhas, saida, op = {}) {
      const box = add(parent, `<div class="${op.classe || "hl"}" style="${op.estilo || ""}"></div>`);
      const words = [];
      linhas.forEach(([txt, t]) => {
        const ln = add(box, `<div style="perspective:700px"></div>`);
        txt.split(" ").forEach((w, i) => {
          const s = add(ln, `<span class="wd">${w}</span>`);
          init(s, { y: 46, autoAlpha: 0, rotationX: -75 });
          go(s, t + i * 0.055, 0.46, { y: 0, autoAlpha: 1, rotationX: 0 }, "back.out(1.5)");
          words.push(s);
        });
      });
      if (saida != null) words.forEach((s, i) => go(s, saida + i * 0.018, 0.26, { y: -34, autoAlpha: 0 }, "power2.in"));
      return box;
    }

    /* ---------- legenda queimada (reels, stories, TikTok, Shorts) ----------
     * falas: window.FALAS (scripts/legendas.py). Os tempos das falas já são finais
     * (vêm do <audio>), então não passam pelo W(). Cada fala vira trechos de até
     * maxChars caracteres, com duração proporcional ao tamanho. */
    /* quebra a fala em trechos: primeiro por frase; frase maior que max é partida no
     * ponto que deixa as metades mais parecidas, preferindo cortar depois de vírgula */
    function quebrar(texto, max) {
      const out = [];
      const partir = (f) => {
        const w = f.split(/\s+/).filter(Boolean);
        if (f.length <= max || w.length < 2) return out.push(f);
        let best = 1, custo = Infinity;
        for (let k = 1; k < w.length; k++) {
          const a = w.slice(0, k).join(" "), b = w.slice(k).join(" ");
          const c = Math.max(a.length, b.length) - (/[,;:]$/.test(a) ? 10 : 0);
          if (c < custo) [custo, best] = [c, k];
        }
        partir(w.slice(0, best).join(" "));
        partir(w.slice(best).join(" "));
      };
      (texto.match(/[^.!?]+[.!?]*/g) || [texto]).map((x) => x.trim()).filter(Boolean).forEach(partir);
      return out;
    }
    /* op.ate: tempo (final) em que a legenda some de vez, normalmente o início do fecho,
     * cujo texto já está na tela */
    function legendas(parent, falas, op = {}) {
      const max = op.maxChars || (FORMATO === "horizontal" ? 64 : 40);
      const ate = op.ate == null ? Infinity : op.ate;
      (falas || []).filter((f) => f.t0 < ate).forEach((f) => {
        f = Object.assign({}, f, { t1: Math.min(f.t1, ate) });
        const pedacos = quebrar(f.texto, max);
        const total = pedacos.reduce((n, p) => n + p.length, 0);
        let t = f.t0;
        pedacos.forEach((p) => {
          const d = ((f.t1 - f.t0) * p.length) / total;
          const e = add(parent, `<div class="leg"><span>${p}</span></div>`);
          init(e, { autoAlpha: 0, y: 14 });
          tl.fromTo(e, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out", immediateRender: false }, t);
          tl.fromTo(e, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 0, duration: 0.08, ease: "none", immediateRender: false }, Math.max(t + 0.12, t + d - 0.08));
          t += d;
        });
      });
    }

    /* ---------- cursor, clique, toque ---------- */
    function cursor(parent, inicio = { x: -200, y: ALT * 0.6, scale: 1.25, autoAlpha: 0 }) {
      const c = add(parent, `<div class="cursor">${CURSOR}</div>`);
      init(c, Object.assign({ x: 0, y: 0, scale: 1.25, autoAlpha: 0 }, inicio));
      return {
        el: c,
        ir: (at, dur, pt, ease = "power2.inOut") => go(c, at, dur, pt, ease),
        clique(at, pt) {
          sfx("clique", at);
          go(c, at - 0.07, 0.07, { scale: 1.05 }, "power1.in");
          go(c, at, 0.12, { scale: 1.25 }, "power1.out");
          const r = add(parent, `<div class="click" style="left:${pt.x}px;top:${pt.y}px"></div>`);
          init(r, { scale: 0.3, autoAlpha: 0 });
          setAt(r, at, { autoAlpha: 1 });
          go(r, at, 0.45, { scale: 1.6, autoAlpha: 0 }, "power2.out");
        },
      };
    }
    function aperta(node, at) {
      init(node, { scale: 1 });
      go(node, at, 0.06, { scale: 0.95 }, "power1.in");
      go(node, at + 0.06, 0.14, { scale: 1 }, "back.out(2)");
    }
    function troca(a, b, at, dur = 0.16, som = "tic") {
      go(a, at, dur, { autoAlpha: 0 }, "power1.out");
      go(b, at, dur, { autoAlpha: 1 }, "power1.out");
      if (som) sfx(som, at);
    }
    const dedos = new Map();
    function toque(parent, at, x, y) {
      if (!dedos.has(parent)) {
        const d = add(parent, `<div class="touch"></div>`);
        init(d, { x, y, scale: 1, autoAlpha: 0 });
        dedos.set(parent, d);
      }
      const d = dedos.get(parent);
      sfx("toque", at);
      go(d, at - 0.26, 0.22, { x, y, autoAlpha: 0.95 }, "power2.inOut");
      go(d, at, 0.07, { scale: 0.72 }, "power1.in");
      go(d, at + 0.07, 0.22, { scale: 1.15, autoAlpha: 0 }, "power2.out");
      setAt(d, at + 0.3, { scale: 1 });
    }

    /* ---------- marca: símbolo 3D e fecho ---------- */
    function simbolo3D(size, lateral = COR.azulLateral, frente = `<img src="assets/aiescola-simbolo.svg" style="width:100%;height:100%;display:block"/>`) {
      let layers = "";
      for (let i = 14; i >= 1; i--) layers += `<div class="ly" style="background:${lateral};transform:translateZ(${-i * 2.6}px)"></div>`;
      return `<div class="sym" style="width:${size}px;height:${size}px">${layers}<div class="ly" style="overflow:hidden">${frente}</div></div>`;
    }

    /* fecho(pai, { em, slogan, cta, site, fundo: "azul"|"papel" })
     * Símbolo 3D cai, o logotipo abre, a Faísca pousa no "i" (efeito "faisca"), depois
     * assinatura, convite e site. Horizontal: símbolo ao lado do logotipo; nos outros
     * formatos, em coluna, dentro da área segura. */
    function fecho(parent, op) {
      const t = op.em;
      const claro = op.fundo === "papel";
      const branco = !claro;
      const RAZ = 3810 / 855; // proporção do logotipo sem a faísca
      let symS, wmH, symX, symY, wmX, wmY, slogY, ctaY, siteY;
      if (FORMATO === "horizontal") {
        wmH = Math.round(ALT * 0.139);
        symS = Math.round(wmH * 1.33);
        const total = symS + 34 + wmH * RAZ;
        symX = (LARG - total) / 2;
        symY = ALT * 0.248;
        wmX = symX + symS + 34;
        wmY = symY + (symS - wmH) / 2;
        slogY = ALT * 0.59;
        ctaY = ALT * 0.71;
        siteY = ALT * 0.805;
      } else {
        const topo = FORMATO === "vertical" ? ALT * 0.2 : ALT * 0.14; // área segura de cima
        wmH = Math.round(LARG * 0.12);
        symS = Math.round(LARG * 0.22);
        symX = (LARG - symS) / 2;
        symY = topo + (FORMATO === "vertical" ? ALT * 0.06 : 0);
        wmX = (LARG - wmH * RAZ) / 2;
        wmY = symY + symS + LARG * 0.05;
        slogY = wmY + wmH + LARG * 0.08;
        ctaY = slogY + LARG * 0.27;
        siteY = ctaY + LARG * 0.12;
      }
      const wmW = wmH * RAZ;
      const fundo = add(parent, `<div class="fecho-fundo" style="background:${claro ? COR.papel : COR.azul}"></div>`);
      const marca = add(parent, `<div style="position:absolute;inset:0;perspective:1400px;perspective-origin:${LARG / 2}px ${symY + symS / 2}px"></div>`);
      const sw = add(marca, `<div style="position:absolute;left:${symX}px;top:${symY}px;transform-style:preserve-3d">${branco ? simbolo3D(symS, "#c4cff5", `<svg viewBox="0 0 64 64" width="100%" height="100%" style="display:block"><rect width="64" height="64" rx="18" fill="#fff"/><path d="M32 13L14 50M32 13L50 50" stroke="#2447D6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path fill="#F26B1D" d="M32 30Q33 37 39 38Q33 39 32 46Q31 39 25 38Q31 37 32 30Z"/></svg>`) : simbolo3D(symS)}</div>`);
      const wm = add(marca, `<img src="assets/${branco ? "wordmark-branco-sem-faisca.svg" : "wordmark-sem-faisca.svg"}" style="position:absolute;left:${wmX}px;top:${wmY}px;height:${wmH}px"/>`);
      const sp = Math.round(wmH * 0.32);
      const esp = add(marca, `<div class="spark" style="left:${wmX + (693 / 3810) * wmW - sp / 2}px;top:${wmY + (120 / 855) * wmH - sp / 2}px">${spark(sp, branco ? COR.giz : COR.faisca)}</div>`);
      const slog = add(parent, `<div class="slog" style="top:${slogY}px;color:${branco ? "#fff" : COR.tinta}">${(op.slogan || "").split(" ").map((w) => `<span class="wd">${w}</span>`).join("")}</div>`);
      const cta = op.cta ? add(parent, `<div class="cta" style="top:${ctaY}px"><div class="pill" style="${claro ? `background:${COR.azul};color:#fff` : ""}">${op.cta}</div></div>`) : null;
      const site = op.site ? add(parent, `<div class="site" style="top:${siteY}px;color:${branco ? "rgba(255,255,255,.82)" : COR.tinta}">${op.site}</div>`) : null;

      init(fundo, { autoAlpha: 0 });
      init(sw, { y: -ALT * 0.42, rotationY: 70, rotationX: 18, autoAlpha: 0 });
      init(wm, { clipPath: "inset(0% 100% 0% 0%)", x: -20 });
      init(esp, { y: -ALT * 0.48, rotation: -120, scale: 1.4, autoAlpha: 0 });
      go(fundo, t, 0.35, { autoAlpha: 1 }, "power2.out");
      go(sw, t + 0.2, 0.1, { autoAlpha: 1 }, "none");
      go(sw, t + 0.2, 0.55, { y: 0, rotationY: -24, rotationX: 8 }, "back.out(1.3)");
      go(sw, t + 0.75, Math.max(0.5, DUR - (t + 0.75)), { rotationY: -12, rotationX: 4 }, "sine.inOut");
      go(wm, t + 0.4, 0.38, { clipPath: "inset(0% 0% 0% 0%)", x: 0 }, "power3.out");
      go(esp, t + 0.62, 0.08, { autoAlpha: 1 }, "none");
      go(esp, t + 0.62, 0.3, { y: 0, rotation: 0, scale: 1 }, "power3.in");
      go(esp, t + 0.92, 0.07, { scale: 1.35 }, "power1.out");
      go(esp, t + 0.99, 0.16, { scale: 1 }, "back.out(2)");
      sfx("faisca", t + 0.92);
      slog.querySelectorAll(".wd").forEach((w, i) => {
        init(w, { y: 40, autoAlpha: 0 });
        go(w, t + 1.1 + i * 0.06, 0.42, { y: 0, autoAlpha: 1 }, "back.out(1.5)");
      });
      if (cta) {
        init(cta, { autoAlpha: 0, scale: 0.85, xPercent: -50, x: 0 });
        cta.style.transform = "";
        go(cta, t + 1.65, 0.4, { autoAlpha: 1, scale: 1 }, "back.out(1.7)");
      }
      if (site) {
        init(site, { autoAlpha: 0, y: 12 });
        go(site, t + 1.85, 0.35, { autoAlpha: 1, y: 0 }, "power2.out");
      }
      return { fundo, marca, slog, cta, site };
    }

    function fim() {
      tl.set({}, {}, DUR);
      window.__sfx = SFX.sort((a, b) => a[1] - b[1]);
      tl.seek(0);
    }

    return { tl, W, span, DUR, LARG, ALT, FORMATO, COR, sfx, init, go, setAt, counter, $, el, add, ic, spark, wa, rng, foto, titulo, legendas, cursor, aperta, troca, toque, simbolo3D, fecho, fim };
  }

  window.AIE = { criar };
})();
