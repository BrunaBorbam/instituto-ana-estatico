const ref='/api/previa-audiolivro';
const origin='https://llbisfkatpgkothsetso.supabase.co';
const allowed=new Set(['compradora','outra']);
const escape=s=>String(s).replace(/[&"<>]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]));
const page=inner=>`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Minhas Compras | Instituto ANA</title><style>*{box-sizing:border-box}body{margin:0;background:#faf7ef;color:#071b33;font:16px/1.55 system-ui,sans-serif}main{width:min(100%,36rem);margin:4vh auto;padding:24px}h1,h2{line-height:1.2}small{font-weight:700;color:#79400f}article,form{border:1px solid #dae0e5;border-radius:14px;background:white;padding:18px;margin:14px 0}form{display:grid;gap:10px}input,button,select{font:inherit;min-height:44px;width:100%;padding:9px;border-radius:8px;border:1px solid #8d99a5}button{background:#071b33;color:white;font-weight:700}audio{width:100%;margin-top:10px}a{color:#122f57}</style><main><small>INSTITUTO ANA · TESTE INTERNO</small><h1>Minhas Compras</h1><p>Prévia protegida do audiolivro. Não é uma compra e não muda o Portal do Aluno.</p>${inner}</main></html>`;
const form=msg=>page(`${msg?'<p role="alert">'+msg+'</p>':''}<form method="post" action="${ref}"><label for="perfil">Conta fictícia</label><select id="perfil" name="perfil"><option value="compradora">Compradora · aprovada</option><option value="outra">Outra conta · sem compra</option></select><label for="codigo">Código da equipe para o teste</label><input id="codigo" type="password" name="codigo" minlength="32" maxlength="64" required autocomplete="off"><button type="submit">Entrar no teste</button></form><p>Não use sua senha do Instituto neste formulário.</p>`);
export default async function handler(req,res){
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.setHeader('Cache-Control','private, no-store');
 res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; media-src "+origin+"; form-action 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'");
 if(process.env.VERCEL_ENV!=='preview')return res.status(404).send(page('<p>Prévia indisponível.</p>'));
 if(req.method==='GET'){
   const width=new URL(req.url,'https://preview.invalid').searchParams.get('tela');
   if(['320','375','390'].includes(width))return res.status(200).send(page('<p>Teste interno em tela de '+width+' px. Não simula o sistema do celular.</p><iframe title="Prévia da área de compras na largura do celular" src="'+ref+'" width="'+width+'" height="680" style="display:block;border:1px solid #c0c9d4;max-width:100%;background:white"></iframe>'));
   return res.status(200).send(form(''));
 }
 if(req.method!=='POST')return res.status(405).send(page('<p>Método indisponível.</p>'));
 if(!String(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded')||Number(req.headers['content-length']||0)>1024)return res.status(400).send(form('Formulário inválido.'));
 let b=req.body;
 if(Buffer.isBuffer(b))b=b.length<=1024?b.toString():null;
 if(typeof b==='string')b=b.length<=1024?Object.fromEntries(new URLSearchParams(b)):null;
 if(!allowed.has(b?.perfil)||!(/^[0-9a-f]{64}$/).test(b?.codigo??''))return res.status(400).send(form('Confira o código de teste.'));
 try{
 const response=await fetch(origin+'/functions/v1/ana-audio-web-qa',{method:'POST',headers:{'x-ana-qa':b.codigo,'x-ana-profile':b.perfil},redirect:'error',signal:AbortSignal.timeout(24000)});
 if(response.status===404)return res.status(401).send(form('Código de teste inválido ou expirado.'));
 if(!response.ok)return res.status(503).send(form('Não foi possível concluir o teste.'));
 const d=await response.json();
 if(d.access===false&&b.perfil==='outra')return res.status(200).send(page('<p>Nenhuma compra confirmada nesta conta.</p><p><a href="'+ref+'">Trocar de conta de teste</a></p>'));
 const media=new URL(d.url);
 if(d.access!==true||b.perfil!=='compradora'||media.origin!==origin||media.pathname!=='/storage/v1/object/sign/audiolivro-privado/capitulo-01.mp3'||!media.searchParams.has('token'))throw new Error('invalid media');
 return res.status(200).send(page('<article><h2>Design de Interiores com Intenção</h2><p>Capítulo 1 · prévia de escuta</p><audio controls controlslist="nodownload" preload="metadata" aria-label="Ouvir o primeiro capítulo do audiolivro" src="'+escape(media.href)+'"></audio></article><p><a href="'+ref+'">Trocar de conta de teste</a></p>'));
 }catch{return res.status(503).send(form('Não foi possível concluir o teste.'));}
}