// Callback OAuth do TikTok (Vercel Serverless Function).
//
// Segurança:
// - NÃO contém Client Secret nem tokens e NÃO troca o código por token.
//   A troca acontece só no backend do painel, com as credenciais no cofre
//   criptografado e a validação do `state` anti-CSRF (uso único, 15 min).
// - Esta função apenas recebe ?code=&state= (ou ?error=), valida o formato
//   e mostra a URL de retorno para o dono colar no painel
//   (aba Contas e APIs → Concluir conexão).
// - Nenhum dado é gravado aqui (função stateless); o estado persistente
//   (state, tokens, histórico) fica no banco do painel.

function page(title, body) {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — CAÇA-VIRAL IA MARECHAL</title>
<style>
  body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#050807;color:#f2f5f3;margin:0;padding:24px;line-height:1.6}
  main{max-width:640px;margin:0 auto} h1{font-size:24px}
  code,textarea{word-break:break-all;background:#0b100d;border:1px solid #1c2a21;border-radius:12px;padding:12px;display:block;width:100%;box-sizing:border-box;color:#f2f5f3}
  button{background:#22ff88;color:#04150b;font-weight:700;border:0;border-radius:12px;padding:12px 18px;font-size:16px;cursor:pointer}
  .muted{color:#8a9a90;font-size:14px} a{color:#22ff88}
</style></head><body><main>${body}</main></body></html>`;
}

export default function handler(req, res) {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");

  const url = new URL(req.url, "https://callback.local");
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";
  const error = url.searchParams.get("error") || "";
  const errorDescription = url.searchParams.get("error_description") || "";

  if (error) {
    res.status(200).send(page("Autorização não concluída", `
      <h1>Autorização não concluída</h1>
      <p>O TikTok retornou um erro: <strong>${error.replace(/[<>&"]/g, "")}</strong></p>
      <p class="muted">${errorDescription.replace(/[<>&"]/g, "")}</p>
      <p>Volte ao painel CAÇA-VIRAL IA MARECHAL, aba <strong>Contas e APIs</strong>,
      gere um novo link de autorização e tente de novo.</p>`));
    return;
  }

  const validFormat = /^[A-Za-z0-9._\-*]+$/.test(code) && /^[A-Za-z0-9._\-]+$/.test(state);
  if (!code || !state || !validFormat) {
    res.status(400).send(page("Retorno inválido", `
      <h1>Retorno inválido</h1>
      <p>Esta página é o retorno do login oficial do TikTok e precisa dos
      parâmetros <code>code</code> e <code>state</code>. Gere o link de
      autorização no painel e aprove com a sua conta.</p>
      <p class="muted"><a href="/termos">Termos de Serviço</a> ·
      <a href="/privacidade">Política de Privacidade</a></p>`));
    return;
  }

  // A URL completa é montada no navegador do dono (sem registrar o código
  // em log de servidor além do acesso normal da hospedagem).
  res.status(200).send(page("Conta autorizada", `
    <h1>Quase lá, Marechal 👑</h1>
    <p>O TikTok autorizou a conexão. Copie a URL de retorno completa abaixo e
    cole no painel <strong>CAÇA-VIRAL IA MARECHAL → Contas e APIs → TikTok →
    Concluir conexão</strong>, em até 15 minutos (o código e o state expiram).</p>
    <textarea id="retorno" rows="4" readonly></textarea>
    <p><button type="button" onclick="navigator.clipboard.writeText(document.getElementById('retorno').value).then(()=>{this.textContent='Copiado ✓'})">Copiar URL de retorno</button></p>
    <p class="muted">O painel confere o <strong>state</strong> anti-CSRF (uso único)
    antes de trocar o código por tokens no endpoint oficial do TikTok.
    Nenhum segredo fica nesta página.</p>
    <script>document.getElementById('retorno').value = location.href;</script>`));
}
