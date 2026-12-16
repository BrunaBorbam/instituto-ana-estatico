import { createHash, timingSafeEqual } from 'node:crypto';
const proofHash = 'b0b87b86cc4ea77392e0cb92867aaf8cf6b66f4535af527c14f6bcabdce2a3c7';
const expires = new Date('2026-12-18T22:00:00Z').getTime();
const path = '/api/minhas-compras-email';
const script = "const hash=new URLSearchParams(location.hash.slice(1));const code=hash.get('confirmar');if(code&&/^[0-9a-f]{64}$/.test(code)){history.replaceState(null,'',location.pathname);document.getElementById('codigo').value=code;document.getElementById('confirmar').hidden=false;}";
const css = "*{box-sizing:border-box}body{margin:0;background:#f7f2e8;color:#071b33;font:16px/1.55 system-ui,sans-serif}main{max-width:38rem;margin:5vh auto;padding:22px}header{border-bottom:1px solid #b8a47a;padding-bottom:12px;font-weight:700;letter-spacing:.06em}h1{font:700 2.2rem/1.1 Georgia,serif}small{color:#754a12;font-weight:700}article,form{padding:18px;background:white;border:1px solid #cfc5b4;border-radius:12px;margin:20px 0}button{width:100%;min-height:44px;background:#071b33;color:white;font:inherit;font-weight:700;border:0;border-radius:8px}button:focus-visible{outline:3px solid #88581c;outline-offset:3px}";
const html = (htmlBody,{js=false}={})=>'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Minhas Compras | Instituto ANA</title><style>'+css+'</style><main><header>INSTITUTO ANA DE EDUCAÇÃO</header><p><small>AMBIENTE DE TESTE · SEM COBRANÇA</small></p><h1>Minhas Compras</h1>'+htmlBody+'</main>'+(js?'<script>'+script+'</script>':'')+'</html>';
const first=()=>html('<p>Este teste confere se o link recebido por e-mail chega à área certa do Instituto. Não use a senha do Portal do Aluno.</p><form id="confirmar" hidden method="post" action="'+path+'"><input id="codigo" type="hidden" name="codigo"><button type="submit">Confirmar acesso de teste</button></form>',{js:true});
const completed=()=>html('<p role="status">O link do e-mail abriu Minhas Compras.</p><article><h2>Design de Interiores com Intenção</h2><p>Audiolivro · compra fictícia para conferência</p><p>Nenhum áudio pago ou dado de aluno está disponível nesta prévia.</p></article>');
const sum=s=>createHash('sha256').update(s).digest();
export default function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Content-Security-Policy',`default-src 'none'; style-src 'sha256-${sum(css).toString('base64')}'; script-src 'sha256-${sum(script).toString('base64')}'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'`);
  if(process.env.VERCEL_ENV!=='preview'||Date.now()>=expires)return res.status(404).send(html('<p>Este teste não está ativo.</p>'));
  if(req.method==='GET')return res.status(200).send(first());
  if(req.method!=='POST')return res.status(405).send(html('<p>Ação não disponível.</p>'));
  if(!String(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded')||Number(req.headers['content-length']||0)>512)return res.status(400).send(html('<p>Link de teste inválido.</p>'));
  let b=req.body;
  if(Buffer.isBuffer(b))b=b.length<=512?b.toString():null;
  if(typeof b==='string')b=b.length<=512?Object.fromEntries(new URLSearchParams(b)):null;
  const c=b?.codigo;
  if(typeof c!=='string'||!/^[0-9a-f]{64}$/.test(c)||!timingSafeEqual(sum(c),Buffer.from(proofHash,'hex')))return res.status(403).send(html('<p>Link de teste inválido ou expirado.</p>'));
  return res.status(200).send(completed());
}
