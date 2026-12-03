import http from 'node:http';
import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
import {createReadStream,existsSync,statSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import {Readable,Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {route,createGateway} from './gateway-v30.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.avif':'image/avif','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.mp4':'video/mp4','.webm':'video/webm','.wasm':'application/wasm','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.glb':'model/gltf-binary','.gltf':'model/gltf+json'};
const eq=(a,b)=>{const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)};
function text(res,status,message,headers={}){res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store',...headers});res.end(message)}
export function createStatic({dist,imageFetcher=fetch}){let inflight=0;return http.createServer(async(req,res)=>{
  if(!['GET','HEAD'].includes(req.method))return text(res,405,'Method not allowed');
  let p;try{p=decodeURIComponent(new URL(req.url,'http://local').pathname)}catch{return text(res,400,'Bad request')}
  if(p.includes('\\')||p.includes('\0')||p.split('/').some(s=>s.startsWith('.')))return text(res,403,'Forbidden');
  const match=/^\/assets\/card-images\/([A-Za-z0-9_-]+\.webp)$/.exec(p);
  if(match){
    const u=new URL('https://aegis-digi.online/assets/card-images/'+match[1]);
    // Normal IMG tags go directly to the image host. Canvas/WebGL and older Safari need the same-origin proxy.
    if(req.headers['sec-fetch-mode']==='no-cors'&&req.headers['sec-fetch-dest']==='image'){
      res.writeHead(302,{Location:u.href,'Cache-Control':'private, max-age=3600'});return res.end();
    }
    if(inflight>=12)return text(res,503,'Images temporarily busy',{'Retry-After':'1'});
    inflight++;const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),15000);const abort=()=>controller.abort();res.once('close',abort);
    try{
      const up=await imageFetcher(u.href,{method:req.method,redirect:'error',signal:controller.signal,headers:{Accept:'image/webp,image/png,image/jpeg,image/*'}});
      if(!up.ok){await up.body?.cancel();return text(res,up.status===404?404:502,'Image unavailable');}
      const type=(up.headers.get('content-type')||'').split(';')[0];const length=Number(up.headers.get('content-length')||0);
      if(!/^image\/(?:webp|png|jpeg|gif|avif)$/i.test(type)||length>3*1024*1024){await up.body?.cancel();return text(res,502,'Invalid image');}
      res.writeHead(200,{'Content-Type':type,'Cache-Control':'private, max-age=86400','X-Content-Type-Options':'nosniff'});
      if(req.method==='HEAD'||!up.body)return res.end();
      let bytes=0;const limiter=new Transform({transform(chunk,enc,cb){bytes+=chunk.length;if(bytes>3*1024*1024)cb(Error('Image too large'));else cb(null,chunk);}});
      await pipeline(Readable.fromWeb(up.body),limiter,res);
    }catch{if(!res.headersSent)text(res,502,'Image unavailable');else res.destroy();}
    finally{clearTimeout(timeout);res.removeListener('close',abort);inflight--;}
    return;
  }
  if(p.endsWith('.gz')||p.startsWith('/assets/card-images/'))return text(res,404,'Not found');
  if(p.startsWith('/__digimon_arena/'))return text(res,403,'Local feature disabled');
  let file=path.resolve(dist,'.'+p);if(file!==dist&&!file.startsWith(dist+path.sep))return text(res,403,'Forbidden');
  try{if(statSync(file).isDirectory())file=path.join(file,'index.html');if(!statSync(file).isFile())throw Error()}catch{if(p==='/'||(!path.extname(p)&&String(req.headers.accept||'').includes('text/html')))file=path.join(dist,'index.html');else return text(res,404,'Not found')}
  let st;try{st=statSync(file)}catch{return text(res,404,'Not found')}
  const ext=path.extname(file).toLowerCase();
  const compressible=['.js','.css'].includes(ext);
  const accepted=String(req.headers['accept-encoding']||'').split(',').map(v=>{const [name,...params]=v.trim().toLowerCase().split(';');const q=params.find(x=>x.trim().startsWith('q='));return [name.trim(),q?Number(q.trim().slice(2)):1]});
  const gzipQ=accepted.find(([n])=>n==='gzip')??accepted.find(([n])=>n==='*');
  let encoded=false;
  if(compressible&&!req.headers.range&&gzipQ&&gzipQ[1]>0){const gz=statSync(file+'.gz',{throwIfNoEntry:false});if(gz?.isFile()){file+='.gz';st=gz;encoded=true;}}
  const etag=`W/"${st.size}-${Math.floor(st.mtimeMs)}${encoded?'-gzip':''}"`;
  const headers={'Content-Type':types[ext]||'application/octet-stream','Cache-Control':ext==='.html'?'no-store':/\/assets\/[^/]+-[\w-]{8,}\.(js|css)(?:\.gz)?$/.test(file.replaceAll('\\','/'))?'private, max-age=31536000, immutable':'private, max-age=3600','X-Content-Type-Options':'nosniff',ETag:etag,'Accept-Ranges':'bytes'};
  if(compressible)headers.Vary='Accept-Encoding';if(encoded){headers['Content-Encoding']='gzip';delete headers['Accept-Ranges'];}
  if(req.headers['if-none-match']===etag){res.writeHead(304,headers);return res.end()}
  let start=0,end=st.size-1,status=200;const range=req.headers.range;
  if(range&&(!req.headers['if-range']||req.headers['if-range']===etag)){const m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m||(!m[1]&&!m[2]))return text(res,416,'Range invalid',{'Content-Range':`bytes */${st.size}`});if(m[1]){start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}else start=Math.max(0,st.size-Number(m[2]));if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=st.size)return text(res,416,'Range invalid',{'Content-Range':`bytes */${st.size}`});status=206;headers['Content-Range']=`bytes ${start}-${end}/${st.size}`;}
  headers['Content-Length']=Math.max(0,end-start+1);res.writeHead(status,headers);if(req.method==='HEAD'||!st.size)return res.end();const stream=createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
})}
const loginHtml=`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Digimon Arena — accès privé</title><style>body{background:#091526;color:#f1f5f9;font:17px system-ui;min-height:90vh;display:grid;place-items:center}form{width:min(360px,85vw);padding:24px;background:#172b44;border-radius:16px;box-sizing:border-box}input,button{box-sizing:border-box;width:100%;font:inherit;padding:14px;margin:8px 0;border-radius:8px}button{background:#84e1d4;color:#082321;border:0;font-weight:bold}</style><form method="post" action="/arena-access"><h1>Digimon Arena</h1><p>Accès privé GAMING ARENA</p><label>Code d’accès<input name="code" type="password" required autocomplete="current-password" maxlength="512"></label><button>Jouer</button></form></html>`;
export function createPrivateServer({publicOrigin,code,webPort,apiPort,health=async()=>true}){
  if(typeof code!=='string'||code.length<8)throw Error('SITE_ACCESS_CODE: au moins 8 caracteres requis');
  const origin=new URL(publicOrigin);const key=randomBytes(32);const cookieName='digimon_v30_session';const sign=x=>createHmac('sha256',key).update(x).digest('hex');
  const auth=req=>{const value=String(req.headers.cookie||'').match(/(?:^|;\s*)digimon_v30_session=([^;]+)/)?.[1];if(!value)return false;const [exp,mac,...rest]=value.split('.');return !rest.length&&/^\d{13}$/.test(exp)&&Number(exp)>Date.now()&&eq(mac,sign(exp))};
  const gateway=createGateway({publicOrigin:origin.origin,webPort,apiPort});
  const requestProxy=gateway.listeners('request')[0],upgradeProxy=gateway.listeners('upgrade')[0];let failures=0,windowStart=Date.now();
  const goodHost=req=>String(req.headers.host||'').toLowerCase()===origin.host.toLowerCase();
  const validOrigin=req=>!req.headers.origin||req.headers.origin===origin.origin;
  const s=http.createServer(async(req,res)=>{
    try{
      const url=new URL(req.url,'http://local');
      if(url.pathname==='/render-health'&&req.method==='GET')return text(res,(await health())?200:503,'Arena health');
      if(!goodHost(req)||!validOrigin(req)||req.headers['sec-fetch-site']==='cross-site'&&!['GET','HEAD'].includes(req.method))return text(res,403,'Forbidden');
      if(url.pathname==='/arena-access'&&req.method==='POST'){
        if(Date.now()-windowStart>60000){failures=0;windowStart=Date.now()}
        if(failures>=12)return text(res,429,'Trop de tentatives. Reessaye dans une minute.');
        if(!String(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded'))return text(res,415,'Invalid content type');
        let body='';for await(const chunk of req){body+=chunk;if(body.length>4096){return text(res,413,'Too large')}}
        if(!eq(new URLSearchParams(body).get('code')||'',code)){failures++;return text(res,403,'Code incorrect. Retourne a la page de connexion.');}
        const exp=String(Date.now()+7*86400000);res.writeHead(303,{'Location':'/','Cache-Control':'no-store','Set-Cookie':`${cookieName}=${exp}.${sign(exp)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800${origin.protocol==='https:'?'; Secure':''}`});return res.end();
      }
      if(!auth(req)){if(req.method==='GET'&&(url.pathname==='/'||String(req.headers.accept||'').includes('text/html'))){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY'});return res.end(loginHtml)}return text(res,401,'Acces prive');}
      if(route(req)==='deny'||/^\/(?:admin|__digimon_arena)(?:\/|$)/.test(url.pathname))return text(res,403,'Forbidden');
      req.headers.cookie=String(req.headers.cookie||'').split(';').filter(x=>!x.trim().startsWith(cookieName+'=')).join(';');return requestProxy(req,res);
    }catch(e){if(!res.headersSent)text(res,500,'Erreur serveur');else res.destroy();console.error(e.message)}
  });
  s.on('upgrade',(req,socket,head)=>{if(!goodHost(req)||req.headers.origin!==origin.origin||!auth(req)||route(req)==='deny'||/^\/(?:admin|__digimon_arena)(?:\/|$)/.test(req.url))return socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');req.headers.cookie=String(req.headers.cookie||'').split(';').filter(x=>!x.trim().startsWith(cookieName+'=')).join(';');upgradeProxy(req,socket,head)});
  return s;
}
function listen(s,port,host){return new Promise((resolve,reject)=>{s.once('error',reject);s.listen(port,host,()=>resolve(s.address().port))})}
async function main(){
  const port=Number(process.env.PORT||8787), publicOrigin=process.env.ARENA_PUBLIC_URL||process.env.RENDER_EXTERNAL_URL||`http://localhost:${port}`;
  const origin=new URL(publicOrigin);if(origin.pathname!=='/'||origin.search||origin.hash||origin.username||origin.password||(!['localhost','127.0.0.1'].includes(origin.hostname)&&origin.protocol!=='https:'))throw Error('ARENA_PUBLIC_URL: origine HTTPS sans chemin');
  if((process.env.SITE_ACCESS_CODE||'').length<8)throw Error('Definir SITE_ACCESS_CODE (8 caracteres minimum) dans Render');
  if(!existsSync(path.join(root,'apps/api/dist/index.js'))||!existsSync(path.join(root,'apps/web/dist/index.html')))throw Error('Pack incomplet : lancer le preparateur Windows V30');
  const web=createStatic({dist:path.join(root,'apps/web/dist')});const webPort=await listen(web,0,'127.0.0.1');const apiPort=2568;if(port===apiPort)throw Error('PORT incompatible');
  const env={...process.env,NODE_ENV:'production',PORT:String(apiPort),DIGIMON_ARENA_OFFLINE:'1',DIGIMON_ARENA_FAST_MODE:'1',AEGIS_API_URL:origin.origin,AEGIS_WEB_URL:origin.origin,AEGIS_TRUSTED_PROXY_HOPS:'0',AEGIS_PROVIDER_SYNC_ENABLED:'false',TOURNAMENT_SCHEDULER:'off',AEGIS_RANKED_ENABLED:'false',AEGIS_STRICT_EFFECTS:'1'};
  for(const name of ['SITE_ACCESS_CODE','GITHUB_TOKEN','ADMIN_PASSWORD','AEGIS_REDIS_URL','AEGIS_PROCESS_PATH','AEGIS_DEPLOYMENT_MANIFEST','AEGIS_DEPLOYMENT_ADMIN_TOKEN','AEGIS_PUBLIC_HOST'])delete env[name];
  const child=spawn(process.execPath,['--max-old-space-size=340','apps/api/dist/index.js'],{cwd:root,env,stdio:'inherit'});
  let stopping=false;const stop=(code=0)=>{if(stopping)return;stopping=true;child.kill();setTimeout(()=>{if(child.exitCode===null)child.kill('SIGKILL');process.exit(code)},4000).unref();};
  child.on('error',e=>{console.error(e);stop(1)});child.on('exit',c=>{if(!stopping){console.error('Moteur arrete',c);stop(1)}});process.on('SIGTERM',()=>stop());process.on('SIGINT',()=>stop());
  const health=async()=>{try{return (await fetch(`http://127.0.0.1:${apiPort}/health`,{signal:AbortSignal.timeout(2000)})).ok}catch{return false}};
  const gateway=createPrivateServer({publicOrigin:origin.origin,code:process.env.SITE_ACCESS_CODE,webPort,apiPort,health});await listen(gateway,port,'0.0.0.0');console.log(`Digimon Arena V30 : ${origin.origin} ; images en ligne ; moteur sur boucle locale`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(e=>{console.error(e);process.exit(1)});
