# Backlog — IAschool

Fonte única de acompanhamento do projeto. Vive em Markdown, na raiz, e é
referenciado por [`CLAUDE.md`](CLAUDE.md) e [`AGENTS.md`](AGENTS.md).

**Atualizado em:** 16/11/2026 — duas artes estáticas e três carrosséis sobre fotos de eventos preparados para revisão; três carrosséis em motion da planilha de conteúdo (C02, C04 e C08, um MP4 por card, sem publicação); reel "Depois da festa, quem separa as fotos?" em motion (v04 com narração, sem publicação); motion na hero da landing (loop com fundo transparente, do envio das fotos ao WhatsApp); regra 5 de comunicação atualizada; copy da landing corrigida conforme as regras de comunicação, com teste que reprova as frases proibidas.

## Leitura do estado atual

- [x] (16/11/2026) Duas peças estáticas e três carrosséis de quatro cards refeitos em `social/2026-11-16-fotos-eventos-v2/`, após o usuário rejeitar a apresentação anterior do logo. As composições usam diretamente os SVGs oficiais, fotos geradas por IA e foto de banco modificada por IA; não publicados. A versão anterior em `social/2026-11-16-fotos-eventos/` foi substituída para fins de revisão.

**Implementado** descreve os arquivos deste checkout. **Publicação registrada**
é evidência histórica anotada no repositório, não consulta atual ao serviço.
**Pendente** separa liberação, aplicação remota e aceite ainda não comprovado.
Nesta revisão não houve acesso ao banco real, envio, geração paga ou deploy.

| Fluxo | Implementado | Publicação registrada | Pendente |
| --- | --- | --- | --- |
| Fundação, upload e reconhecimento | M1–M6, revisão humana, pasta/ZIP, expurgo | Setembro; complemento de referências em 12/10/2026 | Fundação completa, métricas de aceite, dados reais |
| Artes em lote | Modelo obrigatório da escola + foto por aluno, cota atômica, fila e retry manual | Migration, API v7 e app em 16/10/2026 | Geração real do wizard com modelo; templates de evento |
| OTP e consentimento | Hash do código, Z-API, limites, aceite por link | OTP 02/10; ensaio adulto 03/10; consentimento 05/10; frontend 12/10/2026 | Webhook operacional, rotação de segredos, termo homologado, Meta |
| Entregas | Fotos nítidas, prévia/aprovação, despacho explícito e álbum privado | Fotos nítidas 13/10; envio pausado 15/10/2026 | E2E do transporte e gates comerciais |
| Álbum reutilizável | Código e SQL local, fotos da família por evento | Sem publicação registrada | Aplicar migration, publicar app/funções e validar remotamente |

## Revisão da documentação — 25/10/2026

- [x] (25/10/2026) Documentação conciliada com o código: README, onboarding, operação, módulos, contratos, inventário SQL/funções e pendências; histórico separado do estado local. Verificados 329 testes do app, 53 da API, 69 do ingest, 39 do face, 26 Deno e 12 de compatibilidade (528 no total), typecheck e build. Links locais sem destino ausente e diff somente Markdown. Build mantém aviso de chunks grandes. Ambiente desta rodada: Node 26.8.1 e Python 3.12.14; Node 24 é o alvo declarado do projeto, não foi executado nesta máquina. `verify:native` carregou os quatro módulos nativos, mas falhou com `spawn corepack ENOENT`; o smoke padrão depende do mesmo executável e não rodou. Smoke com Vite via Node direto respondeu 200 e encerrou o servidor. Corepack ausente documentado no setup. Nenhuma mudança de comportamento, migration, deploy, geração paga, envio ou integração remota.
- [ ] Homologar uma nova versão do termo de entrega: `delivery_whatsapp.v1` ainda promete desfoque, incompatível com as fotos nítidas atuais. A revisão documental não altera o texto servido pela aplicação.
- [ ] Completar o OpenAPI além de `/healthz`; contrato HTTP atual documentado em [docs/api.md](docs/api.md).
- [ ] Ensaiar backup/restauração e recuperação de filas em ambiente isolado, com responsáveis e objetivos de recuperação definidos; roteiro em [operação](docs/operacao-agentes.md).

<details>
<summary>Histórico de execução e publicação até 16/10/2026 (não é o estado remoto atual)</summary>

