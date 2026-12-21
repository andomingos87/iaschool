"""Lê a lista de efeitos sonoros (window.__sfx) de uma composição, pelo Chrome headless.

O scene.js registra cada evento com sfx(tipo, tempo); esta lista já vem com o tempo
final (depois do mapa de tempo). O script abre uma cópia temporária do index.html
com o Chrome do sistema, espera a cena montar e grava a lista em JSON.

Uso: python3 ler_sfx.py <pasta motion> --saida <audio/efeitos_tempos.json>
Precisa de rede (a cena carrega o GSAP da CDN). Respeita CHROME_BIN.
"""
import argparse
import html
import json
import os
import re
import shutil
import subprocess

CANDIDATOS = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              "/Applications/Chromium.app/Contents/MacOS/Chromium",
              "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"]
GANCHO = ('<script>window.addEventListener("load",function(){setTimeout(function(){'
          'document.documentElement.setAttribute("data-sfx",JSON.stringify(window.__sfx||null));},300);});</script>')


def chrome():
    for c in [os.environ.get("CHROME_BIN")] + CANDIDATOS:
        if c and os.path.exists(c):
            return c
    for n in ("google-chrome", "chromium"):
        if shutil.which(n):
            return shutil.which(n)
    raise SystemExit("Chrome não encontrado. Defina CHROME_BIN.")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("motion")
    p.add_argument("--saida", required=True)
    a = p.parse_args()
    src = os.path.join(a.motion, "index.html")
    tmp = os.path.join(a.motion, ".ler-sfx.html")
    s = open(src, encoding="utf-8").read()
    open(tmp, "w", encoding="utf-8").write(s.replace("</body>", GANCHO + "</body>", 1))
    try:
        dom = subprocess.run([chrome(), "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
                              "--allow-file-access-from-files", "--virtual-time-budget=8000", "--dump-dom",
                              "file://" + os.path.abspath(tmp)], capture_output=True, text=True, timeout=120).stdout
    finally:
        os.remove(tmp)
    m = re.search(r'data-sfx="([^"]*)"', dom)
    if not m or m.group(1) == "null":
        raise SystemExit("a cena não publicou window.__sfx (erro de script ou sem rede para o GSAP?)")
    lista = json.loads(html.unescape(m.group(1)))
    with open(a.saida, "w", encoding="utf-8") as f:
        json.dump(lista, f, ensure_ascii=False)
    tipos = {}
    for k, _ in lista:
        tipos[k] = tipos.get(k, 0) + 1
    print(f"{len(lista)} eventos ({', '.join(f'{k} {v}' for k, v in tipos.items())}) → {a.saida}")


if __name__ == "__main__":
    main()
