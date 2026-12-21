/* Carrossel C04 — "Os eventos de 2027 já estão no calendário. O plano das fotos também está?"
 * Feed 4:5, 1080x1350. 8 cards de 5 s (40 s no total), cortados em um MP4 por card.
 * Fonte da pauta: planilha "AIESCOLA - Conteúdos para Instagram", aba Carrossel, C04.
 * Linha do tempo que atravessa os cards: a metade esquerda chega pronta do card
 * anterior e a direita se desenha, então arrastar para o lado continua a linha.
 * Sem pessoas, sem preço, mês de cada evento como referência geral.
 */
(function () {
  "use strict";
  const A = AIE.criar({ warp: [[0, 0]] });
  const { add, init, go, setAt } = A;
  const K = CARDS.criar(A, { n: 8, d: 5 });

  const LINHA_Y = 1110;
  const ICONES = {
    ficha: `<rect class="dr" pathLength="1" x="30" y="22" width="60" height="82" rx="8"/><rect class="dr" pathLength="1" x="46" y="14" width="28" height="16" rx="4"/><path class="dr" pathLength="1" d="M42 50H78"/><path class="dr" pathLength="1" d="M42 64H78"/><path class="dr fa" pathLength="1" d="M44 84L52 92L68 76"/>`,
    flor: `<path class="dr" pathLength="1" d="M60 58V106"/><path class="dr" pathLength="1" d="M60 90Q74 76 84 84Q74 98 60 94"/><circle class="dr" pathLength="1" cx="60" cy="27" r="11"/><circle class="dr" pathLength="1" cx="78" cy="40" r="11"/><circle class="dr" pathLength="1" cx="71" cy="61" r="11"/><circle class="dr" pathLength="1" cx="49" cy="61" r="11"/><circle class="dr" pathLength="1" cx="42" cy="40" r="11"/><circle class="dr fa" pathLength="1" cx="60" cy="46" r="7"/>`,
    bandeira: `<path class="dr" pathLength="1" d="M8 30Q60 54 112 30"/><path class="dr fa" pathLength="1" d="M16 35L34 40L23 60Z"/><path class="dr" pathLength="1" d="M40 42L58 45L48 66Z"/><path class="dr fa" pathLength="1" d="M64 45L82 43L74 64Z"/><path class="dr" pathLength="1" d="M88 40L104 34L99 55Z"/><path class="dr" pathLength="1" d="M14 70Q60 90 106 70"/><path class="dr" pathLength="1" d="M30 76L44 80L36 96Z"/><path class="dr fa" pathLength="1" d="M54 82L68 82L61 99Z"/><path class="dr" pathLength="1" d="M78 80L92 75L88 93Z"/>`,
    gravata: `<path class="dr" pathLength="1" d="M34 14L50 22"/><path class="dr" pathLength="1" d="M86 14L70 22"/><path class="dr fa" pathLength="1" d="M50 22H70L66 37H54Z"/><path class="dr" pathLength="1" d="M54 37L46 86L60 104L74 86L66 37"/>`,
    balao: `<path class="dr" pathLength="1" d="M60 12C82 12 92 32 88 50C84 68 68 80 60 80C52 80 36 68 32 50C28 32 38 12 60 12Z"/><path class="dr fa" pathLength="1" d="M56 80H64L60 87Z"/><path class="dr" pathLength="1" d="M60 87Q50 97 61 104Q71 110 60 117"/><path class="dr" pathLength="1" d="M46 30Q42 38 44 46"/>`,
    capelo: `<path class="dr" pathLength="1" d="M60 26L104 44L60 62L16 44Z"/><path class="dr" pathLength="1" d="M34 52V74Q60 88 86 74V52"/><path class="dr fa" pathLength="1" d="M104 44V72"/><circle class="dr fa" pathLength="1" cx="104" cy="77" r="4"/>`,
  };
  const svg = (nome, px) => `<svg class="icone" viewBox="0 0 120 120" width="${px}" height="${px}">${ICONES[nome]}</svg>`;

  /* linha do tempo: trilho em Névoa, parte feita em Azul, marco em Giz */
  function linha(c, op = {}) {
    const de = op.de ?? 0;
    const meio = op.meio ?? 540;
    add(c.el, `<div class="trilho" style="top:${LINHA_Y}px"></div>`);
    if (meio > de) add(c.el, `<div class="feito" style="top:${LINHA_Y}px;left:${de}px;width:${meio - de}px"></div>`);
    if (op.segue !== false) {
      const dir = add(c.el, `<div class="feito" style="top:${LINHA_Y}px;left:${meio}px;width:${1080 - meio}px"></div>`);
      init(dir, { scaleX: 0 });
      go(dir, c.T + (op.t ?? 1.6), 1.0, { scaleX: 1 }, "power2.inOut");
    }
    const marco = add(c.el, `<div class="marco" style="top:${LINHA_Y}px;left:${meio}px"></div>`);
    const pulso = add(c.el, `<div class="marco-pulso" style="top:${LINHA_Y}px;left:${meio}px"></div>`);
    init(pulso, { scale: 1, autoAlpha: 0 });
    for (let k = 0; k < 2; k++) {
      const t = c.T + 0.4 + k * 1.4;
      setAt(pulso, t - 0.01, { scale: 1, autoAlpha: 0.8 });
      go(pulso, t, 1.0, { scale: 2.6, autoAlpha: 0 }, "power2.out");
    }
    return marco;
  }

  /* CARD 1 — capa */
  {
    const c = K.card(0);
    K.titulo(c, ["Os eventos de 2027", "já estão no calendário.", ["O plano das fotos também está?", "az"]], { size: 76 });
    const ano = add(c.el, `<div class="ano-bal" data-layout-ignore><div class="ano">2027</div></div>`);
    K.balanca(ano, c, c.T + 0.2, { amp: 10, per: 1.8 });
    linha(c, { de: 96, meio: 96, t: 0.3 });
    const nomes = ["ficha", "flor", "bandeira", "gravata", "balao", "capelo"];
    nomes.forEach((n, k) => {
      const x = 205 + k * 142;
      const b = add(c.el, `<div class="mini" style="left:${x - 56}px;top:${LINHA_Y - 56}px">${svg(n, 76)}</div>`);
      init(b, { scale: 1 });
      go(b, c.T + 0.3 + k * 0.22, 0.12, { scale: 1.12 }, "power1.out");
      go(b, c.T + 0.42 + k * 0.22, 0.25, { scale: 1 }, "back.out(2)");
    });
  }

  /* CARDS 2 a 7 — um evento por card */
  const EVENTOS = [
    { nome: "Matrícula", mes: "janeiro e fevereiro", icone: "ficha", apoio: "A autorização de imagem entra aqui.", mov: { prop: "y", amp: 8 } },
    { nome: "Dia das Mães", mes: "maio", icone: "flor", mov: { prop: "rotation", amp: 5 } },
    { nome: "Festa junina", mes: "junho e julho", icone: "bandeira", mov: { prop: "rotation", amp: 3 } },
    { nome: "Dia dos Pais", mes: "agosto", icone: "gravata", mov: { prop: "rotation", amp: 6 } },
    { nome: "Dia das Crianças", mes: "outubro", icone: "balao", mov: { prop: "y", amp: 16 } },
    { nome: "Formatura", mes: "novembro e dezembro", icone: "capelo", mov: { prop: "y", amp: 12 } },
  ];
  EVENTOS.forEach((e, k) => {
    const c = K.card(k + 1);
    K.titulo(c, [e.nome], { size: 96 });
    add(c.el, `<div class="mes" style="top:270px">${e.mes}</div>`);
    if (e.apoio) K.apoio(c, e.apoio, { top: 372, t: 0.1 });
    const roda = add(c.el, `<div class="roda" style="top:${e.apoio ? 520 : 470}px" data-layout-ignore></div>`);
    const bal = add(roda, `<div class="roda-bal"></div>`);
    add(bal, svg(e.icone, 300));
    K.desenha(bal, c.T + 0.15, { dur: 0.7, passo: 0.1 });
    K.balanca(bal, c, c.T + 1.2, Object.assign({ per: 1.7 }, e.mov));
    linha(c, { t: 1.8 });
  });

  /* CARD 8 — o que combinar antes */
  {
    const c = K.card(7);
    K.titulo(c, ["Em cada evento e unidade,", ["combine antes:", "az"]], { size: 70 });
    const itens = ["Quem fotografa", "Quem sobe as fotos", "Quem confere", "Como a família recebe"];
    itens.forEach((txt, k) => {
      const row = add(c.el, `<div class="item" style="top:${420 + k * 140}px"><span class="caixa"><svg viewBox="0 0 40 40"><path class="dr" pathLength="1" d="M10 21L17 28L31 13"/></svg></span><b>${txt}</b></div>`);
      const caixa = row.querySelector(".caixa");
      init(caixa, { backgroundColor: "#ffffff" });
      const t = c.T + 0.7 + k * 0.55;
      go(caixa, t, 0.2, { backgroundColor: "#2447D6" });
      K.desenha(row, t + 0.08, { dur: 0.3 });
    });
    linha(c, { segue: false });
    K.apoio(c, "Salve e leve para a reunião de planejamento.", { top: 1140, t: 1.2, classe: "salve" });
    K.logo(c, { top: 1214, t: 1.6, altura: 50 });
  }

  A.fim();
})();