**Linha do tempo registrada até 16/10/2026:** 16/10/2026 (álbum do responsável com link reutilizável no código e no SQL de referência; migration remota não aplicada; publicação pendente). Antes, 16/10/2026 (wizard com modelo no app de produção `dpl_4wmzoWgVmJUxn8qk1ft66H51aDmp`, https://iaschool-app.vercel.app, merge `a656cca`; sem geração paga). Antes, 16/10/2026 (migration `iaschool_generation_batch_reference` `20261016192755` aplicada). Antes, 15/10/2026 (envio pausado publicado: app `dpl_FdawDGUTsedR4xW9jQYnPi3bgeyn` em https://iaschool-app.vercel.app e `school-delivery` v5). Antes, 13/10/2026 (fotos nítidas sem revisão de proteção publicadas e validadas, app local aberto). Antes, 13/10/2026 (falha isolada por foto e retirada do álbum publicadas: app, prévia v8 e worker v5; integração sintética real e limpeza passaram; lote real apenas consultado, quatro fotos ainda exigem revisão). Antes, 13/10/2026 (entregas simplificadas e publicadas, 316 testes app/typecheck/build verdes, botões conferidos com fixture sintética e prévia local aberta; lote real não alterado, WhatsApp comercial desligado). Antes, 12/10/2026 (wizard publicado: alunos/turmas com busca, fotos individuais do perfil/eventos, prompt comum e fila persistente. Migration iaschool_generation_batches aplicada, API v6/ingest v4 saudáveis, app promovido e conferido com sessão. 313 testes app + 49 API + 58 ingest, PostgreSQL descartável, typecheck/build verdes; uma geração paga adicional validada, cota única, fixture removida e zero WhatsApp). Antes, 12/10/2026 (geração simplificada publicada após rejeição do recorte manual: foto + prompt, autosave, API v5; 298 testes app + 28 API e typecheck/build verdes; interface publicada conferida, sem nova geração real). Antes, 12/10/2026 (S01–S07 publicadas após autorização: duas migrations aplicadas via MCP local, três funções ativas, app promovido na Vercel, API v4/ingest v3/face v2 na Fly com checks verdes. Ensaio integrado sintético e uma geração real passaram; sessão/uso único/download/revogação comprovados, 18.600 pixels da pessoa preservados e cota única. Zero WhatsApp e gate false. Testes locais: app 295, API 26, ingest 55, face 39, funções 20; typecheck/build verdes. Fixtures e arquivos temporários removidos e limpeza conferida. A execução anterior do pacote incluiu indevidamente 137 testes de integração por filtro incorreto; limpeza dos hooks concluída sem auditoria independente daquela rodada, preservada como ressalva histórica. Gates para menores/comercial não fechados) Antes, 11/10/2026 (S01 e S03 codificados no app. A espera da geração não cita cores da escola. Evento da escola sem foto confirmada fica na seleção da pasta. Typecheck do workspace verde. Suíte do pacote `iaschool-app` verde: 366 testes, incluindo CEP, frases da geração, pasta vazia por evento e ZIP. Ensaio de interface não executado. Sem migration nem publicação). Antes, 11/10/2026 (S01 e S03 codificados no app. Typecheck do workspace verde. Suíte do pacote `iaschool-app` verde: 364 testes, incluindo CEP, geração sem marca da escola e ZIP. Ensaio de interface não executado. Sem migration nem publicação). Antes, 11/10/2026 (lote de ajustes registrado; overview e sete specs conciliados com N-D1–N-D13 do Notion, links/rastreabilidade conferidos e typecheck verde; implementação do novo lote pendente; nenhuma alteração de banco ou publicação). Antes, 07/10/2026 (ajustes §1–§8, §10 e §11 codados e conferidos no modo demonstração; §6 fica em aberto porque o erro de e-mail não confirmado não reproduz com `mailer_autoconfirm` ligado; §9 segue sem escolha. Migration `iaschool_ajustes_students_whatsapp_nullable` já aplicada. Sem deploy). Antes, 07/10/2026 (spec dos onze ajustes escrita em [`docs/spec-ajustes-cadastro-arte-escola.md`](docs/spec-ajustes-cadastro-arte-escola.md)). Antes, 05/10/2026 (**W3 aplicado e publicado**: migration `iaschool_fase5_delivery_batches` aplicada via MCP `supabase-iaschool`, correção de concorrência `iaschool_fase5_delivery_render_lock` aplicada, Edge Function `delivery-preview` (v1, JWT ligado) publicada e `ingest-worker` implantado na Fly com o render desfocado por destinatário; ensaio transacional verde no projeto real e `tests/delivery-batches.integration.test.ts` 9/9 em duas rodadas. A tela `/eventos/:id/entregas` está pronta no app — falta o deploy do frontend (merge). Antes, no mesmo dia, **W2 aplicado e publicado**: migration `iaschool_fase5_guardian_consent` aplicada via MCP `supabase-iaschool`, Edge Functions `request-guardian-consent` (v1, JWT ligado) e `guardian-consent` (v1, JWT desligado) publicadas, secret `APP_PUBLIC_URL` definido e `tests/guardian-consent.integration.test.ts` verde (10/10) contra o projeto real — falta o deploy do frontend levar a página `/consentimento/:token`; a rotação dos três segredos expostos na depuração Z-API segue pendente. Antes, em 02/10/2026, **fundação WhatsApp aplicada e funções publicadas**: migration `iaschool_fase4_whatsapp_foundation` aplicada via MCP `supabase-iaschool` em 02/10/2026 (tabelas `whatsapp_*`, allowlist/teto/kill switch, OTP com hash bcrypt e RPCs de reserva/status) e Edge Functions `send-guardian-code` (v4) e `provider-webhook` (v2) publicadas — ambas falham fechado (`503`) sem `WHATSAPP_MODE` configurado; nenhum secret, instância Z-API ou envio real. Antes, em 29/09/2026, **ponte temporária Z-API aprovada**: D8 permite validar o fluxo com até quatro destinatários allowlisted e obriga migração para a Meta antes do uso comercial. Antes, em 27/09/2026, **spec e backlog do WhatsApp oficial aprovados**: D1–D7 homologadas; Trilha A dividida em W0–W5 com tarefas, testes e critérios de aceite. Antes, em 26/09/2026, **upload aceita HEIC do iPhone em todas as telas, e mais formatos**: a foto do aluno, a logo da escola e os modelos de arte (`MultiUpload` → `useImageUpload`) mandavam o HEIC direto para a compressão, que o Chrome não decodifica, e davam "Falha no upload". Agora os três caminhos passam pelo mesmo preparo em `src/lib/upload/image.ts`: HEIC detectado por MIME, extensão ou pelos bytes do arquivo vira JPEG, e o lote do evento passou a aceitar WebP, AVIF, GIF e BMP. Testado no Chromium com HEIC gerado pelo ImageIO do macOS, inclusive retrato com rotação. Antes, no mesmo dia, **produção conferida na `main`**: os PRs empilhados #10 e #11 foram mergeados fora de ordem, e o #12 levou o deploy para a `main`. Antes, no mesmo dia, **app publicado e API de geração no ar**: `iaschool-app` na Vercel em `https://iaschool-app.vercel.app` (time `andomingos87s-projects`, ligado ao repositório, raiz `artifacts/iaschool-app`) e o `api-server` na Fly como `iaschool-api` (gru, uma máquina que dorme sem tráfego); rewrite `/api` trocado e fallback de SPA no `vercel.json`; Site URL e Redirect URLs do Supabase Auth apontando para o app. Conferido de fora: tela de login sem erro no console, rotas internas com 200, `/api/healthz` 200 e cota 401 sem sessão pelo domínio da Vercel. Geração com usuário logado **não testada** em produção. Antes, no mesmo dia, **correções de código da varredura**: limpeza dos testes de integração refeita (`cleanupTestData`) e 87 usuários + 7 escolas de teste apagados do banco real, com a suíte inteira rodada depois sem deixar resíduo; bug achado no caminho — apagar escola ou aluno com rosto de referência falhava porque a trilha gravava em cima da cascata — corrigido pela migration `iaschool_fase3_audit_tolerates_cascade_delete`; `execute` de `anon` revogado em 8 helpers `security definer` (`iaschool_revoke_definer_helpers_from_anon`); `dev` passa na API de logs e na galeria; teste do api-server sem o papel `student`; texto da aba de referência atualizado. Testes: typecheck ok, 159 unitários do app, 6 unitários e 10 de integração do api-server, 114 de 117 de integração do app — as 3 falhas são de `photo-jobs` e vêm da disputa com o `ingest-worker` da Fly, falham igual no código anterior (item novo em "Publicação, CI e higiene"). Antes, no mesmo dia, **varredura geral** backlog × código × GitHub × Vercel × Supabase × Fly: marcos, as 24 migrations, os workers e os testes batem com o que está escrito — typecheck e 159 + 24 + 33 testes unitários rodados de novo; os achados novos estão em "Publicação, CI e higiene": o app não está publicado, a API de geração está fora do ar, os testes de integração deixam lixo no banco real e a CI não roda testes. Status corrigidos no M3, M4, M5, M6, M0 e na Fase 1 completa. Mais cedo no mesmo dia, **workers implantados na Fly**: `iaschool-ingest-worker` e `iaschool-face-worker`, org `personal`, região gru, uma máquina cada, `/health` passando nos dois. Antes: 21/09/2026, **M4, M5 e M6 concluídos**. M4: consentimento por escopo, rosto de referência e a fila que liga a tela ao motor facial. M5: `face-worker` em Python rodando de verdade contra o banco — 20 rostos detectados numa cena de teste, 3 sugeridos, 17 sem atribuição e sem vetor, evento movido para `review` —, `photo_faces` com o vetor bloqueado por privilégio de coluna, busca vetorial isolada por escola e pasta do aluno. M6: tela `/eventos/:id/revisao` com cartão por aluno e confirmação em lote, fila individual por teclado, `biometric_events` append-only, `purge_expired_biometrics()` diária no `pg_cron`, fila de expurgo do Storage consumida pelo `ingest-worker` e ZIP da pasta do aluno. 275 testes do app (159 unitários + 116 de integração contra o banco real) + 33 do face-worker + 24 do ingest-worker verdes; imagem do face-worker construída e testada)

**Registro preservado da correção de visibilidade:** 16/10/2026 (403 em `public.generated_posts` corrigido: grant de `generation_batch_post_visible` devolvido em `iaschool_generation_batch_visibility_grant` `20261016194853`).

</details>

**Fontes:** [`docs/pivotagem-iaschool.md`](docs/pivotagem-iaschool.md) (roadmap por
fases), [`docs/spec-upload-massa-reconhecimento-facial.md`](docs/spec-upload-massa-reconhecimento-facial.md)
(marcos M0–M6), [`docs/pendencias-producao.md`](docs/pendencias-producao.md),
[`docs/spike-reconhecimento-facial.md`](docs/spike-reconhecimento-facial.md) e
[`docs/spec-whatsapp-api-oficial-entrega-fotos.md`](docs/spec-whatsapp-api-oficial-entrega-fotos.md)
(marcos W0–W5) e
[`docs/spec-ajustes-cadastro-arte-escola.md`](docs/spec-ajustes-cadastro-arte-escola.md)
(ajustes de 07/10/2026; não fecha fase).

## Nova marca AIESCOLA (aiescola.com.br) — 30/10/2026

- [x] (30/10/2026) Identidade escolhida: conceito 1, "A de aula" (A de livro aberto com faísca de IA; pingo do "i" vira faísca). Paleta: Azul Caderno `#2447D6`, Tinta `#0F1A3D`, Faísca `#F26B1D`, Giz `#FFD25A`, Névoa `#E6EAF7`, Papel `#F8F6F1`. Tipos: Bricolage Grotesque (títulos) e Plus Jakarta Sans (interface). SVGs finais com texto em curvas em `artifacts/iaschool-ui/public/brand/` (logo, logotipo, símbolo e favicon; versões clara, escura, mono e branca), conferidos renderizados, favicon legível em 32 px.
- [x] (30/10/2026) Marca trocada no app: `BrandLogo` com os SVGs de `artifacts/iaschool-app/public/brand/` (claro e escuro), favicon, `<title>` e metas, nome em `src/config/iaschool.ts` e textos visíveis (login, cadastro, aprovação pendente, álbum, mensagem de compartilhamento). Conferido em modo demonstração nos temas claro e escuro, sem erro no console; 333 testes em `src` e typecheck verdes. Sem publicação.
- [ ] Trocar o nome nos templates do WhatsApp e nos termos de consentimento (`supabase/functions/_shared/whatsapp/`), que pedem revisão do texto jurídico, e nos e-mails do Supabase Auth.
- [ ] Trocar os tokens de cor e a fonte do `iaschool-ui` pela nova paleta, conferindo contraste nos dois temas.
- [ ] Ligar o domínio `aiescola.com.br` na Vercel e atualizar Site URL e Redirect URLs do Supabase Auth.
- [ ] Consultar a marca AIESCOLA no INPI antes de registrar.
- [~] (30/10/2026) Landing pública em `/` para visitante sem sessão, login movido para `/entrar` (`src/pages/landing.tsx`). Verificado local em modo demonstração: desktop e 375 px sem rolagem horizontal, `/entrar` → login → painel; 333 testes em `src` e typecheck verdes. Falta: contato real em `VITE_DEMO_CONTACT_URL`, revisão jurídica do texto sobre ECA Digital e publicação.
- [x] (11/11/2026) Copy da landing corrigida em `src/pages/landing.tsx` e nas descrições de `index.html`, conforme `marketing/03-canais/landing/copy-landing-v2.md`: saíram "nunca as de outro aluno", a promessa com "só", a menção ao ECA Digital, "milhares de fotos", "em minutos", o álbum agrupado por evento, "baixam quando quiserem" e "Leve o próximo evento"; a FAQ passou a oito perguntas, com "Outras crianças podem aparecer nas fotos que a família recebe?". Ficou de fora a pergunta de preço (decisão aberta em `marketing/01-estrategia/oferta-e-preco.md`). `src/lib/landing-copy.test.ts` falha se uma frase reprovada voltar. Verificado local em modo demonstração: 1280 px e 375 px sem rolagem horizontal, nenhuma frase reprovada no texto da página, console sem erro; 339 testes em `src` e typecheck verdes. Sem publicação: a revisão jurídica do texto continua pendente no item da landing pública. Registro do achado de 31/10/2026: "Nunca as de outro aluno" (`landing.tsx:278`) e a FAQ "Uma família pode ver fotos de outro aluno? Não." (`:303-305`) contradizem a entrega com fotos nítidas, em que colegas aparecem em foto de grupo. A frase de conformidade com o ECA Digital (`:490`) não tem homologação. "Toda imagem gerada por IA sai identificada" (`:279`) promete mais que o aviso na mensagem de compartilhamento (`src/config/iaschool.ts:47-48`). Proposta em `marketing/03-canais/landing/copy-landing-v2.md`; achados em `marketing/07-conformidade/regras-de-comunicacao.md`.
- [x] (30/10/2026) Refino visual da landing (skill `impeccable`, polish + layout, mantendo marca e textos): botão principal em Azul Caderno (Faísca com texto branco dava 3:1), sem rótulos em caixa alta acima dos títulos, passos como linha do tempo, recursos com um destaque e lista, segurança e FAQ em lista, anel de foco azul em todos os links, cartão do álbum sem cobrir as fotos no celular e textos secundários a no mínimo 5:1. Conferido em modo demonstração em 1280 px e 375 px, sem rolagem horizontal nem erro no console; 333 testes em `src` e typecheck verdes. Sem publicação.
- [~] (10/11/2026) Vídeo de apresentação na landing: seção logo depois do hero, componente `LandingVideo` em `src/pages/landing.tsx` e arquivos em `public/video/` (MP4 de 34 s e 5,3 MB, capa e legenda pt-BR), gerados de `videos/2026-11-10-apresentacao-motion/`. Só baixa e toca no clique, com som; estados de carregando e erro com "Tentar de novo"; aviso de narração por IA. Verificado local em modo demonstração: 1024 px e 375 px sem rolagem horizontal, play com som, foco no vídeo, legenda com as 7 falas, estado de erro e console sem erro; 333 testes em `src` e typecheck verdes. Falta: publicar.
- [~] (10/11/2026) Motion na hero da landing: loop de 16,5 s, sem som e com fundo transparente, no lugar da ilustração estática, mostrando envio das fotos, sugestão do reconhecimento facial, conferência da equipe, separação por aluno e link do álbum no WhatsApp (logo oficial e iPhone com a conversa). Fonte em `videos/2026-11-10-hero-motion/`; componente `HeroMotion` em `src/pages/landing.tsx` e arquivos `hero-fluxo.webm` (1,3 MB), `hero-fluxo.mov` (2,3 MB) e `hero-fluxo-capa.webp` em `public/video/`. A ilustração estática fica para movimento reduzido, formato não suportado e falha. Verificado local em modo demonstração: Chromium em 1024 px e 375 px sem rolagem horizontal, pausa, parada fora da tela, queda para a ilustração em erro e em movimento reduzido, e WebKit (motor do Safari) tocando o HEVC com alfa; 336 testes em `src` e typecheck verdes. Falta: conferir em Safari e iPhone reais e publicar.
- [x] (10/11/2026) Regra 5 de `marketing/07-conformidade/regras-de-comunicacao.md` atualizada com a decisão da direção de 10/11/2026: entrega por WhatsApp aparece só nas peças aprovadas (vídeo de apresentação e landing, com o motion da hero); o envio comercial segue desligado e qualquer outra peça pede confirmação antes. `marketing/03-canais/plano-de-canais.md`, `marketing/painel.html` (só as duas entradas alteradas), o doc do módulo app e os roteiros dos dois vídeos passaram a apontar para a regra.
- [~] (10/11/2026) Reel "Depois da festa, quem separa as fotos?" (peça 5 de `marketing/05-conteudo/calendario-novembro-2026.md`): motion vertical 1080x1920 de 23 s (v04, 11/11/2026, com narração por IA na voz cedar em tom de conversa, numa tomada só, e música mais presente; a v03 soou robótica; a v02, sem narração, teve nota 8,5 do revisor), com texto na tela, música e efeitos, feito pela skill `video-aiescola`. Fonte e roteiro em `videos/2026-11-10-reel-quem-separa-as-fotos/`; render `renders/reel-quem-separa-as-fotos_v04.mp4` e exportação para redes com capa em `renders/social/` (fora do git). Sem WhatsApp e sem site no fecho; só ilustração sem rosto e dados fictícios. Verificado local: `check` do HyperFrames sem erro, quadros dos pontos alterados lidos, transcrição do MP4 exportado igual ao texto aprovado, −13,2 LUFS, pico −1,9 dBTP. Falta: alguém ouvir a v04, itens abertos da revisão da v02 (zoom, textos pequenos, link na bio), nova revisão, decidir música, legenda do post com o aviso de narração por IA e o link da demonstração, e publicar.
- [~] (11/11/2026) Três carrosséis do Instagram em motion, das pautas C02 ("A família não precisa baixar mais um aplicativo", 6 cards), C04 ("Os eventos de 2027 já estão no calendário", 8 cards) e C08 ("E se a IA errar?", 5 cards) da planilha "AIESCOLA - Conteúdos para Instagram" (aba Carrossel). Cada card é um vídeo 4:5 de 5 s, sem som, com pouco texto e motion desenhado (sem rosto, sem WhatsApp, nomes fictícios). Fonte, roteiro com as trocas de texto e legenda em `social/2026-11-11-c02-sem-aplicativo/`, `social/2026-11-11-c04-eventos-2027/` e `social/2026-11-11-c08-e-se-a-ia-errar/`; kit comum `motion/assets/cards.js` e corte por `.claude/skills/video-aiescola/scripts/cortar_carrossel.py`. MP4 por card em `renders/cards/` (fora do git). Verificado local: `check` do HyperFrames sem erro nos três, 19 MP4 com 150 quadros cada, primeiro e último quadro de cada card lidos sem sobra do card vizinho. Falta: alguém assistir no celular, decidir música pelo Instagram, revisão da direção e publicar. Status das pautas na planilha não foi alterado.

## Álbum do responsável com link reutilizável — 16/10/2026

- [~] (16/10/2026) O mesmo link opaco abre de novo e mostra as fotos aprovadas ainda disponíveis daquele responsável, agrupadas por evento, com busca e filtro. `public.delivery_album_tokens.used_at` marca a primeira abertura e não bloqueia a próxima. Cada abertura sem cookie cria outra sessão de 24 h em `public.delivery_access_sessions`, sem renovar a anterior. O conjunto sai de `public.delivery_album_session` para o mesmo `public.delivery_recipients.guardian_id` e `public.delivery_recipients.school_id`. SQL de referência: `artifacts/iaschool-app/supabase/fase5-album-open-link.sql`, sem migration no banco remoto. Revogação, outra família e item fora do conjunto continuam negados. OTP fica para depois do contrato. Verificação local: 329 testes em `src`, 8 testes Deno do álbum, ensaio PostgreSQL descartável com link reutilizável e typecheck verdes; fixture sintética em `127.0.0.1:5199` agrupou Formatura e Festa junina, a busca reduziu a lista e o filtro vazio não apagou o acesso. Commit local `d2eeafc` presente neste checkout; sem publicação registrada. O estado de PR remoto não foi consultado.

## Wizard de arte com modelo — 15/10/2026

- [x] (16/10/2026) Implementação e publicação registradas do wizard em três passos: alunos e turmas com lista alfabética por turma, modelo da escola com paginação e texto opcional, confirmação com fotos. O lote envia o modelo de estilo e a foto do aluno. SQL de referência em `artifacts/iaschool-app/supabase/generation-batches.sql` (`public.generation_batches.reference_post_id`, `public.generation_batches.reference_path`, fonte `reference_face`). Migration `iaschool_generation_batch_reference` (`20261016192755`) aplicada no projeto em 16/10/2026. API `iaschool-api` v7 publicada na Fly em 16/10/2026; `/api/healthz` 200 e lote sem sessão 401. App publicado no mesmo dia pelo PR #27 (`a656cca`): produção `dpl_4wmzoWgVmJUxn8qk1ft66H51aDmp` em https://iaschool-app.vercel.app, com o passo do modelo no pacote. Sem geração paga desta versão.
- [ ] Validar geração real sintética do wizard com modelo, sob autorização específica de custo. O ensaio de 12/10 validou a versão anterior.

## Envio pausado na tela de entregas — 15/10/2026

- [x] (15/10/2026) A escola vê "Aprovado, sem envio" e não recebe o botão de transmitir enquanto `school-delivery` não responde `sending: ready`. A ação `capability` devolve só o motivo, sem segredo. Código local verificado: 322 testes do app, 5 testes Deno do despacho e typecheck verdes; fixture sintética em `127.0.0.1:5198` mostrou o aviso de pausa sem botão e, com `envio=1`, o botão "Enviar texto e link". Publicado em 15/10/2026: PR #25 (`13eca4f`), app de produção `dpl_FdawDGUTsedR4xW9jQYnPi3bgeyn` no alias https://iaschool-app.vercel.app, função `school-delivery` v5 com JWT ligado. O bundle de produção contém o texto novo. Chamada sem sessão retornou 401. Não houve sessão de escola na conferência de produção. WhatsApp comercial permanece desligado.

## Fotos nítidas nas entregas — 13/10/2026

- [x] (13/10/2026) Decisão do usuário: entregar todas as fotos nítidas, sem desfoque e sem conferência manual de proteção. Remover essa exigência da interface, processamento e banco; preservar seleção/retirada de foto, aprovação, acesso por família e autorização do destinatário. Validar com material sintético e manter WhatsApp comercial desligado. Substitui a proteção localizada obrigatória da S05 nas entregas; não muda reconhecimento nem referências da geração.

Publicada em 13/10/2026: migration `iaschool_delivery_original_photos` (`20261013113430`) aplicada pelo MCP local; Edge `delivery-preview` v9 com JWT; ingest v6 (`deployment-01M4TGPSEWM2218R6WTMCD8EBR`), mesma máquina e recursos; app Vercel `dpl_64iuU8mzCYexreaBggzNdeFj3ey4` promovido. 320 testes app, 69 ingest, 25 funções, PostgreSQL descartável, typecheck/build e ensaio integrado real sintético passaram. O ensaio comprovou original sem regiões, arquivo corrompido isolado, retirada/seleção, aprovação pausada, prévia, sessão, download e revogação; limpeza conferida, zero WhatsApp/IA. A tela local conectada ao Supabase real foi reaberta, exibindo Atualizar fotos no lote antigo; não houve reprocessamento, retirada nem aprovação das fotos reais.

## Falha isolada e retirada de foto — 13/10/2026

- [x] (13/10/2026) Correção publicada: retirar foto problemática sem apagar original, salvar seleção e continuar somente com selecionadas válidas. Causa atual: origem existente sem revisão/regiões; motivo histórico opaco. Corrigida também consulta coletiva PGRST201 com FK explícita; prévia retorna URL ou motivo por item sem bloquear os outros. Worker v5 com códigos seguros e pré-check de revisão antes do download. Edge `delivery-preview` v8 autenticada; app `dpl_9aJPieg7bFgJFX1b2swFmbZYxkXw` promovido. 319 testes app, 64 worker, 24 funções, SQL descartável, typecheck/build e integração sintética real passaram. Retirada preservou origem e liberou seleção restante; aprovação pausada, sessão/download/revogação e limpeza conferidos, zero WhatsApp/IA. Verificação na UI real: quatro fotos pedem proteção, uma falhou, ações por foto presentes, sem erro global; seleção real não alterada. Sem migration nova.

## Clareza das entregas — 13/10/2026

- [x] (13/10/2026) Entregas simplificadas em preparo → conferência/aprovação → envio. Status de falha pede atenção; atualização de prévia sem fechar, rascunho salvo, nova tentativa somente das falhas, cancelamento com confirmação e revogação somente após possível emissão de acesso. Botões testados na fixture sintética: atualização, retry, salvar mensagem, aprovar, desistir e confirmar cancelamento. 316 testes app, typecheck/build e diff-check verdes. App publicado e promovido em 13/10/2026: `dpl_s2otZnquLRryKtraLFg6GxmR5DVJ`. Etapas/ação única/status de atenção/ausência de revogação antes do envio e bloqueio da aprovação conferidos no domínio principal. Prévia local aberta no navegador integrado em `http://127.0.0.1:5179/eventos/evento-b/entregas`, com fixture sintética. Lote real: quatro imagens sem revisão atual e uma falha após cinco tentativas, nenhuma aprovação; somente consulta, sem reenfileirar/cancelar fotos reais. WhatsApp comercial permanece desligado.

## Wizard e geração em lote — 12/10/2026

- [x] (12/10/2026) Ensaio real opt-in `artifacts/api-server/tests/generation-batch-real-synthetic.integration.test.ts`: Em 12/10/2026, uma geração sintética adicional autorizada passou pelo domínio do app, API v6 e ingest v4 publicados: lote com um aluno, uma tentativa e uma cota; pedido idempotente, listagem/retomada, PNG 1024×1024 salvo na galeria e download real, revogação bloqueando elegibilidade e nova assinatura. Zero mensagens WhatsApp. O corpo do teste passou; o cleanup inicial falhou ao usar download em cache para conferir remoção. A verificação foi corrigida para metadados do Storage, a limpeza foi concluída sem repetir geração e ausência de conta/escola/aluno/lote/arte/arquivos/cota/logs/filas conferida. 49 testes locais API e typecheck passaram depois da correção; teste pago ficou desativado na segunda rodada.

- [x] (12/10/2026) Wizard com autocomplete de alunos/turmas aptos, expansão sem duplicação, foto principal e modal Todas/Eventos individuais revisados, prompt comum e uma arte por aluno. Lote persistente no servidor, falha parcial e retry manual. 313 testes app, 49 API, 58 ingest, PostgreSQL descartável, typecheck/build e UI sintética passaram. Publicado em 12/10/2026: app Vercel `dpl_5pRkJ2TuKri1r6FGRYZSTaBUkU7f` promovido em `https://iaschool-app.vercel.app`, API v6 e ingest v4 saudáveis na Fly. Migration `iaschool_generation_batches` (20261012194454) aplicada via MCP local. Sessão do app carregou wizard e autocomplete sem erro; endpoints sem sessão retornaram 401. Privilégios das tabelas internas e helpers privados conferidos no banco real. Sem nova geração OpenAI; teste do lote com provedor simulado não comprova uma geração real remota. WhatsApp comercial permanece desligado; nenhuma Edge Function mudou neste wizard.

## Simplificação da geração — 12/10/2026

- [x] (12/10/2026) Substituído o recorte manual e a conferência obrigatória por foto de referência + prompt + Gerar arte, conforme pedido do usuário. App publicado e conferido em `/gerar`, API v5 saudável. 298 testes app, 28 API, typecheck/build verdes; fluxo sintético local com resultado/autosave/galeria/ampliar e tela pequena conferidos. Sem nova chamada paga à IA. Preservação de identidade orientada à IA, sem garantia de pixels originais. Sem alterar entregas, banco ou WhatsApp.

## Como usar

- `[x]` feito e verificado · `[~]` em andamento · `[ ]` a fazer · `[!]` bloqueado (diga por quê).
- Um item só vira `[x]` depois de executado e conferido (typecheck, teste, migration aplicada, tela aberta). "Escrito mas não rodado" fica `[~]`.
- Ao concluir um item, registre a data em `(dd/mm/aaaa)`. Datas sempre absolutas.
- Ao abrir uma frente nova, quebre-a aqui **antes** de codar; a spec detalha, o backlog rastreia.
- Regra bloqueante enquanto a seção "Transversal" não fechar: **nenhuma foto real de menor**. A única chamada externa antecipada é `controlled_zapi`, limitada pelos gates da spec §18.1; não libera uso comercial (ver `AGENTS.md`).

## Visão geral

| Fase | Marcos | Estado | Prazo estimado |
| --- | --- | --- | --- |
| 0 — Descontaminação | — | ✅ concluída (30/08/2026) | — |
| Transversal — produção e conformidade | pendências #1–#7 + publicação | Parcial: app/API publicados desde setembro; OTP, consentimento e álbum implementados. Domínio/e-mail, termo, Meta e liberação real pendentes | depende de compra de domínio/Resend/Meta |
| 1 — Fundação escolar | M1 (mínima) + Fase 1 completa | ✅ **M1 concluído** (20/09/2026); Fase 1 completa (CSV, telas do papel `dev`, professor da turma, remoção de `clubs`) segue aberta | 2–2,5 sem (M1) |
| 2 — Upload em massa | M2, M3 | ✅ **M2** (20/09/2026) e **M3** (21/09/2026) concluídos; `ingest-worker` implantado na Fly (26/09/2026) | — |
| 3 — Reconhecimento facial | M0 ✅, M4, M5, M6 | 🔬 spike feito; ✅ **M4, M5 e M6 concluídos** (21/09/2026); os dois workers implantados na Fly (26/09/2026); faltam as medições de aceite (§12.2) com acervo sintético | 6 sem |
| 4 — Autorização granular + portal | W2, S07 | Parcial: escopos e aceite por link implementados, álbum privado com publicação registrada; portal completo e homologação pendentes | sem prazo atualizado |
| 5 — Lote e WhatsApp | W0–W5 | Parcial: W0–W4 têm código e publicações registradas; envio controlado completo/Meta/W5 pendentes; geração em lote publicada | 4–6 sem de engenharia + prazo externo da Meta |

MVP para piloto em 1 escola = Fases 0 + 1 + 2 + 3 (com revisão manual
obrigatória) ≈ 2,5 a 3 meses a partir do início do M1 — 11,5 a 12,5 semanas
somando M1 a M6 (spec §13).

## Ajustes de produto (07/10/2026)

Spec: [`docs/spec-ajustes-cadastro-arte-escola.md`](docs/spec-ajustes-cadastro-arte-escola.md).
Não fecha a Fase 4 nem o W4. Conferência de tela no modo demonstração (07/10/2026), sem foto de criança e sem envio.

- [x] WhatsApp só do responsável; `students.whatsapp` deixa de ser obrigatório (spec §1) (07/10/2026)
- [x] Cadastro do aluno sem autorização; ficha com reconhecimento e envio separados; declaração do evento permanece (spec §2) (07/10/2026)
- [x] Foto de perfil vira rosto de referência quando o reconhecimento está ligado (spec §3) (07/10/2026)
- [x] Scanner na miniatura enquanto a referência processa (spec §4) (07/10/2026)
- [x] Tirar o passo de logo do assistente de arte; logo nunca vai ao modelo (spec §5) (07/10/2026)
- [~] Primeiro login da escola (spec §6) (07/10/2026): `mailer_autoconfirm` está ligado e os 7 usuários de `auth.users` estão confirmados, então o toast "Email not confirmed" não reproduz. O código deixou de derrubar a sessão quando a leitura de perfil falha e uma conta aprovada sem escola vê a tela de vínculo em vez do app vazio. O caminho cadastro → aprovação → primeiro login com conta nova não foi executado.
- [x] Ficha de gestão da escola no lugar da grade de cartões (spec §7) (07/10/2026)
- [x] Escola única não escolhe escola ao criar arte; plataforma escolhe (spec §8) (07/10/2026)
- [x] Arte em massa: decisões confirmadas em 12/10/2026 e wizard verificado/publicado; detalhes na seção Wizard acima (spec §9 e `08-wizard-geracao-lote.md`).
- [x] Combobox com pesquisa no lugar dos `Select` do app (spec §10) (07/10/2026)
- [x] Depois da revisão, porta para o lote de envio já existente em `/eventos/:id/entregas` (spec §11) (07/10/2026)

---

## Ajustes de produto (11/10/2026) — specs por entrega

**Atualizado em:** 12/10/2026. Origem: [Notion — IASCHOOL, Ajustes 11/10](https://app.notion.com/p/3f6a7bf7087d80ec83faefcd183bc0fe).
**Publicação concluída em 12/10/2026:** migrations `iaschool_adjustments_review_media` e `iaschool_adjustments_delivery_album` aplicadas pelo MCP local; `guardian-album` v1, `school-delivery` v1 e `delivery-preview` v3 ativas. API v4, ingest v3 e face v2 saudáveis na Fly, com máquinas/recursos preservados. App promovido na Vercel para https://iaschool-app.vercel.app, deployment `dpl_EHLnkZvopVcLNJDPkQU4ZBh1AyQ6`. Gate `DELIVERY_ALBUM_READY=false` confirmado; allowlist/teto/kill switch existentes preservados.

**Ensaio integrado real verde:** revisão/origem sintética, worker publicado, prévia/aprovação pausada, cookie privado no domínio do app, sessão de 24 h sem renovação, uso único, download JPEG da mesma versão/hash, assinatura até 5 minutos e revogação. Zero mensagens WhatsApp. Uma geração OpenAI autorizada retornou PNG 1024 com 18.600 pixels protegidos iguais ao original, cota única e auditoria sanitizada. Contas/escolas/dados/Storage/logs/cota do ensaio removidos e ausência de resíduos conferida; sem arquivos de evidência. O teste de rosto confirma origem/fila, sem afirmar reconhecimento real de uma pessoa.

**Correções encontradas na integração:** cookie do gateway separado do cookie do álbum via `getSetCookie()`; política `no-referrer` preservada na Vercel; geração sem retry automático do SDK (uma tentativa). Regressões verdes; novo typecheck do workspace verde. Permanecem os gates de produção para fotos reais de menores, termo entre famílias e liberação comercial/Meta; este ensaio não os fecha.

Plano e rastreabilidade: [overview do lote](docs/specs/ajustes-2026-10-11/overview.md).
T01–T12 são os identificadores do Notion, não os números das seções da spec de 07/10.
N-D1–N-D13 são as decisões desse Notion; não renumeram as decisões da spec de WhatsApp.

- [x] Conciliar a spec de 07/10 e a baseline de WhatsApp, registrar N-D1–N-D13 e criar/verificar overview + sete specs (11/10/2026). Status agora diferencia implementação local, ensaio e publicação.
- [x] **S01 — Cadastro da escola** (12/10/2026): ViaCEP com edição manual e respostas antigas protegidas; logo/cores históricos preservados no banco, retirados da interface e geração. CEP, número/complemento e salvamento manual conferidos. [Spec](docs/specs/ajustes-2026-10-11/01-cadastro-escola.md).
- [x] **S02 — Criação de artes** (12/10/2026): modelo na etapa com retry sem duplicação, quatro atalhos, ausência de faixa nas novas artes e composição determinística dos pixels da pessoa original com recorte humano. Servidor valida cabeça e conflitos antes da cota; escola confere montagem antes de salvar. Testes de pixels/erro/fallback e interface sintética verdes; provedor real não ensaiado. [Spec](docs/specs/ajustes-2026-10-11/02-criacao-artes.md).
- [x] **S03 — Pasta do aluno e ZIP** (12/10/2026): agrupamento/filtro por evento, vazio e pacote conforme seleção. ZIPs realmente baixados e abertos com imagens e pastas corretas. Teste e browser com 50 fotos leves em viewport de celular verdes (ZIP aberto, cerca de 0,32 s); memória/aparelho físico não medidos. [Spec](docs/specs/ajustes-2026-10-11/03-pasta-aluno-zip.md).
- [x] **S04 — Revisão e referências** (12/10/2026): seleção em lote humana; seletor por evento aceita só rosto confirmado, conserva origem/caixa e revalida autorização antes de enfileirar/processar. Referência na fila não aumenta cobertura. SQL local e 39 testes face verdes; seletor/confirmação ensaiados em fixture. [Spec](docs/specs/ajustes-2026-10-11/04-revisao-referencias.md).
- [x] **S05 — Proteção localizada** (12/10/2026): editor de corpo inteiro e conferência da foto completa, geometria/versão persistidas e renderer integrado à fila com conclusão atômica por tentativa/versão. Pixels sintéticos comprovam cena nítida e precedência das áreas protegidas. Outra criança permanece protegida enquanto não houver termo e prova específicos de exposição entre famílias. Histórico: `iaschool_s05_photo_person_regions` registrado como aplicado em 12/10/2026; confirmado no histórico remoto em 12/10/2026. SQL de referência: `artifacts/iaschool-app/supabase/fase5-person-regions.sql`; complemento aplicado em 12/10/2026: `fase5-review-media.sql`. [Spec](docs/specs/ajustes-2026-10-11/05-protecao-localizada.md).
- [x] **S06 — Preparação da entrega** (12/10/2026): texto limitado, seleção/ordem por família, snapshot aprovado, derivados conferidos e ações explícitas com guardas no servidor. Aprovar/preparar não envia. Provedor falso distingue aceita/enviada/entregue/lida/falha/incerta; repetição automática incerta bloqueada. Rascunho v2 e aprovação ensaiados. [Spec](docs/specs/ajustes-2026-10-11/06-preparacao-entrega.md).
- [x] **S07 — Álbum privado** (12/10/2026): token no fragmento, uso único atômico, cookie HttpOnly e sessão fixa de 24 h, arquivos até 7 dias e URLs até 5 min. Download/ZIP, revogação e reenvio sem renovar sessão implementados; concorrência SQL e isolamento verdes. Álbum/ZIP sintético conferido no navegador e viewport de celular. [Spec](docs/specs/ajustes-2026-10-11/07-album-privado.md).
- [x] Aplicar os dois SQLs e publicar funções/app/API/workers, com autorização do usuário (12/10/2026). Ensaio integrado sintético e uma geração real verdes; nenhum envio WhatsApp e gate permanece `false`. Não há migration/Edge Function pendente deste lote. Ativação de envio é decisão separada.

As marcações acima representam **implementação local verificada**, com ensaio integrado publicado descrito acima. Cenários completos de leitor de tela, aparelho físico e termo entre famílias continuam identificados nas specs. A autorização posterior cobre banco real, publicação e ensaio sintético com uma geração pela chave existente. Envio comercial permanece excluído; não houve foto real de menor. Este lote não fecha Fase 4, W4, gates de produção ou arte em massa da spec de 07/10 §9.

---

## Fase 0 — Descontaminação ✅ (30/08/2026)

Detalhe completo no Anexo A da pivotagem. Typecheck, build e 84 testes unitários passando.

- [x] Remover entidades de futebol: `POSITIONS`, `plausibleMetricValue()`, `Student.position/heightCm/weightKg`, `Metric`/`MetricValue`, `Club.uniforms`, `GeneratedPost.metrics`, página `/metricas` (30/08/2026)
- [x] Renomear domínio: `Club` → `SchoolBrand`, `clubId` → `schoolBrandId`, `pages/clubs.tsx` → `school-brands.tsx`, chaves `r9:` → `iaschool:` (30/08/2026)
- [x] Reescrever prompt de geração: placeholders `{{nome_escola}}`, `{{cores_escola}}`, `{{#logo_escola}}`; remover `{{#logo_r9}}`, `{{posicao}}`, `{{metricas}}` (30/08/2026)
- [x] Wizard de geração 7 → 4 passos; selo da plataforma removido por completo (30/08/2026)
- [x] Comunicação: textos de "atleta/escolinha" → "aluno/escola" em todas as telas (30/08/2026)
- [x] Marca e pacotes: `artifacts/r9-app` → `iaschool-app`, `iasport` → `iaschool-ui`, logos, policies `iaschool_storage_*`, templates de e-mail, workflow do GitHub (30/08/2026)
- [x] Rebrand do design system e ligação do modo simulação do OTP (commit `f244acb`) (30/08/2026)
- [x] Banco Supabase `jtyyauivokutperouqyh` provisionado do zero em 7 migrations via MCP; `setup.sql` limpo (30/08/2026)
- [x] Super admin provisionado e aprovado (30/08/2026)
- [x] Edge function `send-guardian-code` em modo simulação, com 7 testes de integração em `tests/guardian-verification.integration.test.ts` (30/08/2026)
- [x] Docs: `pivotagem-iaschool.md`, `pendencias-producao.md`, `diagnostico-geracao-imagens.md`, `AGENTS.md`, `SUPABASE.md` (30/08/2026)

**Deixado de propósito** (não são pendências, são decisões): `LOGS_ADMIN_EMAIL` antigo, variáveis `IASPORT_TEST_*` locais, tabela `clubs` no banco (vai para a Fase 1). `supabase/pivot-fase0.sql` só serve para bases legadas; o banco atual nasceu limpo.

Saíram desta lista na varredura de 26/09/2026 e viraram pendência em "Publicação, CI e higiene": o projeto Vercel `iaschool-api-server` (deploy por Git desligado via `artifacts/api-server/vercel.json` em 26/09/2026, o que funcionou — os commits seguintes não têm status da Vercel; a API da Vercel já devolve 404 para ele) e o `fly.toml` da raiz com `app = "iasport-image-api-r9"`, que parecia inofensivo mas é o destino do rewrite `/api` do app e não existe mais.

### Higiene pendente da Fase 0

- [x] Commitar o que está solto no working tree: spec, relatório do spike, `scripts/spike-face/`, deck regenerado (01/09), `scripts/deck/mobile.css`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, memórias (18/09/2026)
- [x] Adicionar `.playwright-mcp/` ao `.gitignore` (15/09/2026)
- [x] Abrir PR de `pivot/fase-0` → `main`: [andomingos87/iaschool#1](https://github.com/andomingos87/iaschool/pull/1), 9 commits (18/09/2026)
- [x] Apagar specs/planos divergentes (`docs/superpowers/`, memórias `.agents/memory/r9-*`) e corrigir Anexo B da pivotagem, cabeçalho da spec e memória de marca (15/09/2026)
- [x] Verificar os Problemas 2 e 3 de `docs/diagnostico-geracao-imagens.md`: **persistem**, conferido no código em 20/09/2026 (`mock/index.ts:689`, `api-server/routes/generation.ts:79`, `openai-generation.ts:81`). O Problema 1 foi superado pelo provisionamento de 30/08. O diagnóstico fica como spec das correções abaixo (20/09/2026)
- [ ] Geração em modo demo: decidir entre gerador mock (canvas) ou botão desabilitado com aviso; hoje chama o backend real sem token e falha sempre (`src/lib/data/mock/index.ts:1545`, conferido em 26/09/2026; a linha 689 citada em 20/09 mudou com o M4–M6)
- [ ] `api-server`: drenar o corpo da requisição antes de responder em `requireSupabaseUser`, ou mover o multer para antes da auth (`routes/generation.ts:79`). Efeito visto em produção em 26/09/2026: um upload de 20 MB sem sessão válida, pela Vercel, volta `502 ROUTER_EXTERNAL_TARGET_CONNECTION_ERROR` em vez do 401, porque a API fecha a conexão com o corpo pela metade. Com 10 MB o 401 chega
- [ ] Cliente: tratar `onerror` do XHR sem afirmar que é a internet do usuário (`src/lib/data/openai-generation.ts:81`)

---

## Transversal — Produção e conformidade

As pendências #1–#7 não andaram desde 30/08/2026 (só a reativação do Supabase e o PAT, em 20/09). Enquanto #1–#7 não fecharem, vale a regra bloqueante.

### Infra e cadastro (`docs/pendencias-producao.md`)

- [x] Projeto Supabase `jtyyauivokutperouqyh` estava **pausado** (free tier, inatividade); Anderson reativou em 20/09/2026. As 7 migrations e o super_admin estão intactos; o banco não tem mais nenhuma linha (20/09/2026)
- [x] **`SUPABASE_ACCESS_TOKEN` renovado** por Anderson em 20/09/2026; `apply_migration` via MCP voltou a funcionar e a migration do M1 subiu no mesmo dia. Fica registrado, para a próxima vez: `psql` direto em `db.jtyyauivokutperouqyh.supabase.co:5432` com `SUPABASE_DB_PASSWORD` é a saída enquanto o PAT não vem (foi o caminho do ensaio); o `DATABASE_URL` do `.env.local` aponta para o pooler de transação (porta 6543), que não conhece o tenant, e o de sessão (`aws-0-us-east-1`, porta 5432) funciona (20/09/2026)
- [ ] Evitar nova pausa por inatividade: ou subir o plano, ou um ping semanal (cron/edge) na REST enquanto o piloto não começa. Provavelmente já resolvido de fato: desde 26/09/2026 os dois workers consultam o banco a cada 1–5 s (`ingest-worker/src/config.ts:39-40`, `face_worker/config.py:20-21`). Não verificado se o Supabase conta isso como atividade; fechar quando passar uma semana sem pausa

- [ ] #1 Comprar domínio — bloqueia #2 e #3
- [ ] #2 Assinar o Resend — bloqueia #3
- [ ] #3 Confirmar domínio no Resend (SPF + DKIM, DMARC recomendado); configurar SMTP no Supabase; subir rate limits; cadastrar Redirect URLs — bloqueia #5
- [ ] #4 Criar template "Confirm signup" pt-BR (`supabase/email-templates/`); `reset-password.html` e `invite.html` já prontos
- [ ] #5 Ligar "Confirm email" no Supabase Auth
- [ ] #6 Testar cadastro ponta a ponta: escola → e-mail → confirma → "Aguardando aprovação" → super_admin aprova em `/aprovacoes`

### Publicação, CI e higiene (varredura de 26/09/2026)

Achados da comparação entre backlog, código local, GitHub, Vercel, Supabase e
Fly. Os três primeiros bloqueiam o piloto tanto quanto o e-mail e o WhatsApp:
sem eles a escola não tem onde abrir o sistema.

- [x] (30/10/2026) Resíduo de teste no banco real limpo: duas rodadas indevidas de `pnpm test` sem filtro no `iaschool-app` deixaram 2 usuários `rls-test-auth-a-…@example.com` com suas `public.schools` "Escola A" (14 `public.students`, 22 `public.authorizations`, 2 `public.student_reference_jobs`) e 20 arquivos órfãos em `delivery-assets` e `event-photos`. Apagados via MCP `supabase-iaschool` e Storage API, com contagem de 30/10 zerada depois. As 36 linhas de `public.biometric_events` dessas escolas saíram junto na cascata da escola. Sobra um resíduo igual de 15/10/2026 (1 usuário e 1 "Escola A"), não apagado.
- [x] (30/10/2026) Corrigir a limpeza de `tests/authorizations.integration.test.ts`: `cleanupTestData` em `tests/supabase-test-utils.ts` agora apaga `public.student_reference_jobs` da escola antes dela. Suíte rodada sozinha contra o banco real: 14/14 verdes e nenhum usuário, escola, aluno, autorização, job ou arquivo restante; ficam 3 linhas em `public.storage_purge_queue` (`student-refs`, `reference_job_removed`) para o `ingest-worker` consumir. As outras suítes de integração não foram rodadas. Causa: apagar a escola cascateia `public.student_reference_jobs`, cujo gatilho `review_media_job_deleted()` chama `enqueue_storage_purge` com o `school_id` já em remoção e viola `storage_purge_queue_school_id_fkey` (`artifacts/iaschool-app/supabase/`).
- [ ] Fazer `pnpm test` sem filtro no app não tocar o banco real por padrão (integração só com opt-in explícito).

- [x] **Publicar o `iaschool-app`.** Projeto `iaschool-app` criado na Vercel (time `andomingos87s-projects`), ligado a `andomingos87/iaschool` com raiz `artifacts/iaschool-app`, build `PORT=5173 BASE_PATH=/ pnpm run build`, saída `dist/public`, Node 24 e pnpm pelo Corepack (`ENABLE_EXPERIMENTAL_COREPACK=1`). Variáveis: só `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. Produção em `https://iaschool-app.vercel.app`, aberta; os previews ficam atrás do login da Vercel. O `vercel.json` ganhou fallback de SPA (sem ele, recarregar `/eventos` dava 404) e `x-vercel-enable-rewrite-caching: 0` no `/api`. No Supabase Auth, o Site URL era `http://localhost:3000` e a lista de Redirect URLs estava vazia, então o link de recuperação de senha caía no localhost: agora apontam para o app, os previews e `localhost:5174`. Conferido: login sem erro no console, bundle com a URL do Supabase certa, `/eventos` e `/alunos/:id` com 200. Não testado: login e geração com usuário de verdade no domínio publicado (26/09/2026)
- [x] **Subir a API de geração de arte e trocar o rewrite.** App `iaschool-api` na Fly (org `personal`, gru, shared-cpu-1x 512 MB, uma máquina, `auto_stop_machines = "stop"`), segredos `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` e `OPENAI_API_KEY`. `fly.toml` e `vercel.json` trocados no mesmo commit. O `Dockerfile` da raiz passou para o molde do `ingest-worker` (instala só o api-server, `pnpm deploy`, usuário sem privilégio, `HEALTHCHECK` em `/api/healthz`). Conferido: `/api/healthz` 200 direto e pela Vercel, e `/api/generation/quota` 401 sem sessão. Um upload de 20 MB passa pelo rewrite. O 502 que aparece nesse tamanho sem sessão é o bug do corpo não drenado, ver o item do `requireSupabaseUser` na higiene da Fase 0 (26/09/2026)
- [x] (12/10/2026) Ensaio real sintético da versão anterior de geração em lote, com cota, persistência, download e limpeza registrados acima.
- [ ] Aceite pago do wizard com modelo de 16/10 e medição do timeout do rewrite para a rota unitária legada; a chamada de lote atual é assíncrona.
- [x] O deploy de produção da Vercel e a imagem da `iaschool-api` saíram da branch `feat/publicar-app-e-api`, empilhada sobre `fix/varredura-codigo` (PR #10), e não da `main`. Conferido depois dos merges: o PR #11 entrou na `fix/varredura-codigo` 16 s depois de o #10 chegar à `main`, e o deploy de produção que a Vercel fez do #10 subiu com o `vercel.json` antigo (`/eventos` 404, `/api` 502) por uns 2 minutos. Corrigido pelo [andomingos87/iaschool#12](https://github.com/andomingos87/iaschool/pull/12). A produção agora roda `cc5d031`, da `main`, com rotas 200, `/api/healthz` 200 e cota 401. A imagem da `iaschool-api` não muda: `api-server`, `lib/`, `Dockerfile`, `fly.toml` e lockfile estão iguais entre `d847e85` e a `main`. Lição para PR empilhado: mergear o de cima primeiro, ou retargetar para a `main` antes de mergear (26/09/2026)
- [ ] Conferir o plano do time na Vercel: Hobby não permite uso comercial (`docs/estimativa-custos-por-aluno.md`), e o piloto é comercial
- [ ] Confirmar no painel da Vercel que o `iaschool-api-server` foi apagado (a API devolve 404 para ele em 26/09/2026, no mesmo time onde os deploys rodavam) e apagar os ambientes `Preview` e `Production` que sobraram no GitHub
- [ ] Desligar o produto antigo na Vercel: `ia-sport-image-r9-app` (repo `IA-Sport-image`) está no ar sem senha em `ia-sport-image-r9-app-two.vercel.app`; `ia-sport-image-api` está em `ERROR`
- [x] **Limpar o resíduo dos testes de integração no banco real** e corrigir a limpeza no `afterAll` (26/09/2026). Duas causas. (1) Ordem: o `afterAll` apagava o usuário antes da escola, e `events.created_by`, `photos.uploaded_by`, `authorizations.created_by` e outras colunas apontam para `auth.users` sem cascata — o delete do usuário falhava calado e ele ficava. (2) Bug de produto: apagar escola ou aluno com rosto de referência falhava sempre (ver o item do M6 sobre a trilha em cascata), por isso as 3 "Escola B" do teste de autorizações. Correção: `cleanupTestData()` nos utilitários de teste do app e do api-server apaga escola antes de usuário e **falha alto** se sobrar algo; os 7 arquivos de integração do app e os 3 do api-server passaram a usá-la (o api-server também deixava a escola da aprovação para trás). Apagados do banco: 87 usuários `rls-test-*@example.com` e as 7 escolas deles. Ficaram os 2 super_admins, a conta `escola@th2teste.com` e as 2 escolas demo. Verificado: a suíte inteira (app + api-server) rodou depois e não deixou nenhum usuário nem escola de teste; a mesma suíte de `photo-jobs` no código anterior deixou 2 usuários
- [ ] Decidir se as 2 escolas "(demo)" do banco real (12 alunos, 2 eventos, nenhuma foto) ficam como acervo de demonstração ou saem
- [ ] **Testes de integração disputam a fila com os workers da Fly.** Desde o deploy de 26/09/2026 o `ingest-worker` e o `face-worker` consomem `photo_jobs` e `student_reference_jobs` no mesmo banco em que os testes simulam o worker chamando `claim_*`. Resultado: 3 casos de `tests/photo-jobs.integration.test.ts` falham (o worker real leva parte dos jobs antes do teste: "29 ≥ 39", id de job diferente do esperado), e `authorizations` ("com consentimento o job entra…") falha às vezes pelo mesmo motivo. Não é regressão: falham igual no código anterior. Caminhos: pausar os workers durante a suíte (`fly scale count 0`), rodar a integração num branch do Supabase, ou fazer o teste reivindicar só jobs das escolas dele. Decisão pendente
- [ ] **CI rodando testes.** `.github/workflows/cross-platform-web.yml` faz só typecheck, build, testes de compatibilidade e smoke: nenhum dos números de teste deste backlog roda na CI. Falta também um comando só dos unitários do app — `test` (`vitest run`) junta os de integração, que batem no banco real e quebram sem as variáveis de ambiente. Rodar na CI: unitários do app (`vitest run src`), do ingest-worker e do face-worker (pytest)
- [x] Corrigir `artifacts/api-server/tests/generation-auth.integration.test.ts` (26/09/2026): gravava `role: "student"`, que a constraint recusa desde o M1. Saíram o usuário aluno, o caso "conta de aluno → 403" e o parâmetro `signup_school_id` dos utilitários; o ramo `role === "student"` de `supabase-auth.ts` foi apagado (código morto). Os 3 arquivos de integração do api-server rodaram contra o banco real: 10 de 10
- [x] Revogar `execute` de `anon` nas funções `security definer` (26/09/2026, migration `iaschool_revoke_definer_helpers_from_anon`): `confirm_guardian_code`, `has_profile`, `is_approved`, `is_dev`, `is_member_of`, `is_school_admin_of`, `is_super_admin`, `my_schools`. O grant vinha dos default privileges do Supabase, que `revoke ... from public` não alcança (regra registrada no `AGENTS.md`). Antes de aplicar: nenhuma policy para `anon`/`public` chama esses helpers e todo chamador do app é sessão autenticada; ensaio com rollback conferiu `anon` sem acesso e `authenticated`/`service_role` com. O linter caiu de 9 para 1 alerta de `anon`, que é `rls_auto_enable` (função de event trigger da plataforma, não chamável pela API)
- [ ] Ligar a proteção contra senha vazada no Supabase Auth (aviso do linter; conferir se o plano atual permite)
- [ ] Decidir se `andomingos87/iaschool` continua **público**. Nenhum segredo versionado (conferido em 26/09/2026; secret scanning sem alerta), mas specs de conformidade, deck, estimativa de custos e o SQL das travas estão abertos. Junto: proteger a `main` (hoje sem regra) e ligar o Dependabot
- [ ] Apagar as branches já mergeadas: 6 remotas (`feat/m1-*`, `feat/m2-*`, `feat/m3-*`, `feat/m4-*`, `fix/compat-scripts`, `pivot/fase-0`) e a local `switch`

### WhatsApp oficial + OTP (#7) — bloqueia foto real de menor

Decisão vigente: Meta Cloud API antes do comercial; ponte temporária `controlled_zapi` aprovada para ensaios. Não há fallback SMS implementado.

- [ ] Meta Business Suite: criar WABA, verificar empresa, número dedicado
- [ ] Template `guardian_verification_code`, categoria Authentication, `pt_BR`, botão de copiar código
- [ ] Secrets `WHATSAPP_TOKEN` e `WHATSAPP_PHONE_NUMBER_ID` no Supabase
- [x] (02/10/2026) OTP passou a usar hash e provedor; `demoCode`/`simulated` removidos do contrato atual. Fundação e funções com publicação registrada.
- [ ] Implementar adaptador Meta. O provedor disponível no código é Z-API; `meta_test` ainda não envia. Pré-requisito do ICP de redes desde 31/10/2026: sem ele nenhuma família recebe o pedido de autorização (seção "Comercial e piloto").
- [ ] Teste ponta a ponta: aluno menor → verificar responsável → compartilhar → linha em `share_logs`

### Comercial e piloto (`docs/apresentacao-iaschool.md`)

O deck (HTML 16:9 e 9:16, PDFs) está pronto e foi regenerado em 01/09/2026. Faltam decisões de negócio que ele já referencia:

- [~] (31/10/2026) Preço e modelo de cobrança definidos em entrevista com a equipe: R$ 6,00 por aluno por mês, pago pela escola ou rede; artes com IA incluídas até uma cota; mensal por no máximo 3 meses, depois trimestral, semestral ou anual com desconto; piloto pago com desconto, negociado caso a caso, só depois de liberar foto real. Registro em `marketing/01-estrategia/oferta-e-preco.md`; base de custo em `docs/estimativa-custos-por-aluno.md`, com `scripts/custos-por-aluno.py` e `scripts/custos-por-aluno-xlsx.py`. Falta: percentuais de desconto, tamanho da cota de artes, mínimo por escola (recomendado na estimativa de custo) e atualizar o slide 10.
- [x] (31/10/2026) Pasta `marketing/` com posicionamento, ICP, personas, jornada, oferta, marca, canais, roteiro de demo, objeções, calendário, roteiro de entrevista e regras de comunicação (`marketing/README.md`). Só Markdown; links internos conferidos.
- [ ] ICP definido em 31/10/2026: rede particular de 5 a 20 unidades em Guarulhos e São Paulo, decisor dono ou diretor(a) (`marketing/01-estrategia/publico-e-icp.md`). Para atender esse ICP, sobem de prioridade: a importação CSV de alunos e responsáveis (seção "Fase 1 completa"), o adaptador Meta (seção "WhatsApp oficial + OTP"), porque o link de autorização só sai pelo WhatsApp (`artifacts/iaschool-app/supabase/functions/request-guardian-consent/index.ts:5-6`), e o termo que declara a circulação da imagem entre famílias (seção "Conformidade antes de dado real").
- [ ] Decidir se o primeiro contrato de rede exige visão da rede. Hoje cada unidade é uma linha em `public.schools`, com `public.schools.plan` por unidade, e a mesma pessoa troca de unidade pelo vínculo em `public.school_members` (`artifacts/iaschool-app/supabase/fase1-min-schools-events.sql`). Não há painel consolidado nem cobrança por rede.
- [ ] Medir capacidade com volume de rede: unidade de até 2.000 alunos num evento grande, com `ingest-worker` e `face-worker` em uma máquina cada.
- [ ] Escolher 3 exemplos reais de arte para o slide 7 (material de teste, nunca foto real de menor)
- [ ] Confirmar prazos do piloto (slide 10)
- [ ] Obter identidade visual da rede-alvo para personalizar a capa
- [ ] Agendar a reunião com a diretora/mantenedora; objetivo é sair com piloto em 1 escola

### Conformidade antes de dado real (spec §9.6)

- [ ] Avaliação de impacto (Lei 15.211/2025 art. 8º, I; Decreto 12.880/2026 art. 47), incluindo a decisão D1
- [ ] Termo de consentimento do responsável para o escopo `biometric_sorting`, versionado — depende de texto jurídico; bloqueia **colher** consentimento no M4, não criar a tabela
- [ ] Política de privacidade descrevendo tratamento biométrico e prazo de guarda
- [ ] O termo precisa declarar três coisas que as decisões de 18/09/2026 assumiram: (a) a imagem do aluno autorizado **circula entre as famílias da turma** — o escopo `delivery_whatsapp`, como está, só cobre "enviar as fotos do meu filho para mim"; (b) revogar não recupera o que já foi entregue; (c) validar os prazos provisórios de **5 anos** de trilha e **15 dias** de resposta ao titular. Sobre os 5 anos: contra menor de 16 a prescrição não corre, então a trilha de um aluno da educação infantil talvez deva viver mais de uma década

---

## Fase 1 — Fundação escolar

### M1 — Fase 1 mínima (spec §4) · 2–2,5 semanas · risco médio

Pré-requisito de tudo: `photos` precisa de `event_id`, que precisa de `school_id`, e a RLS por `owner_id` precisa morrer antes.

> **Escopo fechado em 16/09/2026.** As propostas de 15/09 viraram decisão (#2, #3,
> #5 a #8, ver "Decisões tomadas") e a spec §4 foi reescrita no mesmo commit.
> O prazo subiu de ~2 para 2–2,5 semanas: entraram `guardians`, a consolidação de
> `clubs` e a migração do OTP do responsável, que não estavam orçados.

- [x] Migration `iaschool_fase1_schools_members_classes`: SQL de referência em `artifacts/iaschool-app/supabase/fase1-min-schools-events.sql`, **ensaiado com rollback na base real em 20/09/2026** (estrutura + migração de dados semeada + triggers + RLS por sessão simulada; 2 bugs de ordem corrigidos no ensaio: drops de função antes das policies dependentes, e conversão de `role` antes de trocar a constraint). Roteiro em `supabase/rehearsal/README.md`. **Aplicada em 20/09/2026** via MCP `apply_migration`, sem surpresa em relação ao ensaio. Decisão de implementação: escola migrada nasce com `schools.id = uid` do perfil, para o prefixo `{uid}/` dos objetos já no Storage continuar válido sem mover arquivo; a aprovação de cadastro cria escola + vínculo por trigger (`ensure_school_on_approval`), então a tela de aprovações não muda
  - [x] `schools` (tenant real, **absorve `clubs`**: `name`, `cnpj`, `address`, `contact`, `logo`, `colors`, `plan`) e `school_members` (`school_admin`, `school_staff`, `teacher`) (20/09/2026)
  - [x] `profiles.role` passa a papel **global**: `dev`, `super_admin`, `user`; vínculo com escola só por `school_members`. `is_super_admin()` passa a valer para `dev` e `super_admin`; `is_dev()` novo (20/09/2026)
  - [x] `classes` = sala, com série como coluna: `school_year`, `grade` (lista fixa no app: EI, 1EF…9EF, 1EM…3EM), `name`, `teacher_id`; `unique (school_id, school_year, grade, name)` (20/09/2026)
  - [x] `guardians` (`school_id`, `name`, `whatsapp`, `relationship`, `whatsapp_verified_at`, `user_id` nulo reservado para a Fase 4; `unique (school_id, whatsapp)`) — irmãos compartilham o responsável; substitui `students.guardian` (jsonb) (20/09/2026)
  - [x] `students.school_id`, `students.class_id`, `students.enrollment_number` (único por escola quando preenchido, chave da importação CSV), `students.primary_guardian_id` + índices (20/09/2026)
  - [x] `events` com `status`, `keep_originals`, `photo_retention_until`, `image_rights_declared_at/by` (20/09/2026)
  - [x] Helper `is_member_of(uuid)` **puro** (sem `is_super_admin()` embutido; as policies escrevem `is_member_of(school_id) or is_super_admin()`) e `is_dev()`. **Não** reaproveitar `my_school_id()` (colisão com o modelo antigo) e **não criar `active_school_id()`**: com `limit 1` ela quebra para admin de várias escolas; a escola "atual" é escolha de UI (20/09/2026)
- [x] Migração de dados `owner_id` → `school_id` (spec §4.7) — seção 4 do mesmo SQL, executada junto com a migration em 20/09/2026 (a base estava sem perfil de escola, então não havia linha a migrar; o caminho foi validado no ensaio semeado): uma `schools` por perfil `school_user` (dados de `clubs` copiados para a mesma linha); membro como `school_admin`; `students.school_id` preenchido; `students.guardian` (jsonb) → linha em `guardians`, deduplicada por `(school_id, whatsapp)`; `owner_id` vira coluna de auditoria
- [x] **Refazer o OTP do responsável no novo modelo** (spec §4.7, item 8) — SQL (seção 8: `guardian_verification_codes.guardian_id`, `confirm_guardian_code(p_guardian_id, p_code)`, trigger que impede carimbar `whatsapp_verified_at` fora da RPC e zera ao trocar o número), edge function reescrita (aceita `guardianId` ou `studentId`, autoriza por `school_members`) e `tests/guardian-verification.integration.test.ts` reescrito com 12 casos, **todos verdes contra o projeto em 20/09/2026**; a edge function foi republicada na versão 2 no mesmo dia. Antes disso, `guardian_verification_codes` é chaveada por `student_id`, `confirm_guardian_code` autoriza por `owner_id = auth.uid()` e escreve em `students.guardian`, e a edge function `send-guardian-code` segue a mesma chave. Os três passam a operar por `guardian_id`, com autorização por `is_member_of(guardians.school_id) or is_super_admin()`, gravando `guardians.whatsapp_verified_at`. O fluxo de conformidade que já estava no ar segue funcionando, agora por responsável
- [x] Trocar policies de `students`, `reference_posts`, `generated_posts` e dos buckets — aplicadas (seções 5 e 6) e cobertas pelos 43 casos de `tests/rls.integration.test.ts` (20/09/2026); `reference_posts` e `generated_posts` ganharam `school_id`; Storage valida o 1º segmento como uuid de escola via `storage_school_id()` para `is_member_of(school_id) or is_super_admin()`; `dev`/`super_admin` continuam vendo tudo
- [x] Ensaiar a migração e rodar `tests/rls.integration.test.ts` **reescrito** para o modelo por escola (pendente, recusado, órfão sem escola, isolamento A/B em 11 tabelas, admin de rede em A e B, lixeira, prefixo de Storage): 43 casos verdes contra o projeto depois da migration aplicada — membro de A não lê B, admin de A e B lê as duas, `user` sem vínculo não lê nada (20/09/2026)
- [x] Ajustar hooks/repositórios do app (`src/lib/data/supabase/`) para o modelo por escola, com seletor de escola atual para quem é membro de mais de uma (20/09/2026; typecheck do workspace, 81 testes unitários e fluxos do modo demo no navegador: login, cadastro de aluno com responsável e matrícula, OTP, wizard com a escola do aluno, aprovações, identidade da escola, cadastro público só de escola)
  - [x] `types.ts`: `UserRole` = `dev | super_admin | user`; `AppUser.schools` (RPC `my_schools`) + `Session.activeSchoolId`; `isPlatformAdmin()` (20/09/2026)
  - [x] `supabase/index.ts`: perfil + `my_schools()`, `setActiveSchool`, `signUp` só escola, upload com prefixo da escola ativa, `students` com embed de `guardians` e upsert por (escola, número), `schoolBrands` em `schools`, `school_id` em artes e referências, `confirmCode` por `guardian_id`, aprovações sem vínculo de conta (20/09/2026)
  - [x] `mock/index.ts` e `mock/seed.ts` no mesmo modelo, tolerando sessão gravada antes do M1 (20/09/2026)
  - [x] Checagens de papel de plataforma via `isPlatformAdmin` (aceita `dev`) em `App.tsx`, `app-shell.tsx`, `students.tsx`, `student-detail.tsx`; `gallery.tsx` ainda usa `role === "super_admin"` (só esconde ações de admin; corrigir quando o papel `dev` for usado de fato) (20/09/2026). A varredura de 26/09/2026 achou um segundo caso, no servidor — ver "Checagens de papel que ainda ignoram `dev`" na Fase 1 completa
- [x] Telas: identidade da escola virou só edição (a escola nasce na aprovação); ficha do aluno ganhou **matrícula** e perdeu o seletor de escola; seletor de escola ativa no topo para quem é membro de mais de uma (20/09/2026). Os dois toggles de consentimento (foto e envio por WhatsApp) e a foto de referência entram no M4, porque gravam em `authorizations`
  - [x] **Cadastro da escola** (`/escolas`, agora "Escola"): CNPJ com máscara e validação dos dígitos verificadores, endereço (CEP, logradouro, número, complemento, bairro, cidade, UF) e contato (telefone, e-mail, responsável). `schools.address`/`contact` são jsonb; jsonb só com campos vazios grava null, e CNPJ vazio grava null para não estourar o unique. O cartão mostra CNPJ, cidade e contato, com aviso de "cadastro incompleto" enquanto não houver CNPJ. O 23505 do CNPJ vira "Este CNPJ já está cadastrado em outra escola" (20/09/2026)
  - [x] **Turmas** (`/turmas`): CRUD de `classes` agrupado por ano letivo, série em lista fixa no app (`GRADES`/`GRADE_LABEL` em `types.ts`), contagem de alunos por sala e aviso de "N alunos ainda estão sem turma". A duplicata de (ano letivo, série, nome) é recusada no mock e no banco (unique 23505), com a mesma mensagem. Excluir a turma deixa o aluno sem turma (`on delete set null`), nunca apaga o cadastro (20/09/2026)
  - [x] **`students.class_id` ligado**: seletor de turma na ficha do aluno (turmas da escola do aluno, não da ativa), coluna "Turma" na lista e linha "Turma" na ficha (20/09/2026)
  - [x] Camada de dados: `ClassRepository` no contrato, com implementação Supabase e mock; `SchoolBrand` ganhou `cnpj`, `address` e `contact` (20/09/2026)
  - [x] Verificado: typecheck do workspace, 145 testes (87 unitários — 6 novos de `classes` no mock —, 46 de RLS — 3 novos do cadastro da escola — e 12 do OTP) e o fluxo no navegador em modo demo: criar turma, vincular a aluna demo, ver a contagem virar "1 aluno", gravar CNPJ/cidade/telefone e ver o CNPJ inválido ser recusado (20/09/2026)
- [x] Aposentar o autocadastro de aluno (decisão #2): saíram `role = 'student'`, `list_approved_schools()`, `my_school_id()`, `profiles.school_id`, `profiles.student_record_id`, `student-area.tsx`, `link-student-account-dialog.tsx`, o ramo de aluno de `signup.tsx` e o usuário demo "aluno". `src/lib/eca.ts` mantém `requiresGuardianAccount`/`AGE_ACCOUNT_LINK` (sem uso de produto, cobertos por teste) para a Fase 4 (20/09/2026)
- [x] Atualizar `SUPABASE.md` e a tabela de fases de `AGENTS.md` (20/09/2026; a spec §4 já tinha sido atualizada em 16/09/2026)
- [x] **Migration aplicada** (`iaschool_fase1_schools_members_classes` via MCP), edge function `send-guardian-code` republicada (versão 2, modelo por `guardian_id`) e os dois testes de integração rodados contra o projeto: `tests/rls.integration.test.ts` (43 casos) e `tests/guardian-verification.integration.test.ts` (12 casos), todos verdes. Duas correções saíram daí: o `afterAll` do teste do OTP não apagava as escolas criadas pela aprovação (`schools.id` é o uid, sem FK para `auth.users`, então não cascateia) e as funções `storage_school_id`/`touch_updated_at` nasceram sem `search_path` fixo (migration `iaschool_fase1_fix_function_search_path`; o SQL de referência também foi corrigido) (20/09/2026)

### Fase 1 completa (fora do M1, sem prazo)

- [ ] Importação de lista de alunos e responsáveis (CSV), casando por `enrollment_number`. Pré-requisito do ICP de redes desde 31/10/2026 (seção "Comercial e piloto").
- [ ] Professor responsável pela turma (`classes.teacher_id`): a coluna e o campo no domínio existem desde o M1, mas a tela não os expõe — falta listar os membros da escola (`school_members`), que hoje não tem repositório no app
- [ ] Remover a tabela `clubs` depois de um ciclo com `schools` estável (a consolidação em si entrou no M1; `my_school_id()` já morre no M1 com o autocadastro de aluno). O app não consulta mais a tabela (0 linhas no banco), mas o trabalho é maior do que parece: o **bucket** `clubs` ainda guarda o logo da escola (`src/lib/constants.ts:7`, `school-brand-form-dialog.tsx:409`) e `tests/rls.integration.test.ts:35` lista `clubs` entre as tabelas do domínio — apagar a tabela sem mexer nos dois quebra o upload do logo e o teste
- [~] Papel `dev`: telas de manutenção (`face_recognition_settings`, `prompt_settings`, expurgo manual, logs técnicos) — o papel nasce no M1, as telas podem vir depois. **Parcial** (conferido em 26/09/2026): `/admin/prompt` e `/admin/logs` existem desde a Fase 0 (`App.tsx:71-76`) e o `dev` já os enxerga, mas não são exclusivos dele como pede a decisão #5 (a policy de `prompt_settings` usa `is_super_admin()`, `setup.sql:493-505`). Faltam a tela de `face_recognition_settings` (com os cortes do lote) e o expurgo manual
- [x] Checagens de papel que ainda ignoravam `dev` (26/09/2026): `gallery.tsx` passou a usar `isPlatformAdmin`, e `logs-admin-auth.ts` aceita `super_admin` ou `dev`. A API de logs continua exigindo também o e-mail `LOGS_ADMIN_EMAIL`, que segue deixado de propósito (Fase 0)

---

## Fase 2 — Upload em massa

### M2 — Fotos e upload no cliente (spec §5.1, §6, §7.1) · 2 semanas · risco médio ✅ (20/09/2026)

Migrations `iaschool_fase2_photos_batch_jobs_buckets` e `iaschool_fase2_photos_event_school_check` (foto e lote só apontam para evento da própria escola) aplicadas no banco real em 20/09/2026 (referência em `supabase/fase2-photos-upload.sql`). Uploader em `src/lib/upload/` (sem React nem Supabase: recebe hash, preparo, repositório e store por injeção), telas em `src/pages/events.tsx`, `event-new.tsx`, `event-detail.tsx`.

- [x] Tabela `photos` com `unique (event_id, content_hash)` (idempotência do upload) e tabela `batch_jobs`; UPDATE do cliente só alcança `deleted_at` (trigger `photos_restrict_client_update`); RPC `event_photo_counts` (20/09/2026)
- [x] Buckets `event-photos` (só JPEG, 20 MB), `event-thumbs` (só WebP), `event-originals`, policies com `school_id` como primeiro segmento do caminho (20/09/2026)
- [x] Telas `/eventos` (lista por ano, status, contagem de fotos, selo da declaração) e `/eventos/novo` (nome, data, turma, retenção com **padrão de 2 anos** editável, `keep_originals`, declaração de direito de imagem — sem ela o upload não abre; a tela do evento oferece a declaração depois) (20/09/2026)
- [x] Aviso no evento: "N alunos desta turma estão sem referência; as fotos deles vão para a fila manual" — avisa, não bloqueia. Até o M4 não existe `student_reference_faces`, então o aviso conta todos os alunos ativos da turma (ou da escola); `ReferenceCoverageNotice` passa a subtrair quem tem referência quando a tabela chegar (20/09/2026)
- [x] Tela `/eventos/:id` com dropzone de pasta (drop recursivo via File and Directory Entries API + `webkitdirectory`), progresso do lote, lista de falhas com "tentar de novo", grade paginada das fotos enviadas (a galeria virtualizada com miniaturas é do M3) (20/09/2026)
- [x] Upload no cliente: 6 simultâneos; 3 retentativas com backoff 1s/4s/16s; SHA-256 em Web Worker antes do redimensionamento; fila em IndexedDB por `event_id` com retomada (persiste nome/tamanho/data e estado — o File volta quando a pasta é arrastada de novo, e só o que falta segue); limite 5.000 arquivos por lote; 2560px lado maior, JPEG q85 (D3). 18 testes unitários do orquestrador e do store (20/09/2026)
  - [x] HEIC convertido no cliente via `heic-to` (libheif em wasm, carregado sob demanda; licença LGPL-3.0). Exercitado em 26/09/2026 no Chromium do app (que não decodifica HEIC sozinho) com HEIC gerado pelo ImageIO do macOS, com grade de tiles e rotação `irot` como a do iPhone: 4032×3024 → 2560×1920 no evento, 1280×960 na referência, retrato sai em pé (1920×2560). HEIC sem MIME (Windows), com `application/octet-stream` e com nome de `.jpg` também convertem. **Falta conferir com uma foto saída de um iPhone de verdade**
- [x] Contagem de "já enviada" no conflito de hash (R2): conferência em lote antes de subir (`findExistingHashes`) + 23505 no insert como rede de segurança; o arquivo já subido é removido do bucket (20/09/2026)
- [x] `useImageUpload` atual permanece para logo e modelos de arte (20/09/2026)
  - [x] Corrigido em 26/09/2026: HEIC dava "Falha no upload" na foto do aluno, na logo da escola e nos modelos de arte, porque o hook mandava o arquivo direto para `browser-image-compression`. Agora usa `prepareAssetImage` (HEIC → JPEG, 1600px, 0,8 MB), aceita qualquer `image/*` que o navegador leia e sempre entrega JPEG, PNG ou WebP, os únicos que a API de geração aceita (BMP subia como BMP e seria recusado lá). GIF e SVG viram PNG para não perder a transparência de logo. Formato ilegível (TIFF no Chrome) mostra "Formato não suportado" com a lista dos aceitos, separado de falha de envio
- [x] Formatos do lote ampliados (26/09/2026): além de JPEG, PNG e HEIC, entram WebP, AVIF, GIF e BMP, todos convertidos para JPEG no cliente como antes; o `accept` dos seletores passou a listar as extensões, porque no Windows o seletor esconde o `.heic` quando só há MIME. TIFF e RAW continuam de fora: o Chrome não decodifica e não há conversor no cliente
- [x] Testes de RLS contra o banco real (`tests/photos-rls.integration.test.ts`, 11 testes): dedup por hash, isolamento entre escolas, UPDATE restrito a `deleted_at`, `batch_jobs`, `event_photo_counts`, Storage com prefixo da escola e MIME (20/09/2026)
- [x] Sobra do M2 resolvida no M3: `events.status` anda `draft` → `uploading` → `processing` (`finish_batch_upload`); o cliente sobe o original para `event-originals` (`{school_id}/{event_id}/{photo_id}.orig`, `Content-Type` do arquivo) quando `keep_originals` está ligado, e o `taken_at` é lido do EXIF do original antes do redimensionamento (21/09/2026)
  - [ ] Lixeira de eventos sem tela de restauração (continua): `EventRepository` só tem `moveToTrash` (`contract.ts:238`), sem listar nem restaurar; com fotos é igual (`contract.ts:312`)
  - [ ] Apagar foto pela tela: `useMovePhotosToTrash` (`hooks/use-photos.ts:79`) existe, mas nenhuma tela o usa (achado da varredura de 26/09/2026)

### M3 — Fila, ingest-worker e galeria (spec §5.2, §7.2, §10, §11) · 1,5 semanas · risco baixo ✅ (21/09/2026; deploy em 26/09/2026)

Migrations `iaschool_fase2_photo_jobs_queue` e `iaschool_fase2_batch_progress_rpcs` aplicadas no banco real em 21/09/2026 (referência em `supabase/fase2-photo-jobs-worker.sql`; ensaio com rollback e roundtrip funcional em `supabase/rehearsal/m3-checks.sql`). Worker em `artifacts/ingest-worker/`; cliente em `src/lib/gallery/`, `src/hooks/use-batch-progress.ts`, `src/components/event-photo-grid.tsx`, `event-upload-progress.tsx`.

- [x] Tabela `photo_jobs` + RPC `claim_photo_jobs` com `FOR UPDATE SKIP LOCKED`, `execute` só para `service_role` (D2). Enfileiramento por trigger `after insert on photos` a partir de `photos.batch_id` (nullable: cliente antigo segue inserindo, foto fica `pending` sem job — backfill opcional documentado). RLS ligada e sem policy (21/09/2026)
- [x] Job com 5 tentativas estouradas → `failed` com `last_error` (`complete_photo_job`), foto `failed` com `error`, e botão "N fotos não processadas — tentar de novo" na tela do evento (`retry_failed_photo_jobs`, membro da escola). A RPC seta a flag transacional `iaschool.photos_rpc` que o trigger `photos_restrict_client_update` passou a respeitar (21/09/2026)
- [x] `ingest-worker` (Node 24 + `sharp`, concorrência 8, claim de 16 com lease de 120 s): dimensões orientadas, EXIF só como reserva de `taken_at` (o cliente manda a data no insert), miniatura WebP 320px q80 em `event-thumbs` (D4), `complete_photo_job` enfileira `recognize`. Rodado contra o banco real com 12 fotos sintéticas + 1 corrompida: 12 processadas, 1 `failed` na 5ª tentativa, lote fechado como `failed`, 12 jobs `recognize` na fila. ~1–3 s por foto **daqui** (rede até o Storage domina); a meta de ≤ 300 ms (§11.1) só se mede com o worker na mesma região (21/09/2026)
- [x] Galeria virtualizada (`@tanstack/react-virtual`, `useWindowVirtualizer`): metadados das fotos de uma vez (paginado em blocos de 1.000 — antes o PostgREST cortava em 1.000 linhas), URLs assinadas só das células visíveis em lotes de 100 com cache por evento; célula sem miniatura vira skeleton, falhada vira aviso; lightbox assina a foto grande sob demanda. **Meta de ≤ 2 s com 2.000 fotos não medida**: não há acervo de demonstração desse tamanho (21/09/2026)
- [x] Progresso: contador otimista do cliente + assinatura Realtime em `batch_jobs` filtrada por `event_id`, com polling de 15 s como rede de segurança; a galeria é refeita com throttle de 3 s enquanto o worker roda. Polling de 2 s do M2 removido; fotos enviadas entram na lista sem refetch (R1) (21/09/2026)
- [x] Deploy do worker na Fly (26/09/2026): app `iaschool-ingest-worker`, org `personal`, gru, uma máquina `shared-cpu-1x` 1 GB, `min_machines_running = 1`, `auto_stop_machines = off`, check em `/health` passando; secrets `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` via `fly secrets set`. Build no builder remoto da Fly (Docker local continua desligado). Na primeira subida o worker já esvaziou a `storage_purge_queue` (5 recortes órfãos apagados do bucket `face-crops`)
- [x] `/health` responde 503 quando a view `stalled_batch_jobs` (lote `running` parado há > 10 min **com job pendente**) tem linhas, quando o laço trava (> 60 s sem tick) ou durante o encerramento; a checagem da Fly reinicia a máquina. Lote abandonado pelo cliente sem job pendente não derruba o health (21/09/2026)
- [x] Log estruturado (pino) com `batch_id`, `photo_id`, `job_id`, `attempt`, `duration_ms`, `result`; nunca nome de arquivo, nome de aluno ou URL assinada — verificado no ensaio ao vivo (21/09/2026)
- [x] Testes: 8 de integração da fila (`tests/photo-jobs.integration.test.ts`: `photo_jobs` invisível para `authenticated`, trigger de enfileiramento, `claim_photo_jobs` com 4 chamadas paralelas sem id repetido, lease expirado, ciclo completo até `failed` e retry, grants, `stalled_batch_jobs` sob RLS) + os 11 de RLS de `photos` do M2 (dedup e isolamento entre escolas) verdes; 20 unitários do worker (sharp com imagem sintética, laço com concorrência ≤ 8 e shutdown, health, config); 23 unitários novos no app (EXIF, layout, cache de URLs, throttle, uploader) (21/09/2026)
- [ ] Sobras do M3: backfill das fotos `pending` do M2 sem `batch_id` (só se houver dado real — hoje não há nenhuma foto no banco); medir R3 (≤ 2 s com 2.000 fotos) com acervo de demonstração; HEIC testado com arquivo do ImageIO do macOS, falta uma foto de iPhone. Saíram daqui em 26/09/2026: o `events.status` parado em `processing`, resolvido pelo M5 (`fase3-face-recognition.sql:314-328` passa o evento para `review` e `fase3-review-audit-purge.sql:500` para `ready`), e a medição da §11.1, que ficou só nas sobras do M5

---

## Fase 3 — Reconhecimento facial

### M0 — Spike ✅ (31/08/2026)

- [x] Benchmarks de velocidade, escala, acurácia e vazão em `scripts/spike-face/` (LFW, Apple M4, CPU) (31/08/2026)
- [x] D1 confirmada: InsightFace `buffalo_l` self-hosted. Precisão 0,993, cobertura 0,954, 4,6% para revisão, 0,21 s/foto, ~7 min por evento de 2.000 fotos (31/08/2026)
- [x] Limiares recalibrados na spec: `tau` 0,52, margem 0,10, rosto < 60px direto para revisão, `det_size` 640 na referência / 1600 no evento, 1 processo por máquina (31/08/2026)
- [x] `Dockerfile` do `face-worker` esboçado, apagando `genderage` e landmarks da imagem (31/08/2026)
- Dispensada, fora do backlog: medição em GPU — CPU cumpre a meta com folga
- Opcional, fora do backlog: comparação com AWS Rekognition — não executada (sem credencial)
- [!] Acurácia em criança de 4 a 10 anos — **não pode ser medida antes do piloto** (regra de conformidade proíbe foto real). É o risco que sustenta a revisão humana obrigatória (D6)

### M4 — Autorizações e rosto de referência (spec §5.3, §5.4, §7.4) · 1 semana · risco médio ✅ (21/09/2026; embedding entregue pelo M5 no mesmo dia)

Quatro migrations aplicadas no banco real em 21/09/2026
(`iaschool_fase3_authorizations_reference_faces`,
`iaschool_fase3_has_active_authorization_tenant_check`,
`iaschool_fase3_reference_face_jobs` e
`iaschool_fase3_reference_job_revoked_guard`; referência em
`supabase/fase3-authorizations-reference-faces.sql`, ensaio com rollback,
migração de dados semeada e roundtrip funcional em
`supabase/rehearsal/m4-seed.sql`, `m4-checks.sql` e `m4b-checks.sql`).

Camada de app: `AuthorizationRepository` e `ReferenceFaceRepository` no
contrato, com implementação Supabase e mock; `use-authorizations.ts` e
`use-reference-faces.ts`; `student-authorizations-card.tsx` e
`student-reference-faces.tsx`; indicador de prontidão em `students.tsx`.

- [x] Tabela `authorizations` com os **quatro** escopos da spec §5.4 (`biometric_sorting`, `delivery_whatsapp`, `internal_use`, `social_media`), `guardian_id`, `evidence` (termo, versão, data), `revoked_at`, **sem policy de delete**. Criar a tabela **não** depende do texto jurídico; `internal_use` entra desde já porque separar escopos depois exige recolher o consentimento outra vez (21/09/2026). Três travas além do que a spec pedia, todas cobertas pelo roundtrip: um índice único parcial garante um consentimento ativo por (aluno, escopo) — reconceder depois de revogar é linha nova, o histórico fica; o trigger `authorizations_check_school` recusa aluno ou responsável de outra escola; e `authorizations_restrict_client_update` congela a prova (pela API só `revoked_at` muda, e só de nulo para uma data — desrevogar dá erro). O privilégio de `delete` também foi revogado de `anon`/`authenticated`, não só a policy
- [!] Colher consentimento real em `authorizations` — bloqueado pelo texto jurídico do termo (seção Transversal). O que trava é gravar `granted_at` com `evidence` de um responsável de verdade, não a estrutura
- [x] Migrar `students.guardian->>'consentAt'` para `authorizations`, mantendo o booleano como origem (21/09/2026). **Decisão de conformidade:** o carimbo legado é um booleano genérico ("autorizou o uso da imagem e dos dados"), então vira **só `internal_use`** — o escopo mais restrito que cobre o que o produto já fazia. Nenhum `biometric_sorting`, `delivery_whatsapp` ou `social_media` é inferido dele: consentimento que ninguém deu não se deduz de um booleano antigo. `evidence.source = 'students.guardian.consentAt'` marca o que é herança para a revisão jurídica. Na base real não havia linha a migrar (banco sem alunos); o caminho foi validado no ensaio com `m4-seed.sql`
- [x] Ficha do aluno: dois toggles, "foto para reconhecimento" → `biometric_sorting` e "envio por WhatsApp" → `delivery_whatsapp` (21/09/2026). Cada toggle grava uma linha em `authorizations` com `evidence` (`source: school_declaration`, quem registrou, quando, `terms_version` **nulo** enquanto o texto jurídico não existir), nunca um booleano em `students`. O cartão diz na tela que marcar ali é a escola declarar que colheu, não o aceite do responsável, e que revogar não recupera o que já saiu. Desligar abre confirmação e carimba `revoked_at`; a linha anterior fica no histórico. `internal_use` aparece só de leitura, marcado como herança quando veio da migração do consentimento antigo
- [x] Tabela `student_reference_faces` (sem policy; só `service_role` e RPC) + bucket `student-refs` (21/09/2026). A extensão `vector` foi instalada aqui (estava listada no M5; sem ela a coluna `embedding` não existe). O trigger `student_reference_faces_check` exige `authorization_id` de `biometric_sorting` **ativa e do próprio aluno** — a D5 passa a viver no banco, não na tela. O bucket repete a trava no Storage: o insert só passa se o aluno do 2º segmento do caminho tiver consentimento ativo. Leitura pela tela por `list_student_reference_faces`, que nunca devolve o vetor
- [x] Aba "Rosto de referência" em `/alunos/:id` (21/09/2026): **1 foto aceita no cadastro**, com aviso "cobertura baixa" até haver 2; sem `biometric_sorting` ativo a tela não deixa cadastrar e explica que a trava é do banco, não dela (decisão #8). A foto é preparada no cliente (HEIC → JPEG, 1280px de lado maior, sem EXIF — `prepareReferencePhoto`), sobe para `student-refs` e entra na fila; a tela mostra "aguardando processamento", deixa descartar, e mostra falha com "tentar de novo". Remover uma referência processada passa por `delete_student_reference_face`, que devolve o caminho para o cliente apagar o objeto
- [x] `student_reference_faces.retention_until` = **fim do ano letivo**, sem renovação automática (21/09/2026): default `reference_retention_default()` = 31/12 do ano corrente. O efeito de vencer (apagar a referência mantendo o `student_id` das fotos confirmadas) é o expurgo do M6, que passou a rodar diariamente no `pg_cron` em 21/09/2026 — até lá o prazo era registro, não ação
- [x] Indicador de prontidão na lista de alunos (21/09/2026): "N de M com rosto de referência · N sem consentimento · N autorizados sem foto · N aguardando processamento · N com cobertura baixa", com os dois primeiros recortes clicáveis. Junta `student_biometric_readiness(p_school)` com a contagem da fila; a coluna "Situação" da tabela passa a mostrar o estado por aluno. `ReferenceCoverageNotice` (aviso do evento, M2) passa a subtrair quem já tem referência processada
- [x] Texto da aba de referência (26/09/2026): saiu "Esse serviço ainda não está no ar"; a tela agora diz que o rosto vira referência depois que o reconhecimento processa a foto e que foto sem exatamente um rosto volta como falha. Comentário do componente atualizado. Conferido no modo demo com uma foto sintética na fila
- [x] Embedding de referência com `det_size` 640 — entregue pelo laço de referência do `face-worker` (M5, `face_worker/loop.py` e `handlers.handle_reference`) em 21/09/2026 e no ar desde 26/09/2026. Status corrigido de `[~]` para `[x]` na varredura de 26/09/2026. Histórico: no M4, **o caminho estava pronto, o motor não**. A fila `student_reference_jobs` liga a tela ao worker (mesma forma de `photo_jobs`: lease, 5 tentativas, `claim`/`complete` só para `service_role`), o roundtrip está testado no banco real e o consentimento é conferido duas vezes, ao enfileirar e ao concluir — revogado no meio, o job morre como `revoked` e nenhuma referência nasce. O que falta é quem calcula o vetor: InsightFace em Python, que é o `face-worker` do M5. Decisão de 21/09/2026: não duplicar esse worker no M4 nem gravar embedding de mentira para destravar tela — até o M5 as fotos ficam `queued` e a tela diz isso

### M5 — face-worker, atribuição e pasta do aluno (spec §5.3, §7.3, §7.6, §11) · 2,5 semanas · **risco alto** ✅ (21/09/2026; deploy em 26/09/2026)

Migrations `iaschool_fase3_photo_faces_recognition` e
`iaschool_fase3_permanent_job_failure` aplicadas no banco real em 21/09/2026
(referência em `supabase/fase3-face-recognition.sql`; ensaio com rollback e
roundtrip funcional em `supabase/rehearsal/m5-checks.sql`). Worker em
`artifacts/face-worker/`; pasta do aluno em
`src/components/student-photo-folder.tsx`.

- [x] Instalar extensão `vector` no projeto (21/09/2026, antecipada no M4: `student_reference_faces.embedding` depende dela)
- [x] `docker build` — feito em 21/09/2026, do `Dockerfile` do próprio `face-worker` (o de `scripts/spike-face/` era o esqueleto). A imagem sobe, carrega os modelos embutidos em ~1,1 s e responde `/health` 200 sem baixar nada em runtime. Conferido também que só `det_10g.onnx` e `w600k_r50.onnx` ficam na imagem: `genderage` e os dois de landmark são apagados
- [ ] Rodar `bench_throughput.py` **na máquina alvo** da Fly antes de dimensionar; os números do spike são de Apple M4
- [x] `face-worker` (Python 3.12, `onnxruntime` + `insightface`, modelos embutidos, `service_role`, 1 processo por máquina) (21/09/2026). Um motor só serve os dois `det_size`: `FaceAnalysis.prepare()` troca campos do detector sem recarregar sessão ONNX, então 1600 e 640 dividem os mesmos modelos em memória
- [x] Laço de **referência** no mesmo worker (`det_size` 640), com prioridade sobre o reconhecimento: é ele que destrava o cadastro da escola (21/09/2026). Retrato sem rosto ou com mais de um é recusado **de vez**, não retentado — escolher o maior arriscaria matricular o rosto errado, e referência errada não erra uma foto, erra todas as daquele aluno
- [x] Tabela `photo_faces` com `state` (`suggested`, `unassigned`, `confirmed`, `rejected`, `not_a_student`, `adult_or_staff`), `runner_up_*`, `reviewed_by/at` (21/09/2026)
- [x] `face_recognition_settings` (linha única) com `tau`, margem, `min_face_px`, `det_size` de evento e de referência (21/09/2026). Leitura para qualquer autenticado; **escrita só do papel `dev`** (decisão #5, não "super admin" como dizia este item): mexer no limiar muda quantos rostos de criança o sistema atribui sozinho. O worker relê a linha a cada minuto — recalibrar no piloto não exige deploy. Falta a tela, que é o item "Papel `dev`" da Fase 1 completa
- [x] Busca vetorial dos 5 vizinhos **filtrada por `school_id` dentro de função `security definer`** (D7), executável só pelo `service_role` (21/09/2026). Referência vencida não entra na comparação
- [x] Persistir embedding só quando corresponde a aluno com `biometric_sorting` ativo; rosto sem correspondência guarda só bbox + recorte (D5) — o worker nem tenta, e o trigger recusa se tentar (21/09/2026)
- [x] **`bbox` e `det_score` de todo rosto detectado sobrevivem ao expurgo do recorte e do vetor** (21/09/2026): as duas colunas são `not null`, e o M6 vai apagar recorte e vetor sem tocá-las
- [x] Bucket `face-crops` para os recortes da revisão (21/09/2026). Caminho `{school_id}/{event_id}/{photo_id}-{i}.jpg` em vez do `{face_id}.jpg` da spec §6: é determinístico, então reprocessar o lote sobrescreve em vez de deixar recorte órfão. Escrita só do worker (sem policy de insert); membro lê e apaga
- [x] `revoke select on photo_faces from authenticated` + `grant select` de colunas sem `embedding` (21/09/2026). Testado pela API: `select=embedding` e `select=*` são recusados, e o conjunto de colunas permitido volta normal
- [x] Pasta do aluno como consulta N:N (R4, R6), aba "Fotos de eventos" em `/alunos/:id` (21/09/2026). RPC `student_photos`, só `confirmed`; foto com cinco crianças confirmadas aparece nas cinco pastas, com um arquivo só. A aba ficou vazia até o M6; desde a tela de revisão ela enche com o que uma pessoa confirmou, e ganhou o botão de baixar tudo em ZIP
- [x] `SUPABASE_SERVICE_ROLE_KEY` só nos workers; nunca logar embedding, recorte ou nome (21/09/2026) — o log é JSON com id, contagem, duração e resultado, e o formatter não deixa passar nem stack trace do OpenCV, que carregaria caminho de arquivo
- [x] Deploy do `face-worker` na Fly (26/09/2026): app `iaschool-face-worker`, org `personal`, gru, uma máquina `shared-cpu-2x` 2 GB, check em `/health` passando, motor carregado em ~13 s. Pegadinha registrada no README: o `fly deploy` precisa rodar **de dentro** de `artifacts/face-worker` (passar a pasta como contexto faz o flyctl não achar o `--config`)
- [ ] Sobras do M5: medir §11.1 (≤ 300 ms por miniatura) com o worker na mesma região (agora possível: os dois workers rodam em gru); recalibrar `tau`/margem com dado de criança no piloto. O `bench_throughput.py` na máquina da Fly é o item próprio acima

### M6 — Revisão, trilha, expurgo e aceite (spec §7.5, §9.4, §12) · 2,5 semanas · risco médio ✅ (21/09/2026, exceto aceite medido; deploy dos workers em 26/09/2026)

> **Decisão de 18/09/2026:** D6 mantida, com o custo operacional atacado por
> confirmação em lote por aluno. Prazo de 2 para 2,5 semanas — é uma tela a mais
> que a fila original, com RPC de lote e testes de concorrência.

Cinco migrations aplicadas no banco real em 21/09/2026
(`iaschool_fase3_biometric_events`, `iaschool_fase3_storage_purge_queue`,
`iaschool_fase3_review_rpcs`, `iaschool_fase3_purge_expired_biometrics` e
`iaschool_fase3_purge_cron`; referência em
`supabase/fase3-review-audit-purge.sql`, roundtrip funcional com rollback em
`supabase/rehearsal/m6-checks.sql`).

Camada de app: `FaceReviewRepository` no contrato, com implementação Supabase
e mock; `use-face-review.ts`; `pages/event-review.tsx`;
`components/review-student-card.tsx` e `review-face-queue.tsx`; `lib/zip.ts`.
Varredura do Storage em `artifacts/ingest-worker/src/purge.ts`.

- [x] Tela `/eventos/:id/revisao`, **aba padrão por aluno**: um cartão por aluno com a grade dos `suggested` dele no evento, partida por faixa de confiança (alta marcada, "precisa de atenção" desmarcada), confirmação em lote; célula de 150px para cima — recorte pequeno não é revisão, é carimbo (21/09/2026). Os dois cortes (`bulk_min_sim` 0,64 e `bulk_min_margin` 0,15) moram em `face_recognition_settings`, recalibráveis sem deploy, e a RPC já devolve `high_confidence` pronto
- [x] Mesma tela, **aba de exceção**: fila individual (recorte, foto inteira, candidatos, atalhos `←/→`, `1..3`, `N`, `A`) para `unassigned` e para os desmarcados no cartão (21/09/2026). **Divergência da spec §7.5, que pedia 3 candidatos sempre:** rosto `unassigned` não guardou vetor — por D5, biometria só persiste para aluno com consentimento —, então para ele não há candidato a calcular. A tela diz isso e cai para a busca de aluno por nome. Onde há vetor, `face_candidates` roda a busca dos 3 vizinhos
- [x] RPCs `confirm_face` e `reject_face` (`security definer`, checam `is_member_of` e a autorização do aluno); `not_a_student` e `adult_or_staff` apagam recorte e vetor na hora e enfileiram o objeto para o expurgo do Storage (21/09/2026)
- [x] RPC `confirm_faces_bulk(p_face_ids uuid[], p_student_id uuid)`: `security definer`, **em transação**, as mesmas checagens de `confirm_face` aplicadas ao conjunto — uma face reprovada não confirma nenhuma (21/09/2026). As linhas são travadas em ordem de `id`, que é o que evita deadlock entre dois revisores
- [x] Nenhum `confirmed` sem `reviewed_by` (D6, R7), **inclusive vindo de lote**: além da RPC, um CHECK no banco recusa a linha por qualquer caminho, e `auth.uid()` nulo derruba a chamada — de propósito o `service_role` não confirma rosto nenhum. Uma linha em `biometric_events` por lote (`kind='face_confirmed'`, `detail={face_ids,count,event_ids}`) (21/09/2026)
- [x] Teste de concorrência: duas chamadas paralelas de `confirm_faces_bulk` no mesmo aluno somam exatamente 2 confirmações de 2 faces — não confirmam duas vezes nem perdem face (`tests/face-review.integration.test.ts`) (21/09/2026)
- [x] Ação "não é aluno" **dupla** na revisão: "Criança de fora" (`not_a_student`, sai borrada) e "Adulto / equipe" (`adult_or_staff`, vai nítido). O sistema não infere idade — o `genderage` foi apagado da imagem do worker de propósito (21/09/2026). Os dois mantêm `bbox` e `det_score`, verificado em teste
- [x] Aba Fotos de `/alunos/:id` mostra **só `confirmed`** (já era assim desde o M5; o M6 é o que faz um rosto chegar a `confirmed`); sugestão nenhuma sai dali para download ou envio (21/09/2026)
- [x] Baixar as fotos do aluno em ZIP, gerado sob demanda (21/09/2026). ZIP "store" escrito à mão em `src/lib/zip.ts` (9 testes): JPEG já é comprimido, e o workspace aplica `minimumReleaseAge` a pacote novo. Nada é guardado no Storage — um ZIP parado seria uma segunda cópia da imagem do menor para expurgar depois
- [x] `biometric_events` append-only, com `student_ref` (matrícula gravada no momento do fato) (21/09/2026). **Mais restrito do que a spec §9.4 pedia:** sem policy de insert para `authenticated` — trilha que o cliente escreve é trilha que ele forja. Consentimento e referência viram linha por **trigger**; revisão e expurgo, por RPC `security definer`
- [x] `purge_expired_biometrics()` diária via `pg_cron` (03:20 UTC): retenção vencida, revogação, aluno expurgado, evento vencido (21/09/2026). Foto e evento passam pela lixeira de 30 dias; **biometria não** — ver a decisão do dia. `purge_expired_student_trash()` foi reescrita: ela apagava o aluno sem tocar na biometria, o que deixaria rosto confirmado sem dono, recorte órfão no bucket e trilha sem `student_ref`
- [x] Fila `storage_purge_queue` + varredura no `ingest-worker` (21/09/2026): apagar a linha no banco não apaga o objeto no bucket. Agrupada por bucket, com lease, 5 tentativas e log sem caminho de arquivo (4 testes unitários)
- [x] Prazos: foto do evento 2 anos, referência até o fim do ano letivo, trilha 5 anos (provisório) — implementados como gatilho do expurgo (21/09/2026)
- [x] Testes unit: máquina de estados de `photo_faces` e agrupamento por aluno/faixa de confiança no mock (10), ZIP e CRC-32 (9). Limiares, hash/dedup e EXIF já estavam cobertos desde o M2/M3 (21/09/2026)
- [x] Testes RLS e de conformidade: 16 casos em `tests/face-review.integration.test.ts` contra o banco real — escola A não lê a revisão de B, `authenticated` não lê `embedding` (M5), trilha append-only e invisível para a outra escola, `storage_purge_queue` invisível para o cliente, lote tudo-ou-nada, concorrência, `confirmed` sempre com revisor, recusa preservando `bbox` (21/09/2026)
- [ ] Aceite §12.2 com dado sintético/adulto: precisão `suggested` ≥ 0,99, cobertura ≥ 0,85, revisão ≤ 15%, falso positivo entre escolas = 0. **Não medido** — depende de um acervo de 2.000 fotos sintéticas que não existe nesta máquina
- [ ] Recalibrar limiares com dado real da escola no piloto **antes** de reduzir a revisão manual
- [ ] Sobras do M6: a lista de eventos mostra o selo "Em revisão" (`events.tsx:112`), mas não **quantos** rostos faltam revisar — a contagem só aparece na tela do evento; a tela do papel `dev` para `face_recognition_settings` (incluindo os dois cortes novos) continua na Fase 1 completa; o expurgo nunca rodou com dado de verdade, só no ensaio — o `pg_cron` roda todo dia e a última execução, em 26/09/2026 às 03:20 UTC, terminou `succeeded`
- [x] **Trilha em cascata derrubava o delete** (26/09/2026, migration `iaschool_fase3_audit_tolerates_cascade_delete`). Os triggers de auditoria disparam também na cascata, e `log_biometric_event` gravava uma linha apontando para a escola ou o aluno que estava sendo apagado — a FK recusava e o delete inteiro caía: apagar escola ou aluno com rosto de referência falhava sempre (o expurgo não era afetado, porque apaga a referência antes do aluno). Agora, com a escola sendo apagada a função não grava (a trilha dela sai junto pelo `on delete cascade`), e com o aluno sendo apagado grava sem a FK e com o identificador de reserva `aluno:xxxxxxxx`. Ensaiado com rollback nos dois caminhos; caso novo em `tests/authorizations.integration.test.ts` (vermelho antes, verde depois), e o `afterAll` do mesmo arquivo cobre o delete da escola
- [ ] **Apagar a escola apaga a trilha biométrica dela** (`biometric_events.school_id` é `on delete cascade`), o que contradiz o prazo de 5 anos da trilha. Hoje não há tela que apague escola, mas o fim de contrato de uma escola vai passar por aqui. Levar para a revisão jurídica junto com os prazos provisórios; a alternativa técnica é soft delete de escola ou FK `set null` com `school_ref` gravado, como `student_ref`
- [ ] Revisar o `grant` de `purge_expired_student_trash()` a `authenticated`: ela varre **todas** as escolas, não só a de quem chamou. Não é escalada — só apaga o que já venceu, e é assim desde a Fase 0 —, mas agora que o `pg_cron` roda o expurgo sozinho, o `execute` do cliente virou dispensável. O linter do Supabase também aponta as RPCs novas da revisão como "definer executável por authenticated": isso é intencional, elas checam `is_member_of` por dentro (mesmo padrão de `confirm_guardian_code` e `student_photos`). O `execute` de `anon` nas funções `security definer` é outra coisa e virou item próprio em "Publicação, CI e higiene" (26/09/2026, já feito). Conferido em 26/09/2026 para quando for revogar: o `pg_cron` já cobre a lixeira de alunos (passo 3 de `purge_expired_biometrics()`), mas o app ainda chama a RPC como expurgo oportunista em `src/lib/data/supabase/index.ts:949` — revogar sem apagar essa chamada só troca o expurgo por um erro engolido pelo `catch`

---

## Fase 4 — Autorização granular + portal do responsável · 2–3 semanas · risco médio

Parcial: autorização por escopo, consentimento por link (W2) e álbum (S07)
estão implementados, com publicação registrada em outubro. O portal completo
com conta de responsável continua futuro; a página pública de álbum não cria
um papel global `guardian`.

- [ ] Especificar o restante do portal e o atendimento a solicitações do responsável, além do aceite/álbum já existentes.
- [ ] Revogação com efeito retroativo sobre material já entregue. **O que já saiu no WhatsApp de outra família não volta** — o termo precisa dizer isso
- [ ] Eliminação a pedido do responsável (LGPD art. 18, VI): tira o aluno de cena (revoga, apaga biometria e `photo_faces` dele), **não apaga o arquivo**, que tem outras crianças autorizadas. Resposta em 15 dias (provisório)
- [ ] Quem pode apagar antes do prazo: `school_admin` derruba evento e foto; `teacher`/`school_staff`, só foto do evento que criou; `dev`/`super_admin`, expurgo manual com trilha obrigatória
- [ ] Papel `guardian` e portal do responsável — os ganchos nascem no M1: `public.guardians.user_id` é um gancho; adicionar papel global `guardian` seria mudança futura, ausente do CHECK atual de `public.profiles.role` (`artifacts/iaschool-app/supabase/fase1-min-schools-events.sql`)
- [x] (18/09/2026) Decisão histórica: desfocar terceiros. **Substituída em 13/10/2026** pela entrega de fotos nítidas; termo/homologação continuam pendentes, conforme seção atual.

---

## Fase 5 — Criação e envio em lote · **risco alto** (dependência da Meta)

### Trilha A — Ponte Z-API e WhatsApp oficial para OTP e entrega privada · W0–W5

Spec aprovada em 27/09/2026:
[`docs/spec-whatsapp-api-oficial-entrega-fotos.md`](docs/spec-whatsapp-api-oficial-entrega-fotos.md).

Decisões homologadas: Meta Cloud API direta como provedor definitivo; Z-API
como ponte temporária, não comercial e limitada a quatro destinatários;
link privado temporário; professor prepara e `school_admin` ou `school_staff`
aprova; fila em tabelas com claim atômico; derivado por destinatário guardado
por até 7 dias; falha fechada sem fallback automático.

Sequência técnica: **W0 → W1 → W2 → W3 → W4 → W5**. O ramo Z-API permite E2E
controlado antes do contrato. Depois do contrato, W0 e W4 reabrem para ativar
Meta e repetir a suíte de contrato e o E2E. Foto real de menor continua
bloqueada até os gates da spec §18; antes disso, usar material sintético/adulto.

#### Estado reconciliado W0–W4 — 25/10/2026

| Marco | Código e publicação registrada | O que permanece aberto |
| --- | --- | --- |
| W0 — Provedor/travas | `WhatsAppProvider`, Z-API, allowlist, teto e kill switch; fundação 02/10 e configuração/ensaio 03/10 | Rotação dos três segredos apontados no histórico; webhook operacional; adaptador/configuração Meta |
| W1 — OTP | Código aleatório com hash, limites e tentativa auditada, sem código na resposta; funções 02/10 | Ensaio completo de status por webhook e migração Meta |
| W2 — Aceite | Token opaco, página pública, aceite/recusa/revogação e evidência `guardian_link`; funções/migration 05/10, frontend 12/10 | Termo compatível com fotos nítidas, homologação e E2E pelo transporte real |
| W3 — Preparo | Lote por família, prévia/seleção, aprovação, render e expurgo; primeira versão 05/10, fotos nítidas 13/10 | Aceites de escala/expurgo e liberação para dados reais; desfoque obrigatório foi substituído |
| W4 — Despacho/álbum | `school-delivery`, `provider-webhook`, `guardian-album` e proxy API; publicação 12/10, capacidade/pausa 15/10 | E2E de envio/status; álbum reutilizável de 16/10 ainda local; Meta antes do comercial |

A implementação usa despacho explícito, sem repetição automática de resultado
incerto. Não existem funções `process-whatsapp-deliveries` ou
`guardian-delivery` no checkout. As checklists abaixo são o plano original,
conservado para rastrear requisitos; não indicam trabalho integralmente ausente.
Critérios de aceite sem evidência continuam pendentes em W5 e nos gates.

<details>
<summary>Plano original W0–W4 e registros intermediários (histórico; substituído pelo estado acima)</summary>

#### W0 — Provedores e homologação operacional

**Objetivo:** criar a fronteira descartável de provedor, operar a ponte Z-API
com limites duros e preparar a migração obrigatória para a Meta.

**Implementação local em 29/09/2026:** interface de provedor e adaptador Z-API
de texto, templates versionados, validação E.164, reserva atômica do teto e
allowlist no SQL de referência, mais receptor de status por rota secreta.

**Publicado em 02/10/2026:** migration `iaschool_fase4_whatsapp_foundation`
aplicada via MCP `supabase-iaschool` (`whatsapp_controlled_settings`,
`whatsapp_controlled_allowlist`, `whatsapp_messages`, `whatsapp_webhook_events`;
`guardian_verification_codes` com `code_hash`/`phone_hash`; RPCs
`reserve_whatsapp_send`, `complete_whatsapp_send`,
`record_whatsapp_provider_status`). Edge Functions `send-guardian-code` (v4) e
`provider-webhook` (v2) publicadas; sem `WHATSAPP_MODE`, ambas respondem `503`
(fail-closed). Faltam ainda: secrets e instância Z-API, webhook HTTPS,
integração Meta e homologação operacional (avaliação de impacto, termo,
retenções, runbook).

**Atualização em 03/10/2026:** secrets e instância Z-API configurados e OTP
real validado com adulto; o webhook de status **não dispara** do lado da Z-API
(registro em [`docs/diagnostico-webhook-zapi.md`](docs/diagnostico-webhook-zapi.md))
e os três segredos expostos na depuração precisam ser rotacionados antes de
qualquer envio real novo.

Tarefas:

- [x] Aprovar D1 a D7 da spec (27/09/2026)
- [x] Aprovar D8: Z-API temporária, até quatro allowlisted e Meta antes do comercial (29/09/2026)
- [ ] Criar `WhatsAppProvider` com adaptadores falso, Z-API e Meta
- [ ] Centralizar as mensagens lógicas versionadas de OTP, consentimento e álbum pronto
- [ ] Implementar `WHATSAPP_MODE=simulation|controlled_zapi|meta_test|pilot|production`, somente no servidor
- [ ] Implementar allowlist E.164 de 1 a 4 pessoas, teto de 40 mensagens/dia, uma escola habilitada e kill switch
- [ ] Configurar instância Z-API, QR code, token da instância e `Client-Token`, sem valores no Git ou logs
- [ ] Configurar webhook HTTPS Z-API com segredo de rota, `instanceId` esperado e correlação por `messageId`/telefone
- [ ] Atualizar avaliação de impacto e mapa de operadores para incluir Z-API e WhatsApp
- [ ] Escrever e homologar o termo versionado de `delivery_whatsapp`
- [ ] Homologar a retenção proposta da spec §11.3 e documentar a base de cada prazo
- [ ] Registrar custo, suporte, desconexão, bloqueio e encerramento da Z-API no runbook

Tarefas obrigatórias após o contrato e antes do uso comercial:

- [ ] Confirmar no ambiente remoto Business Portfolio, WABA, Meta App e número dedicado do IAschool
- [ ] Concluir verificação da empresa, método de pagamento e modo Live do Meta App
- [ ] Criar usuário de sistema com os menores privilégios necessários e política de rotação do token
- [ ] Assinar a WABA no endpoint de webhook e registrar verify token e App Secret como secrets
- [ ] Submeter e aprovar `guardian_verification_code` em `pt_BR`, categoria Authentication
- [ ] Submeter e aprovar `guardian_consent_request`; registrar a categoria aceita pela Meta
- [ ] Submeter e aprovar `guardian_event_photos_ready`; registrar a categoria aceita pela Meta
- [ ] Configurar secrets Meta no projeto Supabase, sem valores no Git ou logs
- [ ] Implementar `MetaCloudProvider` sem alterar domínio, fila, auditoria ou UI
- [ ] Desabilitar `controlled_zapi` e repetir a suíte de contrato e o E2E em `meta_test`
- [ ] Registrar preços, limites, qualidade dos templates e procedimento de suporte no runbook

Testes e evidências:

- [ ] Suite de contrato igual para os adaptadores falso, Z-API e Meta
- [ ] Z-API: rejeitar quinto número, não allowlisted, teto diário e modo pausado antes da rede
- [ ] Z-API: simular 2xx, 4xx, 429, 5xx, timeout e payload inesperado
- [ ] Z-API: rejeitar webhook com segredo, `instanceId`, `messageId` ou telefone divergente
- [ ] Enviar somente texto/link para até quatro pessoas autorizadas e confirmar `SENT`, `RECEIVED` e `READ`
- [ ] Confirmar que nenhum binário de foto é transmitido à Z-API
- [ ] Meta: enviar template de teste somente para adultos internos autorizados
- [ ] Meta: confirmar por webhook `sent`, `delivered` e, quando disponível, `read`
- [ ] Confirmar que template rejeitado ou pausado bloqueia o fluxo
- [ ] Confirmar que nenhum secret aparece no bundle Vite, resposta HTTP, console ou log
- [ ] Fazer leitura remota dos ativos e registrar somente ids não secretos e estados necessários

Critérios de aceite:

- [ ] `controlled_zapi` funciona somente para 1–4 allowlisted, uma escola e até 40 mensagens/dia
- [ ] Resposta 2xx é `accepted`; entrega e leitura vêm do webhook correlacionado
- [ ] Z-API recebe somente texto e link privado, sem foto anexada
- [ ] Termo e retenções homologados
- [ ] Teste inicial usa material sintético/adulto até os gates gerais para menores
- [ ] Migração para Meta não exige mudar regras de produto, banco ou interface
- [ ] WABA, empresa, número, pagamento, token e permissões comprovados antes do comercial
- [ ] Três templates Meta aprovados e ativos antes do comercial

#### W1 — OTP real e trilha de mensagens

**Objetivo:** substituir a simulação por verificação real do número, sem expor o
código ao cliente.

**Implementação local em 29/09/2026:** Edge Function preparada para o provedor;
código legado é descartado pela migration de referência e substituído por hash
bcrypt do OTP e do número, com expiração e limites; no modo mock a verificação
falha fechada.

**Publicado em 02/10/2026:** migration aplicada e lida de volta (coluna `code`
removida; `confirm_guardian_code` agora retorna `boolean`; `anon` sem `execute`
nas funções novas) e `send-guardian-code` v4 publicada. Falta validar envio
adulto real, que depende da instância Z-API e dos secrets.

Tarefas:

- [ ] Criar migration do OTP e de `whatsapp_messages`, mantendo o SQL de referência no mesmo commit
- [ ] Substituir `guardian_verification_codes.code` por `code_hash` e migrar sem preservar códigos pendentes em texto
- [ ] Adicionar hash do número verificado e invalidá-lo ao mudar `guardians.whatsapp`
- [ ] Implementar limites de 60 s entre envios, 5 por hora e 10 por dia por número
- [ ] Limitar a confirmação a cinco tentativas e consumir o código no sucesso
- [ ] Implementar adaptadores falso, Z-API e Meta sob `WhatsAppProvider`
- [ ] Alterar `send-guardian-code` para enviar a mensagem lógica de OTP e guardar provedor + ID externo
- [ ] Remover `demoCode` e `simulated` da resposta, UI e tipos
- [ ] Implementar `provider-webhook`: validação específica, correlação, deduplicação e estados do OTP
- [ ] Atualizar a tela para diferenciar solicitado, aceito pelo provedor, entregue, confirmado, expirado e falho
- [ ] Revogar acesso do cliente a código, mensagem completa e tabelas operacionais
- [ ] Aplicar a migration somente pelo MCP `supabase-iaschool`, após revisão e autorização do marco
- [ ] Publicar `send-guardian-code` e `whatsapp-webhook` somente depois dos testes locais e de integração

Testes:

- [ ] Unitários: E.164, geração/hash, expiração, limites, cinco tentativas e sanitização de erros
- [ ] Integração: outra escola, usuário não aprovado, responsável ausente, número alterado, corrida e código reutilizado
- [ ] RLS/grants: `anon` e `authenticated` não leem código nem `whatsapp_messages`
- [ ] Função: contratos falso/Z-API/Meta para 2xx, 4xx, 429, 5xx, timeout e resposta malformada
- [ ] Webhook Meta: verify token, assinatura, `phone_number_id` e repetição
- [ ] Webhook Z-API: segredo, instância, mensagem, telefone, repetição e status desconhecido
- [ ] E2E com adulto: código chega, não aparece no browser/log/banco em texto e confirma o número correto

Critérios de aceite:

- [ ] Código nunca aparece no cliente, log ou banco em texto
- [ ] Expira em 10 minutos, respeita limites e aceita no máximo cinco tentativas
- [ ] Trocar o número invalida verificação, tokens e envios pendentes
- [ ] UI não apresenta HTTP 2xx de nenhum provedor como entrega
- [ ] Ao menos um OTP real tem `delivered` comprovado por webhook em ambiente de teste
- [ ] Advisors do Supabase sem achado novo crítico do marco

#### W2 — Consentimento direto do responsável

**Objetivo:** obter autorização granular e versionada pelo próprio responsável,
separada da verificação do número e da declaração da escola.

**Aplicado e publicado em 05/10/2026:** migration
`iaschool_fase5_guardian_consent` aplicada via MCP `supabase-iaschool` (tabela
`guardian_action_tokens`, `create_guardian_consent_token`,
`get_guardian_consent_status`, `consume_guardian_consent_token`, `created_by`
nulo em `authorizations` e troca de número revogando pedidos) e Edge Functions
`request-guardian-consent` (v1, JWT ligado) e `guardian-consent` (v1, JWT
desligado) publicadas; secret `APP_PUBLIC_URL` definido e
`tests/guardian-consent.integration.test.ts` verde (10/10) contra o projeto
real. No app: página pública `/consentimento/:token` (primeira rota sem sessão),
estados e pedido no cartão de autorizações da ficha e termo exibido em
`_shared/whatsapp/consent-terms.ts` (rascunho jurídico em
[`docs/termos/delivery-whatsapp-v1.md`](docs/termos/delivery-whatsapp-v1.md)) —
**o deploy do frontend ainda não levou essa tela**; até lá o link do convite
não abre em produção.

Tarefas:

- [ ] Criar migration de `guardian_action_tokens` e evidência de aceite `guardian_link`
- [ ] Implementar token opaco de 256 bits, hash no banco, uso único e expiração em 24 h
- [ ] Implementar `request-guardian-consent` com checagem de membro, canal verificado e antiflood
- [ ] Implementar `guardian-consent` para trocar token, exibir termo e registrar aceite ou recusa
- [ ] Criar página pública de consentimento com `noindex`, `no-referrer`, CSP e linguagem simples
- [ ] Exigir ação afirmativa; toggles começam desligados e silêncio não autoriza
- [ ] Gravar `guardian_id`, `termsVersion`, data, canal e sessão na evidência
- [ ] Impedir `school_declaration` e consentimento legado de liberar entrega real
- [ ] Substituir o toggle direto da escola por estados e ações de solicitação
- [ ] Implementar recusa, revogação e nova concessão como registros históricos separados
- [ ] Invalidar tokens de consentimento ao trocar número ou responsável principal
- [ ] Publicar `request-guardian-consent` e `guardian-consent` após aceite técnico

Testes:

- [ ] Unitários: token válido, expirado, usado, revogado, hash e resposta sem enumeração
- [ ] Integração: escola A não solicita para responsável da B; cliente não cria aceite direto
- [ ] Integração: declaração da escola não satisfaz o preflight; aceite versionado satisfaz
- [ ] Integração: recusa e revogação não podem ser revertidas por update do cliente
- [ ] Concorrência: aceite e revogação simultâneos terminam no estado mais protetivo
- [ ] E2E com adulto: mensagem, link, termo, aceite, leitura do estado pela escola e revogação

Critérios de aceite:

- [ ] Responsável aceita diretamente um termo versionado para `delivery_whatsapp`
- [ ] Verificação do canal e consentimento aparecem como fatos separados
- [ ] Escola não aceita em nome do responsável
- [ ] Recusa ou revogação bloqueia o preflight imediatamente
- [ ] Texto informa finalidade, provedores envolvidos no modo ativo, retenção e limite da revogação após download

#### W3 — Lote, derivados protegidos e prévia

**Objetivo:** congelar uma entrega elegível, gerar versões protegidas e exigir
revisão humana antes de enfileirar mensagens.

**Aplicado e publicado em 05/10/2026:** migration
[`fase5-delivery-batches.sql`](artifacts/iaschool-app/supabase/fase5-delivery-batches.sql)
aplicada via MCP (`delivery_batches`, `delivery_recipients`,
`delivery_recipient_students`, `delivery_items`, `delivery_render_jobs`,
`delivery_access_sessions`, `delivery_events`; bucket `delivery-assets` sem
policy; RPCs `delivery_preflight`, `create_delivery_batch`,
`approve_delivery_batch`, `cancel_delivery_batch`,
`retry_failed_delivery_render_jobs`, `claim_delivery_render_jobs`,
`complete_delivery_render_job`, `delivery_batches_for_event`,
`delivery_batch_detail`, `enqueue_expired_delivery_assets`), mais a correção
`iaschool_fase5_delivery_render_lock` (lock do lote serializa conclusões
concorrentes de render). No `ingest-worker`: `delivery-render.ts` (desfoque nos
pixels, sem EXIF, hash estável), fila, handler e laço próprios — **implantado
na Fly**. Edge Function `delivery-preview` (v1) publicada para a prévia
assinada. Evidências: ensaio transacional verde no projeto real
([`rehearsal/fase5-delivery-checks.sql`](artifacts/iaschool-app/supabase/rehearsal/fase5-delivery-checks.sql),
com rollback) e `tests/delivery-batches.integration.test.ts` **9/9, duas
rodadas**, exercitando o worker real, a prévia e os grants. No app:
`/eventos/:id/entregas`, data layer e Realtime — entram com o deploy do
frontend (merge).

Tarefas de banco e segurança:

- [ ] Criar migrations de `delivery_batches`, `delivery_recipients`, `delivery_recipient_students` e `delivery_items`
- [ ] Criar `delivery_render_jobs`, `delivery_access_sessions`, `delivery_events` e deduplicação de webhook
- [ ] Criar bucket privado `delivery-assets`, sem policy para `anon` ou `authenticated`
- [ ] Criar RPC transacional de preflight e congelamento do lote por escola e evento
- [ ] Criar RPC de aprovação que exige `school_admin` ou `school_staff`
- [ ] Permitir ao `teacher` preparar, mas nunca aprovar ou enviar
- [ ] Impedir `dev` e `super_admin` de enviar sem vínculo escolar permitido
- [ ] Expor somente projeções seguras por RPC, sem telefone completo, token ou caminho de objeto
- [ ] Publicar progresso por Realtime sem expor dados do destinatário

Tarefas de imagem e worker:

- [ ] Estender o `ingest-worker` para reivindicar `delivery_render_jobs`
- [ ] Gerar derivado por destinatário a partir do original, removendo EXIF
- [ ] Manter nítido somente aluno daquele responsável e `adult_or_staff` confirmado
- [ ] Desfocar outros alunos, `suggested`, `unassigned` e `not_a_student`
- [ ] Guardar derivado e miniatura por no máximo 7 dias
- [ ] Integrar expiração e revogação a `storage_purge_queue`
- [ ] Garantir que reprocessamento sobrescreve o caminho determinístico e não deixa órfão

Tarefas de interface:

- [ ] Criar `/eventos/:id/entregas` com preflight por turma e motivo de bloqueio
- [ ] Agrupar irmãos em uma entrega por responsável e evento
- [ ] Criar rascunho, progresso de render, grade da prévia e aprovação
- [ ] Exigir revisão da versão final; o blur precisa existir nos pixels, não em CSS
- [ ] Permitir cancelamento somente antes da transmissão ao provedor

Testes:

- [ ] Unitários: elegibilidade, agrupamento de irmãos, estados, idempotência e regra de blur
- [ ] Worker: alvo nítido; terceiros/unknown desfocados; adulto nítido; sem EXIF; hash estável
- [ ] Worker: falha, lease vencido, cinco tentativas, reprocessamento e purge
- [ ] Integração: isolamento entre escolas, papéis, snapshot de autorização e lote duplicado
- [ ] Concorrência: aprovação versus revogação e duas aprovações simultâneas
- [ ] Storage: `anon`/`authenticated` sem acesso; service role gera e purge remove
- [ ] UI: preflight, estados vazios/erro, prévia e bloqueios com dados sintéticos

Critérios de aceite:

- [ ] Só `photo_faces.state = 'confirmed'` do aluno entra como foto dele
- [ ] Uma mensagem futura corresponde a um responsável e evento, mesmo com irmãos
- [ ] Todas as outras crianças e rostos incertos aparecem desfocados na prévia
- [ ] Pessoa autorizada revisa a versão final antes de aprovar
- [ ] Revogação cancela itens ainda não enviados e enfileira expurgo
- [ ] Derivados expiram e são removidos com leitura de banco e Storage

#### W4 — Envio, webhook, acesso privado e download

**Objetivo:** enviar o link pelo provedor ativo, comprovar o estado real e
entregar os arquivos por sessão temporária e revogável.

Tarefas:

- [ ] Implementar claim atômico de destinatários com lease e lote pequeno
- [ ] Implementar `process-whatsapp-deliveries` contra `WhatsAppProvider`
- [ ] Renderizar a mensagem lógica como texto Z-API ou template Meta
- [ ] Criar uma linha em `whatsapp_messages` por tentativa, com provedor e ID externo
- [ ] Implementar retry com jitter para 429/5xx e falha permanente para erros não recuperáveis
- [ ] Marcar timeout pós-transmissão como `unknown` e aguardar reconciliação antes de retry
- [ ] Completar `provider-webhook` para normalizar `sent`, `delivered`, `read` e `failed`
- [ ] Aplicar eventos fora de ordem pelo timestamp sem regredir o estado conhecido
- [ ] Implementar troca do link de uso único por cookie `HttpOnly`, `Secure`, `SameSite=Lax`
- [ ] Implementar `guardian-delivery` com revalidação de autorização em cada acesso
- [ ] Assinar URLs de Storage por no máximo 5 minutos e responder com cache privado/no-store
- [ ] Implementar download individual e ZIP sob demanda, sem persistir o ZIP
- [ ] Gravar eventos de acesso e download sem URL, token, nome ou telefone
- [ ] Atualizar a tela do lote por Realtime com textos distintos para cada estado
- [ ] Publicar `process-whatsapp-deliveries` e `guardian-delivery` após aceite local

Testes:

- [ ] Unitários: classificação de erro, backoff, máquina de estados e sanitização
- [ ] Contrato comum: adaptadores falso, Z-API e Meta convergem nos mesmos estados/erros
- [ ] Z-API: 2xx, 4xx, 429, 5xx, timeout, resposta inválida e bloqueios locais
- [ ] Webhook: duplicado, fora de ordem, falha terminal, assinatura Meta inválida e correlação Z-API inválida
- [ ] Acesso: token válido, expirado, usado, revogado e tentativa de enumeração
- [ ] Sessão: cookie seguro, expiração, revogação e URL assinada curta
- [ ] Integração: retry não duplica mensagem; cancelamento não afeta tentativa já aceita
- [ ] E2E com adultos: dois responsáveis, irmãos, foto de grupo, entrega, leitura e download
- [ ] Repetir o E2E em `meta_test` após o contrato, antes de desligar a ponte

Critérios de aceite:

- [ ] Uma mensagem de entrega por responsável e evento
- [ ] Repetir aprovação, função ou webhook não duplica envio ou auditoria
- [ ] UI diferencia `accepted`, `sent`, `delivered`, `read`, `failed` e `unknown`
- [ ] Timeout ambíguo não dispara retry imediato
- [ ] Link é opaco, de uso único; sessão dura 24 h e URLs de arquivo 5 min
- [ ] Revogação bloqueia novo acesso e não promete recolher arquivo já baixado


</details>

#### W5 — Observabilidade, segurança e piloto controlado

**Objetivo:** provar operação, recuperação e segurança antes de qualquer foto
real de menor.

Tarefas:

- [ ] Implementar métricas de OTP, consentimento, fila, render, webhook, entrega, acesso e purge
- [ ] Configurar alertas de fila > 10 min, falha > 5%, webhook parado, template pausado, token inválido e purge esgotado
- [ ] Escrever runbooks previstos na spec §13.3 e ensaiar cada caminho crítico
- [ ] Executar carga com 500 destinatários usando provedor falso e imagens sintéticas/adultas
- [ ] Executar canário Z-API com 3–4 pessoas autorizadas, allowlist explícita e material sintético/adulto
- [ ] Rodar typecheck, testes dos pacotes, build e verificações de compatibilidade relevantes
- [ ] Rodar testes de integração contra o projeto real com dados sintéticos/adultos
- [ ] Rodar advisors do Supabase e revisar funções `security definer`, grants, RLS e buckets
- [ ] Verificar ausência de secrets e PII em bundle, logs e respostas
- [ ] Provar expiração e expurgo por leitura do banco e Storage
- [ ] Verificar dashboards, alertas, cancelamento, pausa do consumidor e rollback
- [ ] Fechar todos os gates da spec §18 e de `docs/pendencias-producao.md`
- [ ] Após o contrato: desligar Z-API, ativar `meta_test` e repetir contrato + E2E com adultos
- [ ] Obter autorização explícita separada para iniciar piloto com dado real
- [ ] Habilitar `pilot` para uma escola por feature flag e observar o primeiro lote

Testes e aceite final:

- [ ] Suite unitária e de integração verde nos pacotes alterados
- [ ] E2E adulto comprova OTP → consentimento → preparo → envio → webhook → acesso → download → revogação → expurgo
- [ ] Nenhum falso acesso entre escolas, responsáveis ou lotes
- [ ] Fila recupera lease expirado e indisponibilidade temporária sem duplicar mensagem
- [ ] Alertas disparam e runbooks recuperam os cenários ensaiados
- [ ] Canário adulto concluído sem vazamento de código, token, telefone, nome ou arquivo
- [ ] Ponte Z-API não aceita quinta pessoa, outra escola, anexo de foto ou mais de 40 mensagens/dia
- [ ] Meta substitui a Z-API sem alterar domínio, banco, links ou interface
- [ ] Produção continua bloqueada se qualquer gate estiver pendente

#### Definição de pronto da Trilha A

- [ ] Código, SQL de referência, testes e documentação no mesmo conjunto de mudanças
- [ ] Migrations aplicadas pelo MCP `supabase-iaschool` e confirmadas por readback
- [ ] Edge Functions publicadas e versões confirmadas
- [ ] `ingest-worker` publicado somente se o render/purge tiver mudado
- [ ] CI verde separado de evidência E2E e produção
- [ ] E2E real limitado a adultos antes do piloto
- [ ] Uso comercial bloqueado enquanto `WHATSAPP_PROVIDER=zapi`
- [ ] Migração para Meta comprovada pela mesma suíte de contrato e por novo E2E
- [ ] Relatório final lista arquivos, migrations, funções, deploys, testes e limites observados
- [ ] Primeiro lote do piloto acompanhado até `delivered`/falha e expurgo, sem inferir sucesso de HTTP 2xx

### Trilha B — Templates de evento e geração de artes em lote

Continua fora da spec de WhatsApp. Não começa por analogia com a Trilha A.

- [x] (12/10/2026) Spec própria da geração por alunos/turmas: `docs/specs/ajustes-2026-10-11/08-wizard-geracao-lote.md`. Templates de evento não são requisito desta decisão.
- [x] (12/10/2026) Homologados wizard, fila persistente no ingest existente, cota atômica, uma chamada por tentativa e retry manual. Fonte por ID revalidada, foto individual revisada; moderação/revisão adicional de saída não incluída no escopo.
- [x] (12/10/2026) Implementado, verificado e publicado após homologação; detalhes e limites na seção Wizard acima.

---

## Decisões em aberto

- **Animação distribuindo as fotos nas pastas** no momento da confirmação em lote. Toca a tela do M6. Se entrar, mostra as fotos em estado "sugerido", nunca como atribuição final.

## Decisões tomadas

**29/09/2026** — Ponte temporária WhatsApp: Z-API aprovada para validar o fluxo
antes do primeiro contrato, com até quatro destinatários em allowlist, uma
escola, teto de 40 mensagens/dia e kill switch. A implementação usa um contrato
único de provedor; envia somente texto e link privado, sem anexar fotos. Não há
fallback automático. Ao fechar o contrato, a Z-API é desligada e o fluxo passa
por contrato + E2E na Meta antes do uso comercial. Spec D8 e §§9.5, 18.1 e 19.

**27/09/2026** — WhatsApp e entrega: Meta Cloud API direta para OTP,
consentimento e aviso de álbum; link privado temporário em vez de anexar fotos;
uma WABA e um número do IAschool no MVP; `teacher` prepara e `school_admin` ou
`school_staff` aprova; fila em tabelas com claim atômico e Edge Function;
derivado desfocado por destinatário, gerado do original e guardado por até 7
dias; indisponibilidade da Meta falha fechado e permanece na fila, sem Twilio,
e-mail ou API não oficial automáticos. Spec:
[`docs/spec-whatsapp-api-oficial-entrega-fotos.md`](docs/spec-whatsapp-api-oficial-entrega-fotos.md).

**26/09/2026** — Upload: **aceitar os formatos que o navegador lê, convertendo
no cliente.** A regra do M2 ("outros formatos ficam de fora de propósito, o
pipeline é para foto de câmera") caiu: o arquivo vira JPEG antes de subir de
qualquer jeito, então WebP, AVIF, GIF e BMP não custam nada ao worker. HEIC é
detectado também pelo conteúdo, porque foto repassada por app de nuvem chega
com nome de `.jpg`. Ficam de fora TIFF e RAW, que o Chrome não decodifica;
aceitar exigiria um decodificador em wasm só para eles.

**21/09/2026** — M6: **biometria não passa pela lixeira de 30 dias.** A
decisão de 18/09 dizia "sempre pela lixeira"; ela vale para foto e evento, que
a escola pode querer de volta. Vetor e recorte de rosto são outra coisa:
manter biometria por 30 dias depois de o responsável revogar é exatamente o
que a revogação proíbe. Eles somem na hora; a foto continua esperando os 30
dias. Decidido junto: (a) a trilha **não** tem policy de insert para o
cliente — ela nasce de trigger (consentimento, referência) e de RPC `security
definer` (revisão, expurgo), porque trilha que o cliente escreve é trilha que
ele forja, e isso é mais restrito do que a spec §9.4 pedia; (b) apagar linha
no banco não apaga objeto no bucket, então o expurgo enfileira em
`storage_purge_queue` e o `ingest-worker` remove de fato — sem isso, "expurgo"
seria só esconder o arquivo; (c) aluno expurgado não perde a linha do rosto:
ela fica sem vetor, sem recorte e sem vínculo, em `unassigned`, que é o estado
que a entrega borra — apagar a linha inteira tiraria o `bbox` e deixaria a
criança **nítida** numa foto que ela não pode mais autorizar; (d) a fila
individual não tem 3 candidatos para rosto `unassigned`, porque esse rosto não
guardou vetor (D5) — inventar candidato exigiria guardar biometria de quem não
autorizou; (e) `confirm_faces_bulk` exige `auth.uid()`, então o `service_role`
não confirma rosto nenhum, nem por engano de script.

**21/09/2026** — M5: **um processo por máquina, um job de cada vez**, sem
concorrência interna. Não é simplificação: o spike mediu 1, 4 e 8 processos
com a mesma vazão agregada, porque o `onnxruntime` já satura os núcleos numa
sessão. Concorrência aqui só criaria disputa de CPU e lease vencido; escala-se
com `fly scale count`. Decidido junto: um motor só para os dois `det_size`
(`prepare()` troca campos do detector sem recarregar sessão); a fila de
referência tem prioridade sobre a de reconhecimento; retrato com zero ou mais
de um rosto é **falha permanente**, não retentativa, e o mesmo vale para
arquivo ilegível — cinco leases de 5 minutos por foto que nunca vai processar
travariam o lote; e o recorte da revisão vai para
`{school_id}/{event_id}/{photo_id}-{i}.jpg`, não `{face_id}.jpg` como a spec
§6 dizia, porque o caminho determinístico faz o reprocessamento sobrescrever
em vez de deixar órfão no bucket.

**21/09/2026** — M4: o embedding de referência **não** é reimplementado no M4.
O vetor sai de InsightFace em Python, que é o `face-worker` do M5; duplicá-lo
agora custaria o marco inteiro e seria jogado fora. O M4 entrega o caminho —
fila `student_reference_jobs`, `claim`/`complete` para `service_role`, retry e
remoção para a tela — e o M5 pluga o motor. Descartadas: gravar embedding
sintético para a tela parecer pronta (o M5 buscaria contra vetor falso) e
deixar a aba de referência só de leitura (não faria nada, porque
`student_reference_faces.embedding` é `not null`). Decidido junto: o toggle da
ficha do aluno grava `evidence.source = 'school_declaration'` com
`terms_version` nulo, e a tela diz que isso é declaração da escola, não o
aceite do responsável — colher o aceite de verdade continua bloqueado pelo
texto jurídico.

**21/09/2026** — M3: deploy na Fly só preparado (Dockerfile, `fly.toml`,
roteiro), sem `fly deploy` neste marco; `taken_at` extraído no **cliente** do
EXIF do arquivo original (o JPEG sobe sem EXIF: nada de GPS nem modelo de
câmera no Storage), com `OffsetTimeOriginal` quando existe e o fuso do
navegador quando não — o worker lê EXIF só como reserva; `keep_originals`
implementado no cliente (original vai para `event-originals`); alerta de lote
parado = view `stalled_batch_jobs` + `/health` 503 no worker, sem `pg_cron`;
`batch_jobs.total` contado no **servidor** em `finish_batch_upload`;
`photos.status` não passa por `processing` (só `pending` → `processed`/`failed`).

**31/08/2026** — D1 InsightFace self-hosted, D2 fila em tabela, D3 2560px q85,
D4 miniaturas pelo worker, D5 embedding só com consentimento, D6 revisão humana
obrigatória, D7 isolamento por escola na busca vetorial, escopo do M1 = Fase 1
mínima, métricas removidas, WhatsApp = Cloud API oficial.

**16/09/2026** — modelo do M1 (propostas de 15/09 confirmadas). A spec §4 foi
reescrita no mesmo commit:

| # | Decisão | Resposta | Onde |
| --- | --- | --- | --- |
| 2 | Destino do perfil `student` | aposentado — menor de 16 não tem conta própria; aluno é só registro em `students` | spec §4.7, item 7 |
| 3 | Consolidar `clubs` em `schools` | sim, já na migration do M1; `clubs` só é removida depois de um ciclo estável | spec §4.1 |
| 5 | O que o papel `dev` faz a mais | tudo do `super_admin` + `face_recognition_settings`, `prompt_settings`, expurgo manual e logs técnicos | spec §4.1 |
| 6 | Série: coluna ou tabela `grades` | coluna `grade` em `classes`, lista fixa no app | spec §4.2 |
| 7 | Responsável: tabela ou jsonb | tabela `guardians`; verificação de WhatsApp por número, não por aluno | spec §4.3 e §4.7 item 8 |
| 8 | Foto de referência: 1 ou 2 | 1 aceita no cadastro, com aviso de cobertura baixa até haver 2 | spec §7.4 |

Duas consequências decididas junto, que não estavam em nenhuma das propostas:
`guardians.user_id` nasce nulo no M1, para que o papel `guardian` da Fase 4 seja
só mais um valor no `check` de `profiles.role`; e `authorizations` ganha
`guardian_id`, porque o canal verificado passou a ter dono.

**18/09/2026** — manter a D6 e atacar só o custo operacional da revisão, com
confirmação em lote por aluno (spec §7.5). A D6 foi reexaminada: a trava é
decisão de produto, não exigência legal — a LGPD art. 20 dá direito de
**solicitar** revisão e teve vetado o parágrafo que exigiria revisor humano, e
nem a Lei 15.211/2025 nem o Decreto 12.880/2026 tratam de revisão de
classificação. O que sustenta a D6 é o buraco de medição: acurácia em criança de
4 a 10 anos nunca foi medida. Não é bypass — `reviewed_by` e `reviewed_at`
continuam por linha; um ato humano passa a cobrir N linhas olhadas numa grade.

**18/09/2026** — decisão #1: foto em que aparece criança sem autorização, na
hora da entrega, vai **com o rosto dela desfocado** (spec §9.3.1). Descartadas:
bloquear a foto inteira (derrubaria o acervo, porque quase toda foto de evento
tem mais de uma criança) e entregar só foto individual (sobraria quase nada de
uma festa junina). A implementação é Fase 5, mas o M5 e o M6 passam a preservar
`bbox` e `det_score` de todo rosto detectado — sem isso não há o que desfocar.

**18/09/2026** — regra de nitidez e prazos de guarda:

| Decisão | Resposta |
| --- | --- |
| Aluno autorizado em foto entregue a outra família | nítido; o termo precisa declarar |
| Adulto (professora, pai, fotógrafo) | nítido; estado `adult_or_staff`, marcado por pessoa na revisão — o sistema não infere idade |
| Rosto não triado (`unassigned`) | borrado; o default protege |
| Foto do evento | 2 anos |
| Rosto de referência | fim do ano letivo, sem renovação automática |
| Expiração da referência | mesma regra da revogação: confirmadas mantêm o `student_id` |
| Forma de apagar | sempre pela lixeira de 30 dias |
| Trilha | 5 anos — **provisório**, revisão jurídica pendente |
| Eliminação a pedido do responsável | tira o aluno de cena, não apaga o arquivo; 15 dias — **provisório** |

Também corrigido nesta data: a justificativa da D6 na spec §3 e §9.1 dizia que
ela sustenta o direito de revisão da LGPD art. 20. Não sustenta — o art. 20 dá
direito de **solicitar** revisão e o parágrafo do revisor humano foi vetado. A
D6 fica pelo buraco de medição em criança, não por obrigação legal.
