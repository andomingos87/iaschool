"""Cria a pasta de um vídeo novo da AIESCOLA a partir do molde da skill.

Uso: python3 novo_video.py <slug> --formato vertical --dur 20 --titulo "Reel: a escola confere"
     [--data AAAA-MM-DD] [--tipo reel]

Formatos: horizontal (1920x1080), vertical (1080x1920), quadrado (1080x1080), feed (1080x1350).
Cria videos/<data>-<slug>/ com:
  roteiro.md            molde do roteiro (preencha antes de animar)
  audio/falas.json      falas da narração (texto exato; AIESCOLA é dita "êi-ái escola")
  motion/               composição HyperFrames: index.html, scene.js, aie.js, assets da marca
  renders/              versões renderizadas (nunca sobrescreva uma versão)
  .gitignore            deixa fora do git renders, tomadas brutas e música de terceiro
"""
import argparse
import datetime
import os
import shutil
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(AQUI)
FORMATOS = {"horizontal": (1920, 1080, "landscape"), "vertical": (1080, 1920, "portrait"),
            "quadrado": (1080, 1080, "square"), "feed": (1080, 1350, "portrait")}

ROTEIRO = """# {titulo}

**Status:** roteiro em rascunho ({data}).

| Item | Decisão |
| --- | --- |
| Tipo | {tipo} |
| Formato | {formato}, {larg}x{alt}, 30 fps |
| Duração | {dur} s |
| Canal | (onde vai rodar: landing, Instagram Reels, Stories, TikTok, YouTube Shorts, LinkedIn, WhatsApp) |
| Público | (direção, coordenação, secretaria, marketing escolar; família só como público de confiança) |
| Objetivo e convite | (ex.: pedido de demonstração) |
| Áudio | (narração por IA + música + efeitos / só música + legenda) |
| Fonte das telas | (componentes do app recriados em HTML, dados fictícios) |

## A ideia em uma linha

(o que a pessoa precisa entender ao fim do vídeo)

## Filtro de comunicação

Passe cada frase por `marketing/07-conformidade/regras-de-comunicacao.md` e
`marketing/02-marca/voz-e-tom.md`. Registre aqui o que foi trocado e por quê.

## Roteiro cena a cena

| # | Tempo | O que se vê | Texto na tela | Narração |
| --- | --- | --- | --- | --- |
| 1 | 0,0–3,0 | | | |

**Narração:** N palavras (cerca de 2,3 por segundo em ritmo calmo).

## Telas recriadas

| Cena | Tela | Fonte no código (`artifacts/iaschool-app/src/`) |
| --- | --- | --- |

## Som

- Voz: cedar (gpt-4o-mini-tts), tom de colega da escola.
- Música: (faixa, fonte, licença conferida em DD/MM/AAAA, ponto de entrada).
- Efeitos: sintetizados (clique, toque, tic, mensagem, faísca, pop, whoosh).

## Pendências

1. (decisões em aberto)
"""


def main():
    p = argparse.ArgumentParser()
    p.add_argument("slug")
    p.add_argument("--formato", choices=FORMATOS, required=True)
    p.add_argument("--dur", type=float, required=True)
    p.add_argument("--titulo", required=True)
    p.add_argument("--tipo", default="(tutorial, promocional, reel, story, animação)")
    p.add_argument("--data", default=datetime.date.today().isoformat())
    p.add_argument("--base", help="pasta onde criar o vídeo (padrão: videos/ na raiz do repositório)")
    a = p.parse_args()

    d = AQUI
    while d != os.path.dirname(d) and not os.path.isdir(os.path.join(d, ".git")):
        d = os.path.dirname(d)
    pasta = os.path.join(a.base or os.path.join(d, "videos"), f"{a.data}-{a.slug}")
    if os.path.exists(pasta):
        sys.exit(f"já existe: {pasta}")
    larg, alt, res = FORMATOS[a.formato]
    dur = f"{a.dur:g}"
    campos = {"{{LARG}}": str(larg), "{{ALT}}": str(alt), "{{DUR}}": dur, "{{RES}}": res,
              "{{FORMATO}}": a.formato, "{{TITULO}}": a.titulo, "{{SLUG}}": a.slug, "{{DATA}}": a.data}

    molde = os.path.join(SKILL, "assets", "molde")
    motion = os.path.join(pasta, "motion")
    os.makedirs(os.path.join(motion, "assets"))
    os.makedirs(os.path.join(pasta, "audio"))
    os.makedirs(os.path.join(pasta, "renders"))
    for nome in os.listdir(os.path.join(molde, "motion")):
        txt = open(os.path.join(molde, "motion", nome), encoding="utf-8").read()
        for k, v in campos.items():
            txt = txt.replace(k, v)
        open(os.path.join(motion, nome), "w", encoding="utf-8").write(txt)
    for nome in os.listdir(os.path.join(SKILL, "assets", "marca")):
        shutil.copy(os.path.join(SKILL, "assets", "marca", nome), os.path.join(motion, "assets", nome))
    open(os.path.join(motion, "assets", "falas.js"), "w", encoding="utf-8").write(
        "/* gerado por legendas.py: não edite à mão */\nwindow.FALAS = [];\n")
    shutil.copy(os.path.join(molde, "audio", "falas.json"), os.path.join(pasta, "audio", "falas.json"))
    shutil.copy(os.path.join(molde, "gitignore"), os.path.join(pasta, ".gitignore"))
    data_br = datetime.date.fromisoformat(a.data).strftime("%d/%m/%Y")
    open(os.path.join(pasta, "roteiro.md"), "w", encoding="utf-8").write(
        ROTEIRO.format(titulo=a.titulo, data=data_br, tipo=a.tipo, formato=a.formato, larg=larg, alt=alt, dur=dur))
    print(pasta)
    print(f"{a.formato} {larg}x{alt}, {dur} s. Próximo: preencha roteiro.md e audio/falas.json; depois edite motion/scene.js.")


if __name__ == "__main__":
    main()
