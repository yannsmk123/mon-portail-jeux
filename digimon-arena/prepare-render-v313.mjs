import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {createHash} from 'node:crypto';
import {root,verifyPackage} from './verify-package-v313.mjs';
import {verifyDependencies} from './apps/api/check-render-v313.mjs';
const api=path.join(root,'apps/api'), shared=path.join(root,'packages/shared');
const stamp=path.join(root,'node_modules','.arena-v313-ready.json');
const fingerprint=()=>{const h=createHash('sha256');for(const f of ['runtime-manifest-v313.json','web-manifest-v314.json','verify-package-v313.mjs','pnpm-lock.yaml','pnpm-workspace.yaml','package.json','apps/api/package.json','packages/shared/package.json','patches/@colyseus__schema@5.0.34.patch','prepare-render-v313.mjs','apps/api/check-render-v313.mjs','packages/shared/check-render-dependencies.mjs'])h.update(fs.readFileSync(path.join(root,f)));return h.update(process.version).update(process.platform).update(process.arch).digest('hex')};
function isReady(){try{if(JSON.parse(fs.readFileSync(stamp,'utf8')).fingerprint!==fingerprint())return false;verifyDependencies();return true}catch{return false}}
function installDependencies(){
  const env={...process.env,CI:'true'};
  // npm passes its parent project settings to lifecycle scripts. Do not let these redirect pnpm to the portal root.
  for(const k of Object.keys(env))if(/^(?:npm_lifecycle_|npm_package_|npm_config_(?:local_prefix|prefix|global|workspace|workspaces|user_agent|production|omit|include|ignore_scripts|script_shell)$|INIT_CWD$)/i.test(k))delete env[k];
  const npmCli=process.env.npm_execpath;
  const args=['exec','--yes','--package=pnpm@10.30.1','--','pnpm','--filter','@aegis/api...','--fail-if-no-match','install','--prod','--frozen-lockfile'];
  const cmd=npmCli&&/npm-cli\.js$/i.test(npmCli)&&fs.existsSync(npmCli)?process.execPath:'npm';
  const actualArgs=cmd===process.execPath?[npmCli,...args]:args;
  if(process.platform==='win32'&&cmd==='npm')throw Error('Sous Windows lancer via npm run, pas directement : npm-cli.js introuvable');
  console.log('[V31.5] Installation isolee des dependances Digimon (pnpm)');
  const r=spawnSync(cmd,actualArgs,{cwd:root,env,stdio:'inherit',timeout:600000});
  if(r.error||r.status!==0)throw Error('Installation pnpm echouee : '+(r.error?.message||r.status));
}
function linkShared(){
  const target=path.join(api,'node_modules','@aegis','shared');
  fs.mkdirSync(path.dirname(target),{recursive:true});
  try{const entry=fs.lstatSync(target);if(fs.realpathSync(target)===fs.realpathSync(shared))return;if(!entry.isSymbolicLink())throw Error('Paquet @aegis/shared inattendu : '+target);fs.unlinkSync(target)}catch(e){if(e.code!=='ENOENT')throw e;try{if(fs.lstatSync(target).isSymbolicLink())fs.unlinkSync(target)}catch(err){if(err.code!=='ENOENT')throw err}}
  fs.symlinkSync(process.platform==='win32'?shared:path.relative(path.dirname(target),shared),target,process.platform==='win32'?'junction':'dir');
  console.log('[V31.5] Lien local @aegis/shared cree');
}
async function smoke(){
  const spare=http.createServer();spare.listen(0,'127.0.0.1');await once(spare,'listening');const port=spare.address().port;await new Promise(r=>spare.close(r));
  const origin=`http://127.0.0.1:${port}`;
  const env={...process.env};for(const k of Object.keys(env))if(/^(?:AEGIS_|DATABASE_URL$|PG|GITHUB_|ADMIN_|SITE_ACCESS_CODE$|TURNSTILE_|RESEND_|DIGILAB_|NODE_OPTIONS$)/i.test(k))delete env[k];
  const logs=fs.mkdtempSync(path.join(os.tmpdir(),'arena-v313-smoke-'));
  Object.assign(env,{NODE_ENV:'production',PORT:String(port),DIGIMON_ARENA_OFFLINE:'1',DIGIMON_ARENA_FAST_MODE:'1',AEGIS_API_URL:origin,AEGIS_WEB_URL:origin,AEGIS_TRUSTED_PROXY_HOPS:'0',AEGIS_PROVIDER_SYNC_ENABLED:'false',TOURNAMENT_SCHEDULER:'off',AEGIS_RANKED_ENABLED:'false',AEGIS_STRICT_EFFECTS:'1',AEGIS_LOG_DIR:logs});
  console.log('[V31.5] Test reel de demarrage du moteur Colyseus (sans base externe)');
  const child=spawn(process.execPath,['--max-old-space-size=256','apps/api/dist/index.js'],{cwd:root,env,stdio:'inherit'});
  let error;child.on('error',e=>{error=e});
  try{
    const deadline=Date.now()+150000;
    while(Date.now()<deadline){if(error||child.exitCode!==null||child.signalCode!==null)throw error||Error('Moteur termine avant /health : '+child.exitCode);try{const r=await fetch(origin+'/health',{signal:AbortSignal.timeout(1500)});if(r.ok&&(await r.json()).status==='ok'){console.log('[V31.5] Moteur Colyseus : /health OK');return}}catch{}await new Promise(r=>setTimeout(r,500))}
    throw Error('Moteur ne repond pas a /health');
  }finally{
    if(child.exitCode===null&&child.signalCode===null&&!error){child.kill('SIGTERM');await Promise.race([once(child,'exit'),new Promise(r=>setTimeout(r,2500))]);if(child.exitCode===null&&child.signalCode===null){child.kill('SIGKILL');await once(child,'exit')}}
    fs.rmSync(logs,{recursive:true,force:true});
  }
}
async function main(){
  verifyPackage();
  if(isReady()){console.log('[V31.5] Installation et test moteur deja valides');return}
  fs.rmSync(stamp,{force:true});installDependencies();linkShared();verifyDependencies();await smoke();
  fs.mkdirSync(path.dirname(stamp),{recursive:true});fs.writeFileSync(stamp,JSON.stringify({fingerprint:fingerprint(),validatedAt:new Date().toISOString()}));
  console.log('[V31.5] PREPARATION VALIDEE : moteur demarre et dependances resolues');
}
main().catch(e=>{console.error('[V31.5] ECHEC : '+e.stack);process.exitCode=1});
