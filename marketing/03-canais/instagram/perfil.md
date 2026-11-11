# Perfil do Instagram

**Status:** Conta criada em 31/10/2026, com avatar, bio e conta comercial.
Já está no portfólio BM - Anderson Domingos (ID 17841444016161313), com a
CA - Anderson Domingos conectada e Anderson com acesso total.
Falta conectar à página AIEscola e pôr o link.
Link: https://www.instagram.com/ai.escola/

## Dados do perfil

| Campo | Valor |
| --- | --- |
| Usuário | `@ai.escola`. `@aiescola` é de outro perfil ("AIescola - inteligência artificial") |
| Nome (aparece na busca) | AI Escola |
| Tipo de conta | Comercial, categoria Empresa de software (visível no perfil) |
| Contato público | Nenhum. Pulado na conversão para conta comercial |
| Avatar | [avatar.png](avatar.png) (1080x1080, gerado de [avatar.html](avatar.html)) |
| Link | Pendente. O Instagram só deixa editar link pelo app do celular. Combinado: https://www.aiescola.com.br (sem DNS em 31/10/2026) |
| Portfólio empresarial | BM - Anderson Domingos (adicionado em 31/10/2026) |
| Conta de anúncios | CA - Anderson Domingos, conectada em 31/10/2026 |
| Página do Facebook | Pendente: AIEscola. Estar no mesmo portfólio não conecta a página ao perfil |

## Bio (148 de 150 caracteres)

```
Fotos dos eventos da escola, separadas por aluno.
A IA sugere, a escola confere.
Cada família recebe as fotos do seu filho.
👇 Peça uma demonstração
```

Frases tiradas das mensagens-chave de [posicionamento](../../01-estrategia/posicionamento.md).
Sem "só as fotos do seu filho": foto de grupo mostra colegas.

## Vincular à página

O login do Instagram abre em pop-up, então quem faz é uma pessoa com acesso à conta. Pode ser por um destes caminhos:

- **Meta Business Suite:** página inicial da AIEscola → "Conectar o Instagram" → Entrar no Instagram → entrar como `ai.escola`.
- **App do Instagram, logado em `ai.escola`:** Editar perfil → Página → Conectar → escolher AIEscola.

Para conferir: Configurações do portfólio → Páginas → AIEscola → Ativos conectados.
Em 31/10/2026 houve uma tentativa pelo navegador, com login no pop-up, que não
conectou: a página seguia sem ativos e o Business Suite ainda mostrava
"Conectar ao Instagram 0/1". Depois do login, o fluxo ainda pede uma
confirmação que precisa ir até o fim.

## Para regerar o avatar

```bash
node scripts/social/render.mjs marketing/03-canais/instagram/avatar.html
```
