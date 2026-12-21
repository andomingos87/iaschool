"""Escreve no index.html a curva que abaixa a música sob a voz (data-automation do #music).

Lê os tempos das falas nos <audio id="vo..."> do index.html: a música fica a 0 dB sem voz e
abaixa --duck dB sob a voz, com rampa antes e depois de cada fala. Rode de novo sempre
que mexer no data-start ou no data-duration de uma fala ou da música.

Uso: python3 envelope_musica.py <motion/index.html> [--duck -9] [--antes 0.3] [--depois 0.45]
"""
import argparse
import json
import re


def main():
    p = argparse.ArgumentParser()
    p.add_argument("html")
    p.add_argument("--duck", type=float, default=-9.0)
    p.add_argument("--antes", type=float, default=0.3)
    p.add_argument("--depois", type=float, default=0.45)
    p.add_argument("--passo", type=float, default=0.05)
    a = p.parse_args()

    s = open(a.html, encoding="utf-8").read()
    tag = r'<audio\b[^>]*\bid="{id}"[^>]*>'
    voz = []
    for m in re.finditer(tag.format(id=r'vo[^"]*'), s):
        t = m.group(0)
        ini = float(re.search(r'data-start="([0-9.]+)"', t).group(1))
        dur = float(re.search(r'data-duration="([0-9.]+)"', t).group(1))
        voz.append((ini, ini + dur))
    mm = re.search(tag.format(id="music"), s)
    if not mm:
        raise SystemExit('não achei <audio id="music"> no index.html')
    ini_m = float(re.search(r'data-start="([0-9.]+)"', mm.group(0)).group(1))
    dur_m = float(re.search(r'data-duration="([0-9.]+)"', mm.group(0)).group(1))

    def ganho(t):
        v = 0.0
        for x, y in voz:
            if x <= t <= y:
                e = a.duck
            elif x - a.antes < t < x:
                e = a.duck * (t - (x - a.antes)) / a.antes
            elif y < t < y + a.depois:
                e = a.duck * (1 - (t - y) / a.depois)
            else:
                e = 0.0
            v = min(v, e)
        return v

    ts = [round(i * a.passo, 3) for i in range(int(dur_m / a.passo) + 1)]
    pts = [(t, ganho(ini_m + t)) for t in ts]  # tempo da curva conta do início do clipe
    res = [pts[0]]
    for i in range(1, len(pts) - 1):
        (t0, v0), (t1, v1), (t2, v2) = res[-1], pts[i], pts[i + 1]
        if abs(v0 + (v2 - v0) * (t1 - t0) / (t2 - t0) - v1) > 0.05:
            res.append(pts[i])
    res.append(pts[-1])
    lane = {"version": 1, "lanes": [{"target": "volume",
            "points": [{"t": t, "v": round(10 ** (db / 20), 4)} for t, db in res]}]}
    attr = 'data-automation="' + json.dumps(lane, separators=(",", ":")).replace('"', "&quot;") + '"'
    tag_m = mm.group(0)
    nova = re.sub(r'data-automation="[^"]*"', attr, tag_m) if "data-automation=" in tag_m else tag_m[:-1] + " " + attr + ">"
    s = s.replace(tag_m, nova, 1)
    open(a.html, "w", encoding="utf-8").write(s)
    print(f"{len(voz)} falas; {len(res)} pontos na curva da música")


if __name__ == "__main__":
    main()
