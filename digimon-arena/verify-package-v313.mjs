import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
export const root=path.dirname(fileURLToPath(import.meta.url));
export function verifyPackage(dir=root){
  const manifest=JSON.parse(fs.readFileSync(path.join(dir,'runtime-manifest-v313.json'),'utf8'));
  if(manifest.files.length<6000)throw Error('Manifeste incomplet');
  for(const item of manifest.files){const f=path.join(dir,item.path);const s=fs.statSync(f,{throwIfNoEntry:false});if(!s?.isFile()||s.size!==item.bytes)throw Error('Fichier absent ou incomplet : '+item.path);if(createHash('sha256').update(fs.readFileSync(f)).digest('hex')!==item.sha256)throw Error('Fichier modifie : '+item.path);}
  for(const f of ['package.json','pnpm-workspace.yaml','pnpm-lock.yaml','patches/@colyseus__schema@5.0.34.patch','apps/api/package.json','packages/shared/package.json','apps/web/dist/index.html','server.mjs','render-build.sh','apps/api/check-render-v313.mjs','packages/shared/check-render-dependencies.mjs','prepare-render-v313.mjs','wallet-sync-v318.cjs'])if(!fs.statSync(path.join(dir,f),{throwIfNoEntry:false})?.isFile())throw Error('Fichier absent : '+f);
  const web=JSON.parse(fs.readFileSync(path.join(dir,'web-manifest-v314.json'),'utf8'));
  if(web.version!=='31.8'||web.files.length<200)throw Error('Manifeste Web V31.8 incomplet');
  for(const item of web.files){const f=path.join(dir,item.path);const s=fs.statSync(f,{throwIfNoEntry:false});if(!s?.isFile()||s.size!==item.bytes||createHash('sha256').update(fs.readFileSync(f)).digest('hex')!==item.sha256)throw Error('Fichier Web absent ou modifie : '+item.path);}
  console.log('[V31.8] Integrite de '+manifest.files.length+' fichiers moteur et '+web.files.length+' fichiers Web : OK');
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))verifyPackage();
