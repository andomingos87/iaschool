# Conferência

Você não ouve nem assiste em tempo real. O que dá para provar, prove com medida; o que
não dá (timbre da voz, gosto da música, sensação do ritmo), diga que falta alguém da
equipe assistir com som. Nunca diga "ficou ótimo" sem ter medido.

## Antes do render

- `npx --yes hyperframes@0.9.26 check` sem erro. Avisos lidos e decididos.
- `snapshot --at` nos pontos de sincronia (cada palavra-chave da narração com a ação dela) e no fecho. Leia o `contact-sheet.jpg`.

## Depois do render

```bash
R=videos/<pasta>/renders/<nome>_vNN.mp4
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,duration -of compact $R
ffmpeg -nostdin -hide_banner -i $R -af loudnorm=print_format=summary -f null - 2>&1 | grep -E 'Input Integrated|Input True Peak'
python3 .claude/skills/video-aiescola/scripts/transcrever.py --palavras --filtro WhatsApp,aprova,escola $R
```

Confira:

| O quê | Como | Passa quando |
| --- | --- | --- |
| Duração, tamanho, fps | `ffprobe` | Igual ao roteiro |
| Volume | `loudnorm` | −14 LUFS ±1, pico ≤ −1,5 dBTP |
| Texto da narração | `transcrever.py` | Igual ao `falas.json`, marca lida como "AI Escola" ou "Ei ai escola" |
| Sincronia voz e ação | `transcrever.py --palavras` + quadros nos mesmos segundos (`ffmpeg -ss <t> -i $R -frames:v 1 quadro.png`) | Palavra-chave a menos de ~0,4 s da ação |
| Música | Subtraia o render anterior sem música (mesma voz) e meça o volume a cada 0,5 s | Sobe nos respiros, desce sob a voz, virada no segundo planejado |
| Efeitos | Correlação de cada som do `efeitos.wav` com o render, evento por evento | Atraso 0 ms em todos |
| Web | `exportar.py --perfil web` imprime o SSIM | SSIM ≥ 0,98 |

A transcrição com tempo por palavra (`whisper-1`) erra uns 0,1–0,2 s; use para
sincronia grosseira, não para quadro exato. O `gpt-4o-transcribe` às vezes devolve só
a primeira frase de um arquivo longo: para o vídeo inteiro use `--palavras`.

Para medir a música sozinha e a correlação dos efeitos, o Python da biblioteca padrão
não basta (precisa de numpy e soundfile). Use um ambiente que já tenha os dois ou peça
para instalar; não acrescente dependência ao projeto sem perguntar.

## Relato para a pessoa

Curto e honesto: o que foi feito, o que foi medido (com números), o que ainda falta
alguém ouvir ou decidir, e o que não foi commitado nem publicado.
