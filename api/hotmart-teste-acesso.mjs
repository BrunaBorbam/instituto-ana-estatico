const deadline = Date.parse('2026-12-15T19:27:58.950Z');
const ref = '/api/hotmart-teste-acesso';
function page(inner){return '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Área de demonstração do audiolivro | Instituto ANA</title><style>body{margin:0;background:#f8f5ed;color:#071b33;font:16px/1.55 system-ui,sans-serif}main{max-width:31rem;margin:8vh auto;padding:24px}form{display:grid;gap:9px}input,button{box-sizing:border-box;width:100%;padding:10px;font:inherit}button{background:#071b33;color:white;border:0;border-radius:4px;cursor:pointer}audio{width:100%}</style><main><p>INSTITUTO ANA DE EDUCAÇÃO</p><h1>Demonstração do audiolivro</h1><p>Ambiente de teste. Não é uma compra e não dá acesso ao portal dos alunos.</p>'+inner+'</main></html>';}
function form(msg=''){return page((msg?'<p role="alert">'+msg+'</p>':'')+'<form action="'+ref+'" method="post"><label for="usuario">Login de demonstração</label><input id="usuario" name="login" maxlength="80" autocomplete="username" required><label for="senha">Senha de demonstração</label><input id="senha" name="password" type="password" maxlength="96" autocomplete="current-password" required><button type="submit">Entrar na demonstração</button></form>');}
function tone(){
  const rate=8000, n=11200, b=Buffer.alloc(44+2*n);
  b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
  for(let i=0;i<n;i++){const t=i/rate;const vol=Math.sin(Math.PI*i/n)**2;b.writeInt16LE(Math.round(4600*vol*Math.sin(2*Math.PI*(t<.7?392:523)*t)),44+2*i);}
  return b.toString('base64');
}
export default async function handler(req,res){
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; media-src data:; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
  if(Date.now()>deadline)return res.status(410).send(page('<p>Este acesso temporário expirou.</p>'));
  if(req.method==='GET')return res.status(200).send(form());
  if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).send(page('<p>Método inválido.</p>'));}
  if(!(String(req.headers['content-type']||'').toLowerCase().startsWith('application/x-www-form-urlencoded'))||Number(req.headers['content-length']||0)>4096)return res.status(400).send(form('Formulário inválido.'));
  let body=req.body;
  if(Buffer.isBuffer(body))body=body.length<=4096?body.toString('utf8'):null;
  if(typeof body==='string')body=body.length<=4096?Object.fromEntries(new URLSearchParams(body)):null;
  const login=body?.login,pw=body?.password;
  if(typeof login!=='string'||typeof pw!=='string'||!['validador-hotmart','visitante-teste'].includes(login)||!/^[A-Za-z0-9_\-!]{20,96}$/.test(pw))return res.status(401).send(form('Login ou senha de demonstração inválidos.'));
  let checked;
  try {
    checked=await fetch('https://llbisfkatpgkothsetso.supabase.co/functions/v1/hotmart-ana-pilot-access',{method:'POST',headers:{'x-demo-login':login,'x-demo-pass':pw},redirect:'error',signal:AbortSignal.timeout(5000)});
  }catch{return res.status(503).send(form('Teste indisponível no momento.'));}
  if(checked.status===403)return res.status(403).send(page('<h2>Escuta não liberada</h2><p>Esta conta de teste não tem uma compra aprovada ativa.</p>'));
  if(checked.status===401)return res.status(401).send(form('Login ou senha de demonstração inválidos.'));
  if(checked.status!==204)return res.status(503).send(form('Teste indisponível no momento.'));
  return res.status(200).send(page('<h2>Escuta autorizada</h2><p>Este som curto serve apenas para testar a reprodução. Não é um capítulo do livro.</p><audio controls preload="none" aria-label="Som de teste" src="data:audio/wav;base64,'+tone()+'"></audio>'));
}
