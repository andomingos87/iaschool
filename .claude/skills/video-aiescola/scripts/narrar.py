"""Gera a narração de um vídeo, fala por fala, e escolhe a melhor tomada pela transcrição.

Lê <pasta>/falas.json:
  {"voz": "cedar", "instrucoes": "(opcional, troca o tom padrão)",
   "falas": [{"id": "c1", "texto": "Depois do evento, começa o trabalho que ninguém vê."},
             {"id": "c8", "texto": "AIESCOLA. Fotos da escola, entregues a cada família."}]}

Cada fala pode ter "tts" (texto exato enviado à voz) e "tomadas" (quantas gerar).
"AIESCOLA" no texto vira "EiÁi Escola" no TTS, com a orientação de pronúncia, e a
fala ganha mais tomadas (a leitura da marca varia de uma geração para outra).

Grava a tomada escolhida em <pasta>/falas/<voz>/<id>.wav, as outras em
<pasta>/falas/<voz>/tomadas/ e um relatorio.md com as transcrições.

Uso: python3 narrar.py <pasta audio do vídeo> [--voz cedar] [--so c2,c8] [--tomadas-marca 4] [--refazer]
Custa API: cada tomada é uma chamada de voz e uma de transcrição.
"""
import argparse
import difflib
import json
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import openai_audio as oa  # noqa: E402

MARCA = re.compile(r"\bAIESCOLA\b", re.I)
# Leituras aceitas da marca na transcrição: "AI Escola", "Ei ai escola", "Eiay Escola"...
MARCA_OK = re.compile(r"\b(e[iy]\s*-?\s*a[iy]|a\.?\s?i\.?)\s*-?\s*escola\b")


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9 ]+", " ", s).split()


def nota(esperado, ouvido, tem_marca):
    """Nota da tomada: semelhança do texto (0 a 1) + 0,5 se a marca saiu certa, menos
    0,1 por exclamação (o tom pedido é tranquilo) e 0,1 por pausa dentro da marca
    (vírgula ou ponto antes de "escola" na transcrição)."""
    a, b = norm(esperado), norm(ouvido)
    marca_ok = True
    desconto = 0.1 * ouvido.count("!")
    if tem_marca:  # compara o resto da frase sem a marca; a marca é conferida à parte
        a = [w for w in a if w != "aiescola"]
        b_txt = " ".join(b)
        marca_ok = bool(MARCA_OK.search(b_txt))
        b = norm(MARCA_OK.sub(" ", b_txt, count=1))
        inicio = ouvido.lower().split("escola", 1)[0]
        desconto += 0.1 * len(re.findall(r"[,.;:]", inicio))
    sim = difflib.SequenceMatcher(None, a, b).ratio()
    return sim + (0.5 if marca_ok else 0.0) - desconto, sim, marca_ok


def main():
    p = argparse.ArgumentParser()
    p.add_argument("pasta")
    p.add_argument("--voz")
    p.add_argument("--so", help="ids separados por vírgula")
    p.add_argument("--tomadas-marca", type=int, default=4)
    p.add_argument("--refazer", action="store_true", help="gera de novo mesmo se a fala já existe")
    a = p.parse_args()

    cfg = json.load(open(os.path.join(a.pasta, "falas.json"), encoding="utf-8"))
    voz = a.voz or cfg.get("voz", "cedar")
    base_instr = cfg.get("instrucoes") or oa.INSTRUCOES_PADRAO
    so = set(a.so.split(",")) if a.so else None
    destino = os.path.join(a.pasta, "falas", voz)
    os.makedirs(os.path.join(destino, "tomadas"), exist_ok=True)
    rel = [f"# Tomadas da narração ({voz})\n"]

    for fala in cfg["falas"]:
        fid, texto = fala["id"], fala["texto"]
        if so and fid not in so:
            continue
        final = os.path.join(destino, f"{fid}.wav")
        if os.path.exists(final) and not a.refazer:
            print(f"{fid}: já existe (use --refazer)")
            continue
        tem_marca = bool(MARCA.search(texto))
        texto_tts = fala.get("tts") or MARCA.sub(oa.MARCA_TTS, texto)
        instr = base_instr + (oa.GUIA_MARCA if tem_marca else "")
        n = fala.get("tomadas") or (a.tomadas_marca if tem_marca else 1)
        rel.append(f"## {fid}\n\nTexto: {texto}\n\nEnviado à voz: {texto_tts}\n")
        melhor = None
        for i in range(1, n + 1):
            arq = os.path.join(destino, "tomadas", f"{fid}_{i}.wav")
            try:
                oa.tts(texto_tts, voz, arq, instr)
                ouvido = oa.transcrever(arq)["text"]
            except RuntimeError as e:
                sys.exit(str(e))
            pts, sim, mok = nota(texto, ouvido, tem_marca)
            marca_txt = (", marca ok" if mok else ", MARCA ERRADA") if tem_marca else ""
            rel.append(f"- tomada {i}: nota {pts:.2f} (texto {sim:.2f}{marca_txt}): \"{ouvido}\"")
            print(f"{fid} tomada {i}: {pts:.2f} | {ouvido}")
            if melhor is None or pts > melhor[0]:
                melhor = (pts, arq, ouvido, sim, mok)
        os.replace(melhor[1], final)
        alerta = "" if melhor[3] >= 0.85 and melhor[4] else " — CONFERIR DE OUVIDO"
        rel.append(f"\nEscolhida: {os.path.basename(melhor[1])} → {fid}.wav{alerta}\n")
        print(f"{fid}: escolhida {os.path.basename(melhor[1])}{alerta}")

    with open(os.path.join(destino, "relatorio.md"), "a", encoding="utf-8") as f:
        f.write("\n".join(rel) + "\n")


if __name__ == "__main__":
    main()
