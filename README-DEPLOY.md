# Kit de cadastro TikTok — deploy gratuito (Vercel)

Páginas públicas exigidas pelo TikTok for Developers, prontas para hospedar
de graça com HTTPS. **Nenhuma URL é definitiva até o deploy ser feito na conta
do dono** — o painel não inventa domínio.

## O que tem aqui

| Rota pública | Arquivo | Para quê |
|---|---|---|
| `/` | `index.html` | Página inicial simples do app |
| `/termos` | `termos.html` | Termos de Serviço (pt-BR) |
| `/privacidade` | `privacidade.html` | Política de Privacidade (coleta, uso, armazenamento, exclusão, LGPD) |
| `/oauth/tiktok/callback` | `api/oauth/tiktok/callback.js` | Retorno do OAuth: recebe `code`+`state`, mostra a URL para colar no painel |

Segurança do callback: ele **não** guarda Client Secret nem tokens e **não**
troca o código. A troca e a validação do `state` anti-CSRF (hash, uso único,
15 min) acontecem no backend persistente do painel, com as credenciais no
cofre criptografado. A função da Vercel é stateless de propósito.

## Deploy gratuito na Vercel (passo a passo do dono)

Pré-requisito: conta gratuita na Vercel (vercel.com) — criar conta exige o
e-mail/GitHub do dono; ninguém pode criar por ele. Nenhum plano pago.

Opção A — pelo site (sem instalar nada):
1. Entre em vercel.com e crie a conta gratuita (Hobby).
2. Baixe esta pasta `tiktok-public` (o Muse pode entregar o .zip).
3. Na Vercel: **Add New → Project**. Se pedir repositório, crie um repositório
   gratuito no GitHub com estes arquivos e importe; ou use a opção de upload
   quando disponível.
4. Framework Preset: **Other**. Root Directory: a pasta `tiktok-public`.
   Build Command e Output Directory: deixar vazios.
5. **Deploy**. A Vercel gera um endereço HTTPS gratuito, ex.:
   `https://caca-viral-marechal.vercel.app` (o nome real é o que a Vercel der).
6. Abra as 3 URLs no navegador sem login para conferir (ver abaixo).
7. Cole a base (ex.: `https://caca-viral-marechal.vercel.app`) no painel,
   aba **Contas e APIs → Kit de cadastro**, para gerar as URLs definitivas.

Opção B — pela linha de comando (computador):
```bash
npm i -g vercel
cd tiktok-public
vercel --prod
```
O comando pede login na conta do dono e imprime a URL final.

## Variáveis de ambiente

**Nenhuma variável é necessária** para estas páginas e para o callback —
por segurança, Client Secret e tokens **não** vão para a Vercel.
Opcional, só para referência no projeto Vercel:

| Variável | Valor | Obrigatória |
|---|---|---|
| `PUBLIC_BASE_URL` | URL final do deploy (ex.: `https://...vercel.app`) | Não |

Se um dia o backend sair do painel para hospedagem própria persistente
(ex.: Render/Railway/Fly.io gratuitos, conforme disponibilidade), as variáveis
seriam `DATABASE_URL`, `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET` e
`TIKTOK_REDIRECT_URI` — somente no servidor, nunca no frontend. Hoje isso
**não** é necessário: o backend persistente é o próprio painel.

## URLs finais para cadastrar no TikTok for Developers

Depois do deploy, troque `<base>` pela URL real que a Vercel entregar:

- Termos de Serviço: `<base>/termos`
- Política de Privacidade: `<base>/privacidade`
- Redirect URI (Login Kit): `<base>/oauth/tiktok/callback`

A Redirect URI cadastrada no TikTok precisa ser **idêntica** (caractere a
caractere, sem barra no fim, sem query) à salva no cofre do painel.
O painel confere isso no Kit de cadastro e na bateria de testes.

## Validação após o deploy

1. Abrir `<base>/termos` e `<base>/privacidade` em aba anônima (sem login).
2. Abrir `<base>/oauth/tiktok/callback` — deve mostrar "Retorno inválido"
   (sem code/state), provando que o endpoint responde publicamente.
3. No painel: colar a base no Kit de cadastro, salvar as credenciais do
   Sandbox com a Redirect URI do callback, gerar o link, autorizar com a
   conta-alvo do sandbox e colar a URL de retorno em "Concluir conexão".
