# Entrega

## Versões

- Cada render ganha um número novo: `renders/<nome>_v01.mp4`, `_v02`... Nunca sobrescreva uma versão já mostrada; pode sobrescrever a que só você viu.
- O `roteiro.md` diz em cima qual é a versão atual, o que mudou em cada uma e o que está aprovado.

## Para as redes

```bash
python3 .claude/skills/video-aiescola/scripts/exportar.py renders/<nome>_vNN.mp4 --perfil social --saida renders/social --nome <nome>
python3 .claude/skills/video-aiescola/scripts/legendas.py videos/<pasta> --srt renders/social/<nome>.pt-BR.srt
```

- Vertical com legenda queimada (a maioria assiste sem som) e o `.srt` para subir junto onde a rede aceitar.
- Capa: um quadro forte com texto grande; no 9:16, dentro da área segura.
- Legenda do post: peça ao agente `social-media` ou escreva pelo filtro de comunicação. Sempre com a linha "Narração gerada por inteligência artificial." e o convite para demonstração. Sem link enquanto o destino não estiver confirmado no ar.
- Publicar e agendar post é ação da pessoa. Entregue os arquivos prontos.

## Para a landing

A landing já tem a seção de vídeo: componente `LandingVideo` em
`artifacts/iaschool-app/src/pages/landing.tsx`, arquivos em
`artifacts/iaschool-app/public/video/`. O vídeo só baixa e toca no clique, com som, e
tem capa, legenda `.vtt` e o aviso de narração por IA.

```bash
python3 .claude/skills/video-aiescola/scripts/exportar.py renders/<nome>_vNN.mp4 --perfil web --saida artifacts/iaschool-app/public/video --nome apresentacao-aiescola --capa-em 21.3
python3 .claude/skills/video-aiescola/scripts/legendas.py videos/<pasta> --vtt artifacts/iaschool-app/public/video/apresentacao-aiescola.pt-BR.vtt
```

- Capa: um quadro que mostre o produto e não repita o título da seção seguinte da landing.
- Trocou o vídeo: confira no navegador local em modo demonstração (`iaschool-app-demo` no `.claude/launch.json`; saia da sessão de teste apagando `iaschool:session` do localStorage para ver a landing), atualize a doc do módulo (`.context/modules/app/AGENTS.md`) e o `BACKLOG.md`, rode `pnpm run typecheck` e os testes de `src` do app (`pnpm exec vitest run src` dentro de `artifacts/iaschool-app`; sem filtro, os testes tocam o banco real).
- Merge na main publica em produção (Vercel). Só com pedido explícito.

## Git

- O repositório é público. O `.gitignore` do molde deixa fora `renders/`, tomadas brutas, amostras, caches do HyperFrames e a música de terceiro. Entram roteiro, composição, falas preparadas, efeitos sintetizados e o `LICENCA.md` da música (com o link para baixar).
- Antes de commitar, procure chave, e-mail e caminho local nos arquivos que vão entrar.
- Commit só da pasta do vídeo (e da landing, se for o caso), numa branch. Nunca push direto na main: PR, CI verde, merge.
- O `.env.local` e outras alterações locais da pessoa não entram no commit. Se um arquivo já tiver alterações dela, entre só com a sua linha.
- Push negado (403): a conta ativa do `gh` pode não ter escrita no repositório. Mostre o erro e pergunte qual conta usar; não troque a conta ativa sozinho.
