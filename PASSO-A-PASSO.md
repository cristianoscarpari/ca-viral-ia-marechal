# PASSO A PASSO — Publicar o kit CAÇA-VIRAL IA MARECHAL na Vercel (grátis)

Tempo estimado: 10 minutos. Custo: **zero** (plano Hobby gratuito).
Você só precisa fazer isto **uma vez**. Depois disso, as URLs ficam definitivas.

> O que vai para a Vercel: só as páginas públicas (Termos, Privacidade) e a
> página de retorno do login do TikTok. O painel, o banco de dados, as
> senhas e os tokens continuam onde estão — nada disso vai para a Vercel.

---

## Passo 1 — Criar a conta gratuita na Vercel

1. Abra **vercel.com** no navegador do celular ou do computador.
2. Toque em **Sign Up**.
3. Escolha **Continue with GitHub** (se você tiver GitHub) ou **Continue with Email** e use seu e-mail.
4. Se perguntar o plano, escolha **Hobby** (gratuito). Não cadastre cartão.

## Passo 2 — Importar o pacote

A Vercel importa projetos pelo GitHub. Então:

1. Abra **github.com**, crie a conta gratuita se ainda não tiver (Sign up).
2. Toque em **+** (canto superior) → **New repository**.
3. Nome do repositório: `caca-viral-marechal-public` → **Create repository**.
4. Na página do repositório, toque em **uploading an existing file**.
5. Descompacte o arquivo `caca-viral-ia-marechal-vercel.zip` e envie **todos os arquivos de dentro dele** (index.html, termos.html, privacidade.html, vercel.json, package.json e a pasta api). Não envie a pasta de fora, só o conteúdo.
6. Toque em **Commit changes**.

## Passo 3 — Publicar na Vercel

1. Volte em **vercel.com** e entre na sua conta.
2. Toque em **Add New** → **Project**.
3. Se pedir para conectar o GitHub, toque em **Continue with GitHub** e autorize.
4. Na lista, ache `caca-viral-marechal-public` e toque em **Import**.
5. Em **Framework Preset**, deixe **Other**. Não mexa em Build Command nem Output Directory.
6. Toque em **Deploy** e aguarde terminar (menos de 1 minuto).
7. A Vercel mostra o endereço do seu site, algo como `https://caca-viral-marechal-public.vercel.app`. **Esse é o seu endereço oficial** — copie ele.

## Passo 4 — Testar em aba anônima

Abra uma **aba anônima** do navegador (sem login) e confira os 3 endereços, trocando `<seu-endereco>` pelo que a Vercel te deu:

1. `<seu-endereco>/termos` → deve abrir os Termos de Serviço.
2. `<seu-endereco>/privacidade` → deve abrir a Política de Privacidade.
3. `<seu-endereco>/oauth/tiktok/callback` → deve mostrar **"Retorno inválido"**. Isso é o certo: prova que a página de retorno do login está no ar.

## Passo 5 — Colar o endereço no painel

1. Abra o painel **CAÇA-VIRAL IA MARECHAL** → aba **Contas e APIs** → **Kit de cadastro**.
2. Cole o endereço da Vercel (só a base, ex.: `https://caca-viral-marechal-public.vercel.app`, sem barra no fim).
3. O painel gera as 3 URLs definitivas e a **Redirect URI exata**:
   - Termos: `<seu-endereco>/termos`
   - Privacidade: `<seu-endereco>/privacidade`
   - Redirect URI: `<seu-endereco>/oauth/tiktok/callback`

## Passo 6 — Cadastrar no TikTok for Developers

1. Abra **developers.tiktok.com** e entre com sua conta.
2. Crie o aplicativo e ative **Login Kit** e **Content Posting API** (Direct Post).
3. Escopos: `user.info.basic` e `video.publish`.
4. Cole as 3 URLs do Passo 5 nos campos de Termos, Privacidade e Redirect URI — **exatamente iguais**, sem mudar nenhuma letra.
5. Ative o **Sandbox** e adicione **@pknmarechal** como conta-alvo.
6. Copie o **Client Key** e o **Client Secret** do app.
7. No painel, aba **Contas e APIs → TikTok**, salve App ID, ambiente Sandbox, Client Key, Client Secret e a Redirect URI no cofre (nunca mande o Secret pelo chat).
8. Gere o link de autorização no painel, aprove com a conta @pknmarechal, copie a URL de retorno da página e cole em **Concluir conexão** em até 15 minutos.

Pronto: conta conectada pelo OAuth oficial. A publicação pública para todo mundo ainda depende da auditoria do TikTok — até lá, o Sandbox posta só de forma privada para as contas-alvo.

---

## Variáveis de ambiente

**Nenhuma.** Por segurança, Client Secret e tokens não vão para a Vercel — ficam só no cofre criptografado do painel. Se um dia quiser, a variável opcional `PUBLIC_BASE_URL` pode guardar o endereço do site, mas não é necessária.

## Se algo der errado

- **Deploy falhou:** confira se enviou o conteúdo do zip (e não a pasta de fora) e se o Framework Preset ficou **Other**.
- **/termos abre página de erro:** confira se `vercel.json`, `termos.html` e `privacidade.html` estão na raiz do repositório.
- **Callback não abre:** confira se a pasta `api/oauth/tiktok/callback.js` foi enviada com as pastas certas.
- Me mande o print do erro que eu resolvo com você.
