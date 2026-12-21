"""Voz (TTS) e transcrição da OpenAI para os vídeos da AIESCOLA.

Módulo usado pelos outros scripts desta pasta. A chave vem de OPENAI_API_KEY no
ambiente ou da linha OPENAI_API_KEY= do .env.local na raiz do repositório e nunca
é impressa. Só biblioteca padrão.
"""
import json
import os
import sys
import urllib.error
import urllib.request
import uuid

AQUI = os.path.dirname(os.path.abspath(__file__))

INSTRUCOES_PADRAO = (
    "Português do Brasil, sotaque neutro. Tom acolhedor e seguro, de alguém que trabalha "
    "em escola explicando para um colega. Ritmo calmo, frases claras, pausas curtas entre "
    "as frases. Sem tom de locutor de comercial, sem exagero, sem sorriso forçado."
)
# A marca se diz "êi-ái escola" (a sigla AI em inglês). Escrita assim no texto do TTS,
# com esta orientação, sai certa na maioria das tomadas; mesmo assim, confira.
MARCA_TTS = "EiÁi Escola"
GUIA_MARCA = (
    ' O nome da marca soa "êi-ái escola": a sigla AI em inglês, dita como uma palavra só e corrida, '
    '"êiái", emendada em "escola", sem pausa entre as partes. Afirmação tranquila, sem exclamação.'
)


def raiz_repo():
    d = AQUI
    while d != os.path.dirname(d):
        if os.path.isdir(os.path.join(d, ".git")) or os.path.isfile(os.path.join(d, ".env.local")):
            return d
        d = os.path.dirname(d)
    sys.exit("não achei a raiz do repositório a partir de " + AQUI)


def chave():
    if os.environ.get("OPENAI_API_KEY"):
        return os.environ["OPENAI_API_KEY"]
    env = os.path.join(raiz_repo(), ".env.local")
    if os.path.isfile(env):
        with open(env, encoding="utf-8") as f:
            for linha in f:
                if linha.startswith("OPENAI_API_KEY="):
                    return linha.split("=", 1)[1].strip().strip('"').strip("'")
    sys.exit("OPENAI_API_KEY não encontrada no ambiente nem no .env.local")


def _erro(e):
    corpo = e.read().decode("utf-8", "replace")
    try:
        cod = json.loads(corpo).get("error", {}).get("code")
    except ValueError:
        cod = None
    if cod == "expired_secret_key" or e.code == 401:
        return "erro %s: chave da OpenAI recusada (%s). Renove a OPENAI_API_KEY no .env.local." % (e.code, cod)
    return "erro %s: %s" % (e.code, corpo[:300])


def tts(texto, voz, saida, instrucoes=None, modelo="gpt-4o-mini-tts", formato="wav"):
    """Gera a fala e grava em `saida`. Devolve o número de bytes."""
    corpo = json.dumps({"model": modelo, "voice": voz, "input": texto,
                        "instructions": instrucoes or INSTRUCOES_PADRAO,
                        "response_format": formato}).encode("utf-8")
    req = urllib.request.Request("https://api.openai.com/v1/audio/speech", data=corpo,
                                 headers={"Authorization": "Bearer " + chave(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            dados = r.read()
    except urllib.error.HTTPError as e:
        raise RuntimeError(_erro(e)) from None
    os.makedirs(os.path.dirname(os.path.abspath(saida)), exist_ok=True)
    with open(saida, "wb") as f:
        f.write(dados)
    return len(dados)


MIME = {".wav": "audio/wav", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".mp4": "audio/mp4", ".webm": "audio/webm"}


def transcrever(arquivo, palavras=False, idioma="pt"):
    """Transcreve um arquivo de áudio.

    palavras=False: gpt-4o-transcribe, devolve {"text": ...}. Bom para frases curtas.
    palavras=True: whisper-1 com tempo por palavra, devolve {"text", "words": [{word, start, end}]}.
    Arquivos longos com pausas: use palavras=True; o gpt-4o-transcribe às vezes para na primeira frase.
    """
    ext = os.path.splitext(arquivo)[1].lower()
    campos = [("model", "whisper-1" if palavras else "gpt-4o-transcribe")]
    if idioma:
        campos.append(("language", idioma))
    if palavras:
        campos += [("response_format", "verbose_json"), ("timestamp_granularities[]", "word")]
    b = uuid.uuid4().hex
    partes = [f'--{b}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode() for n, v in campos]
    with open(arquivo, "rb") as f:
        dados = f.read()
    partes.append(f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a{ext}"\r\n'
                  f'Content-Type: {MIME.get(ext, "application/octet-stream")}\r\n\r\n'.encode() + dados + b"\r\n")
    partes.append(f"--{b}--\r\n".encode())
    req = urllib.request.Request("https://api.openai.com/v1/audio/transcriptions", data=b"".join(partes),
                                 headers={"Authorization": "Bearer " + chave(),
                                          "Content-Type": "multipart/form-data; boundary=" + b})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        raise RuntimeError(_erro(e)) from None
