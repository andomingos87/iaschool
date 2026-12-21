"""Acrescenta ícones lucide ao assets/icons.js de um vídeo, a partir do lucide-react do app.

As telas recriadas usam os mesmos ícones do app (lucide). O icons.js guarda só o miolo
do SVG de cada ícone, com um apelido curto: window.ICONS = {"apelido": "<path .../>"}.

Uso: python3 icones.py <motion/assets/icons.js> nome-lucide[:apelido] [mais ...]
Ex.: python3 icones.py videos/x/motion/assets/icons.js play circle-check:ok triangle-alert
O nome é o do arquivo do lucide (kebab-case, como em lucide.dev). Precisa do
node_modules instalado (pnpm install).
"""
import json
import os
import re
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))


def pasta_lucide():
    d = AQUI
    while d != os.path.dirname(d) and not os.path.isdir(os.path.join(d, ".git")):
        d = os.path.dirname(d)
    app = os.path.join(d, "artifacts", "iaschool-app")
    r = subprocess.run(["node", "-e", "console.log(require('path').dirname(require.resolve('lucide-react/package.json')))"],
                       cwd=app, capture_output=True, text=True)
    if r.returncode:
        sys.exit("lucide-react não encontrado: rode pnpm install na raiz")
    return os.path.join(r.stdout.strip(), "dist", "esm", "icons")


def miolo(arq):
    src = open(arq, encoding="utf-8").read()
    corpo = src[src.index("__iconNode = [") + len("__iconNode = "):src.index("];", src.index("__iconNode")) + 1]
    out = []
    for tag, attrs in re.findall(r'\[\s*"(\w+)",\s*\{([^}]*)\}\s*\]', corpo):
        pares = re.findall(r'(\w+):\s*"([^"]*)"', attrs)
        out.append("<" + tag + "".join(f' {k}="{v}"' for k, v in pares if k != "key") + "/>")
    if not out:
        raise ValueError("ícone sem desenho: " + arq)
    return "".join(out)


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    alvo = sys.argv[1]
    icones = {}
    if os.path.exists(alvo):
        txt = open(alvo, encoding="utf-8").read()
        icones = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    base = pasta_lucide()
    for pedido in sys.argv[2:]:
        nome, _, apelido = pedido.partition(":")
        arq = os.path.join(base, nome + ".js")
        if not os.path.exists(arq):
            sys.exit(f"não existe ícone lucide '{nome}' ({arq})")
        icones[apelido or nome] = miolo(arq)
        print(f"{apelido or nome} ← {nome}")
    with open(alvo, "w", encoding="utf-8") as f:
        f.write("window.ICONS=" + json.dumps(icones, ensure_ascii=False) + ";\n")
    print(f"{alvo}: {len(icones)} ícones")


if __name__ == "__main__":
    main()
