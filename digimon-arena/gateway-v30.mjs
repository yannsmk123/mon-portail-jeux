import http from 'node:http';
const apiRoots = new Set('health ready matchmake series auth account room bot bug-reports deck-providers achievements tournament-circuits social messages spectate match story'.split(' '));
const mixedRoots = new Set('tournaments community replays roadmap ranked friends'.split(' '));
export function route(req) {
  const raw = req.url ?? '/';
  if (!raw.startsWith('/') || raw.startsWith('//')) return 'deny';
  let path;
  try { path = decodeURIComponent(new URL(raw, 'http://localhost').pathname); } catch { return 'deny'; }
  if (/[\\\x00-\x1f]/.test(path) || path.split('/').some(x=>x.startsWith('.')) || /\.map$/i.test(path)) return 'deny';
  const root = path.split('/')[1];
  if (root === 'admin' || root === '__digimon_arena' || root === 'deployment' || /^\/__digimon_arena\/(?:local-saves|local-card-images-download)(?:\/|$)/.test(path)) return 'deny';
  if (root === 'story' && /^\/story\/media(?:\/|$)/.test(path)) return req.method === 'GET' || req.method === 'HEAD' ? 'web' : 'deny';
  if (apiRoots.has(root)) return 'api';
  if (mixedRoots.has(root) && !path.startsWith('/story/media/') && (req.method !== 'GET' || !String(req.headers.accept ?? '').includes('text/html'))) return 'api';
  return req.method === 'GET' || req.method === 'HEAD' ? 'web' : 'deny';
}
export function createGateway({publicOrigin, webPort=5174, apiPort=2568}={}) {
  const allowed = new Set([publicOrigin, 'http://127.0.0.1:8787', 'http://localhost:8787']);
  const hosts = new Set([new URL(publicOrigin).host.toLowerCase(), '127.0.0.1:8787', 'localhost:8787']);
  const validOrigin = req => hosts.has(String(req.headers.host ?? '').toLowerCase()) && (!req.headers.origin || allowed.has(req.headers.origin)) && !(req.headers['sec-fetch-site']==='cross-site' && !['GET','HEAD'].includes(req.method));
  function headers(req, port, upgrade=false) {
    const h = {...req.headers};
    for (const k of Object.keys(h)) if (k.startsWith('x-forwarded-') || k.startsWith('tailscale-') || k.startsWith('cf-access-') || k === 'forwarded' || k === 'proxy-authorization') delete h[k];
    h.host = req.headers.host;
    if(h.cookie){h.cookie=h.cookie.split(';').filter(part=>!/^\s*CF_Authorization=/i.test(part)).join(';');if(!h.cookie)delete h.cookie;}
    h['x-forwarded-proto'] = publicOrigin.startsWith('https:') ? 'https' : 'http';
    if (!upgrade) { for (const k of String(h.connection ?? '').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)) delete h[k]; delete h.connection; delete h.upgrade; }
    return h;
  }
  const server = http.createServer((req,res)=>{
    const target = route(req);
    if (target === 'deny' || !validOrigin(req)) {res.writeHead(403,{'Cache-Control':'no-store'});res.end('Forbidden');return;}
    const port = target === 'api' ? apiPort : webPort;
    const up = http.request({hostname:'127.0.0.1', port, path:req.url, method:req.method, headers:headers(req,port)}, result=>{
      const h={...result.headers, 'x-content-type-options':'nosniff', 'referrer-policy':'same-origin', 'x-frame-options':'SAMEORIGIN'};
      if(target==='api') h['cache-control']='private, no-store';
      else if(h['cache-control']) h['cache-control']=String(h['cache-control']).replace(/\bpublic\b/g,'private');
      res.writeHead(result.statusCode ?? 502,h);result.pipe(res);
    });
    up.on('error',()=>{if(!res.headersSent){res.writeHead(502);res.end('Service Arena indisponible');}else res.destroy();});
    up.setTimeout(120000,()=>up.destroy());res.on('close',()=>up.destroy());req.pipe(up);
  });
  server.on('upgrade',(req,socket,head)=>{
    socket.on('error',()=>socket.destroy());
    if (route(req)==='deny' || !validOrigin(req) || String(req.headers.upgrade).toLowerCase()!=='websocket') {socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');return;}
    const up=http.request({hostname:'127.0.0.1',port:apiPort,path:req.url,headers:headers(req,apiPort,true)});
    up.on('upgrade',(result,remote,extra)=>{
      remote.setTimeout(0);socket.setTimeout(0);
      socket.write('HTTP/1.1 101 Switching Protocols\r\n'+result.rawHeaders.reduce((out,x,i)=>out+(i%2?x+'\r\n':x+': '),'')+'\r\n');
      if(head.length) remote.write(head);if(extra.length) socket.write(extra);
      socket.pipe(remote).pipe(socket);
      remote.on('error',()=>socket.destroy());remote.on('close',()=>socket.destroy());socket.on('close',()=>remote.destroy());
    });
    up.on('response',r=>{r.resume();socket.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\n\r\n');});
    up.on('error',()=>socket.destroy());up.setTimeout(10000,()=>up.destroy());socket.on('close',()=>up.destroy());up.end();
  });
  return server;
}
