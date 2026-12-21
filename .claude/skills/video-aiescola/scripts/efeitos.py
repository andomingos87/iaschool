"""Sintetiza os efeitos sonoros e monta uma faixa única com eles nos tempos certos.

Os sons nascem aqui (senoides e ruído), sem arquivo nem licença de terceiro.
Tipos: clique (mouse), toque (tela do celular), tic (troca de selo/estado),
mensagem (duas notas subindo, genérico, não é o som do WhatsApp), faisca (pouso da
Faísca), pop (algo aparece), whoosh (transição ou objeto que voa), impacto (batida grave
de abertura, no quadro 0 de um reel).

Uso: python3 efeitos.py <efeitos_tempos.json> --saida <motion/assets/efeitos/efeitos.wav> --dur 34
A lista vem de ler_sfx.py ([["clique", 4.888], ...]). Só biblioteca padrão.
O nível final no vídeo vem do data-volume do <audio id="sfx"> (0,35 é um bom começo).
"""
import argparse
import array
import json
import math
import os
import random
import wave

SR = 48000
PICO = 10 ** (-6 / 20)  # o evento mais alto fica em −6 dBFS no arquivo


def env(t, tau, ataque=0.0015):
    a = min(1.0, t / ataque) if ataque > 0 else 1.0
    return a * math.exp(-t / tau)


def clique():
    rnd = random.Random(1)
    n = int(SR * 0.08)
    out = [0.0] * n
    for t0, g in ((0.0, 1.0), (0.045, 0.45)):  # apertar e soltar o botão
        prev = 0.0
        for i in range(int(SR * 0.03)):
            t = i / SR
            r = rnd.uniform(-1, 1)
            hp, prev = r - prev, r
            v = 0.55 * hp * env(t, 0.0025, 0.0003)
            v += 0.28 * math.sin(2 * math.pi * 2800 * t) * env(t, 0.006, 0.0005)
            v += 0.16 * math.sin(2 * math.pi * 1250 * t) * env(t, 0.01, 0.0008)
            j = int(t0 * SR) + i
            if j < n:
                out[j] += g * v
    return out


def toque():
    rnd = random.Random(2)
    out, fase = [], 0.0
    for i in range(int(SR * 0.09)):
        t = i / SR
        fase += 2 * math.pi * (480 + 160 * math.exp(-t / 0.012)) / SR
        out.append(0.6 * math.sin(fase) * env(t, 0.018, 0.001) + 0.12 * rnd.uniform(-1, 1) * env(t, 0.002, 0.0002))
    return out


def tic():
    return [0.45 * math.sin(2 * math.pi * 1760 * t) * env(t, 0.045, 0.002)
            + 0.18 * math.sin(2 * math.pi * 3520 * t) * env(t, 0.02, 0.001)
            for t in (i / SR for i in range(int(SR * 0.2)))]


def _nota(f, t, tau):
    return (math.sin(2 * math.pi * f * t) + 0.25 * math.sin(2 * math.pi * 2 * f * t)
            + 0.08 * math.sin(2 * math.pi * 2.76 * f * t)) * env(t, tau, 0.003)


def mensagem():
    n = int(SR * 0.8)
    out = [0.0] * n
    for t0, f in ((0.0, 1046.5), (0.085, 1568.0)):
        for i in range(n - int(t0 * SR)):
            out[int(t0 * SR) + i] += 0.36 * _nota(f, i / SR, 0.18)
    return out


def faisca():
    rnd = random.Random(3)
    n = int(SR * 1.0)
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        out[i] += 0.22 * math.sin(2 * math.pi * 300 * t) * env(t, 0.03, 0.001)
        out[i] += 0.3 * math.sin(2 * math.pi * 2093 * t) * env(t, 0.35, 0.002)
    for f in (2637, 3136, 3951, 4699, 5274, 6272):
        t0, tau = rnd.uniform(0, 0.09), rnd.uniform(0.25, 0.4)
        for i in range(n - int(t0 * SR)):
            out[int(t0 * SR) + i] += 0.1 * math.sin(2 * math.pi * f * i / SR) * env(i / SR, tau, 0.004)
    return out


def pop():
    out, fase = [], 0.0
    for i in range(int(SR * 0.12)):
        t = i / SR
        fase += 2 * math.pi * (420 + 900 * min(1.0, t / 0.03)) / SR
        out.append(0.5 * math.sin(fase) * env(t, 0.03, 0.002))
    return out


def whoosh():
    """Ruído filtrado com a frequência subindo e descendo, 0,45 s; o tempo marca o meio."""
    rnd = random.Random(4)
    n = int(SR * 0.45)
    out, lp = [], 0.0
    for i in range(n):
        x = i / n
        corte = 0.02 + 0.25 * math.sin(math.pi * x)  # passa-baixa de um polo que abre e fecha
        lp += corte * (rnd.uniform(-1, 1) - lp)
        out.append(0.9 * lp * math.sin(math.pi * x) ** 1.5)
    return out


def impacto():
    """Batida grave de abertura: senoide que cai de 150 para 40 Hz, com um estalo de ruído."""
    rnd = random.Random(5)
    out, fase = [], 0.0
    for i in range(int(SR * 0.6)):
        t = i / SR
        fase += 2 * math.pi * (40 + 110 * math.exp(-t / 0.04)) / SR
        out.append(0.9 * math.sin(fase) * env(t, 0.16, 0.002) + 0.3 * rnd.uniform(-1, 1) * env(t, 0.012, 0.0005))
    return out


SONS = {"clique": (clique, 0.85, 0.0), "toque": (toque, 0.75, 0.0), "tic": (tic, 0.95, 0.0),
        "mensagem": (mensagem, 0.7, 0.0), "faisca": (faisca, 0.8, 0.0), "pop": (pop, 0.7, 0.0),
        "whoosh": (whoosh, 1.0, -0.225), "impacto": (impacto, 0.75, 0.0)}  # (gerador, ganho, deslocamento do início em s)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("eventos")
    p.add_argument("--saida", required=True)
    p.add_argument("--dur", type=float, required=True, help="duração do vídeo em segundos")
    a = p.parse_args()
    eventos = json.load(open(a.eventos, encoding="utf-8"))
    desconhecidos = sorted({k for k, _ in eventos if k not in SONS})
    if desconhecidos:
        raise SystemExit(f"tipos sem som: {', '.join(desconhecidos)} (use {', '.join(SONS)})")
    cache = {k: f() for k, (f, _, _) in SONS.items()}
    buf = array.array("d", bytes(8 * int(SR * a.dur)))
    for k, t in eventos:
        som, g, desloc = cache[k], SONS[k][1], SONS[k][2]
        i0 = int(round((t + desloc) * SR))
        for i, v in enumerate(som):
            if 0 <= i0 + i < len(buf):
                buf[i0 + i] += g * v
    pico = max(abs(v) for v in buf) or 1.0
    escala = PICO / pico
    pcm = array.array("h", (int(max(-1.0, min(1.0, v * escala)) * 32767) for v in buf))
    os.makedirs(os.path.dirname(os.path.abspath(a.saida)), exist_ok=True)
    with wave.open(a.saida, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    cont = {}
    for k, _ in eventos:
        cont[k] = cont.get(k, 0) + 1
    print(f"{len(eventos)} eventos ({', '.join(f'{k} {v}' for k, v in cont.items())}) → {a.saida}")


if __name__ == "__main__":
    main()
