# Motion no HyperFrames

Composição em HTML/CSS + GSAP que o HyperFrames 0.9.26 renderiza quadro a quadro.
O molde (`assets/molde/motion/`) já traz `index.html` com as camadas, `aie.js` com os
ajudantes e uma cena de exemplo que passa no `check` nos quatro formatos.

## Camadas do molde

`#fundo` (papel), `#palco` (cenas), `#hud` (títulos), `#legendas` (legenda queimada),
`#fecho` (marca no fim). Todas com `class="clip"`, `data-start` e `data-duration`.
Narração, música e efeitos são `<audio>` dentro do `#root`. O `#root` tem um limitador
de pico no master (`data-fx-chain` com `truepeak` em −1,5 dBTP).

## Ajudantes (`aie.js`)

```js
const A = AIE.criar({ warp: [[0, 0]] }); // dur, largura e altura vêm do #root
const { go, setAt, init, add, $, titulo, foto, cursor, toque, troca, aperta, sfx, legendas, fecho } = A;
// ...cenas...
A.fim(); // fecha a linha do tempo e publica window.__sfx
```

| Ajudante | Para quê |
| --- | --- |
| `init(el, props)` + `go(el, t, dur, props, ease)` | Toda animação. `go` parte do último estado conhecido (fromTo, `immediateRender:false`), então pular para qualquer quadro dá o mesmo resultado |
| `setAt(el, t, props)` | Mudança instantânea |
| `counter(node, t, dur, de, até, fmt)` | Contador ("Enviando 12 de 36…") |
| `titulo(pai, [["Linha", t], ...], saída)` | Título palavra por palavra |
| `foto(semente, { destaque, anel: "ia"\|"ok", rotulo, desfoca })` | Foto ilustrada de evento escolar, pessoas sem rosto; anel tracejado laranja = sugestão da IA, azul = confirmado; `desfoca` borra os colegas |
| `cursor(pai)` → `.ir(t, dur, pt)`, `.clique(t, pt)` | Cursor do mouse com anel de clique e efeito "clique" |
| `toque(pai, t, x, y)` | Toque na tela do celular, com efeito "toque" |
| `troca(a, b, t)` | Troca de selo/estado com efeito "tic" |
| `aperta(botão, t)` | Botão afundando no clique |
| `sfx(tipo, t)` | Registra um efeito sonoro no tempo final (clique, toque, tic, mensagem, faisca, pop, whoosh) |
| `legendas(pai, window.FALAS, { ate })` | Legenda queimada, quebrada por frase e vírgula; `ate` para no início do fecho |
| `fecho(pai, { em, slogan, cta, site, fundo })` | Símbolo 3D, logotipo, Faísca pousando no "i", assinatura e convite; em linha no 16:9 e em coluna nos outros |
| `ic(nome, tamanho)`, `spark()`, `wa()` | Ícone lucide de `assets/icons.js`, Faísca, glifo do WhatsApp |
| `rng(semente)` | Aleatório determinístico |

## Mapa de tempo (`warp`)

Escreva os tempos das cenas como quiser e ajuste o ritmo depois em um lugar só.
`warp` é uma lista de pares [tempo escrito, tempo final]; entre os pontos o tempo
estica ou encolhe em linha reta, e depois do último ponto tudo anda junto.

```js
AIE.criar({ warp: [[0, 0], [2.8, 3.85], [5.4, 8.0]] }); // abertura esticada; depois de 5,4 s tudo +2,6 s
```

Foi assim que a narração coube no vídeo de apresentação sem reescrever 900 linhas.
Mude também o `data-duration` do `#root` e das camadas para o novo total.

## Telas do app recriadas

- Abra o componente real em `artifacts/iaschool-app/src/` (páginas em `pages/`, peças em `components/`) e copie estrutura, rótulos e ícones. Cores do tema claro estão no `:root` do molde (`--a-*`), tiradas de `artifacts/iaschool-ui/src/index.css`.
- Fonte Inter, como o app. Ícones lucide: `scripts/icones.py <motion/assets/icons.js> nome-lucide[:apelido]`.
- Dados fictícios: Escola Horizonte, aluna Lia Martins, responsável Carla Martins, telefone mascarado `(11) 9•••• -4821`.
- Para caber no tempo, pode juntar dois passos numa tela; anote no `roteiro.md` o que foi simplificado.
- Exemplo completo, com mundo 3D (telas deitadas num chão, câmera que desliza, peças que levantam), celular 3D com WhatsApp, página de aceite e álbum: `videos/2026-11-10-apresentacao-motion/motion/scene.js` (`camTo`, `screen`, `piece`, `lift`, `onP`, `project`, `waChip`).

## Conferir

```bash
cd videos/<pasta>/motion
npx --yes hyperframes@0.9.26 check                    # lint, runtime, layout, contraste, legibilidade
npx --yes hyperframes@0.9.26 snapshot --at 1.5,6,12 -o ../renders/quadros   # leia o contact-sheet
npx --yes hyperframes@0.9.26 render -o ../renders/<nome>_v01.mp4
```

Erro no `check` se resolve antes de render. Aviso se lê e se decide. `check` verde não
mostra como ficou: olhe os quadros.

## Armadilhas já encontradas

- `add()` só anexa o primeiro elemento do HTML. Várias raízes pedem vários `add()`; senão o `querySelector` volta `null` e a cena quebra no carregamento.
- Contêiner 3D com filhos aninhados (câmera, celular) gera aviso de sobreposição e de subcomposição: marque com `data-layout-ignore`.
- Texto branco sobre Faísca reprova no contraste (2,1:1). Texto Tinta sobre Faísca passa.
- `site` e rótulos pequenos abaixo de 28 px geram `text_below_floor`.
- Nada de `Math.random`, `Date.now` ou `fetch`: quebra o render quadro a quadro.
- Em script de shell zsh, `"[$i:a]"` vira um modificador de caminho e quebra filtro do ffmpeg; use `"[${i}:a]"` ou monte o comando em Python.
- O `preview` do HyperFrames para agente é `npx --yes hyperframes@0.9.26 preview --background`; pare com `--stop` no fim.
