// Synchronisation de la monnaie virtuelle personnelle. Le portefeuille local original reste intact.
const ECON='digimon-arena-solo-economy-v1', ARCADE='digimon-arena-arcade-progress-v1';
const KEY='digimon-arena-wallet-sync-key-v318', PREFIX='digimon-arena-wallet-sync-v318:', URL='/games/digimon-arena/wallet-v318';
const ECON_EVENT='digimon-arena-economy-changed', ARCADE_EVENT='digimon-arena-arcade-progress-changed';
const validKey=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>localStorage.setItem(k,v);
const remove=k=>{try{localStorage.removeItem(k)}catch{}};
const parse=(s,fallback=null)=>{try{return JSON.parse(s)||fallback}catch{return fallback}};
const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
let key=get(KEY), row=null, stage=null, deferred=null, chain=Promise.resolve(), blocked=false, normalize=null, notice='', status='local', panel=null;
if(!validKey(key))key=null;
const cacheKey=k=>PREFIX+k+':cache';
const pendingPrefix=k=>PREFIX+k+':pending:';
const jobPrefix=k=>PREFIX+k+':job:';
const list=prefix=>{const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(prefix))out.push(k)}}catch{}return out};
const dispatch=()=>{window.dispatchEvent(new Event(ECON_EVENT));window.dispatchEvent(new Event(ARCADE_EVENT));};
const defaultArcade=()=>({campaigns:{},recordedMatchIds:[]});
function localState(){return {economy:normalize(parse(get(ECON))),arcade:parse(get(ARCADE),defaultArcade())};}
function apply(next){if(!next||!Number.isSafeInteger(next.revision)||!next.state?.economy||!next.state?.arcade)throw Error('Sauvegarde distante invalide');if(row&&row.revision>next.revision)return;const changed=!row||row.revision!==next.revision;row=next;if(changed)try{put(cacheKey(key),JSON.stringify(row))}catch{}status='ok';notice='';if(changed)dispatch();renderStatus();}
function loadCache(){row=key?parse(get(cacheKey(key))):null;if(key)status='loading';}
loadCache();
function queue(fn){const next=chain.then(fn,fn);chain=next.catch(()=>{});return next;}
async function api(k,payload){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),25000);try{
 const res=await fetch(URL,{method:payload?'POST':'GET',headers:{'X-Digimon-Wallet-Key':k,...(payload?{'Content-Type':'application/json'}:{})},credentials:'same-origin',cache:'no-store',signal:controller.signal,...(payload?{body:JSON.stringify(payload)}:{})});
 let data;try{data=await res.json()}catch{throw Error('Session portail ou serveur indisponible')}
 if(res.status===409)return {conflict:true,...data};
 if(!res.ok)throw Error(data.error==='database-not-configured'?'Base de sauvegarde non configurée sur Render.':data.error==='profile-not-found'?'Clé de sauvegarde inconnue.':data.error==='invalid-save'?'Sauvegarde refusée : données invalides.':'Sauvegarde en ligne indisponible.');
 return data;
 }finally{clearTimeout(timer)}}
function error(e){status='error';notice=e?.name==='AbortError'?'Délai de sauvegarde dépassé.':String(e?.message||e);renderStatus();}
function assertKey(){if(blocked||(validKey(get(KEY))?get(KEY):null)!==key)throw Error('Profil changé dans un autre onglet : actualise le jeu.');}
async function recover(){let conflict=false;for(const k of list(pendingPrefix(key))){const p=parse(get(k));if(!p)throw Error('Sauvegarde en attente illisible.');const next=await api(key,p);remove(k);apply(next);conflict ||= !!next.conflict;}return conflict;}
async function fresh(){assertKey();const initial=parse(get(PREFIX+key+':create'));if(initial){apply(await api(key,{action:'create',state:initial}));remove(PREFIX+key+':create');}const conflict=await recover();apply(await api(key));if(conflict){notice='Une opération interrompue n’a pas été enregistrée (profil modifié ailleurs). Vérifie le solde avant de recommencer.';renderStatus();}}
export function enabled(){return !!key;}
export function readPart(name){return stage?stage[name]:key?row?.state?.[name]??null:undefined;}
export function writePart(name,value){if(!key)return undefined;if(!stage)return false;stage[name]=value;return true;}
export function afterCommit(fn){if(stage)deferred.push(fn);else fn();}
export function getExport(name){if(!key)return undefined;const value=readPart(name);if(!value)throw Error('Synchronise la sauvegarde en ligne avant son export.');return JSON.stringify(value);}
async function transact(fn){
 assertKey();if(!key)return fn();
 await fresh();
 for(let attempt=0;attempt<4;attempt++){
  const base=row;stage={economy:base.state.economy,arcade:base.state.arcade};deferred=[];
  let result,next,effects;try{result=fn();next=stage;effects=deferred;}finally{stage=null;deferred=null;}
  if(next.economy===base.state.economy&&next.arcade===base.state.arcade){for(const f of effects)try{f()}catch{}return result;}
  const operation=random(16),p={action:'commit',revision:base.revision,operation,state:next},k=pendingPrefix(key)+operation;
  // Persist the exact request BEFORE sending: a lost response cannot cause a second debit.
  put(k,JSON.stringify(p));
  let reply;try{reply=await api(key,p);}catch(e){throw Error('Sauvegarde en attente. Ne relance pas cet achat avant synchronisation. '+e.message);}
  remove(k);apply(reply);
  if(reply.conflict)continue;
  if(result&&typeof result==='object'&&'state' in result)result={...result,state:row.state.economy};
  for(const f of effects)try{f()}catch{}return result;
 }
 throw Error('Profil utilisé simultanément. Réessaie après synchronisation.');
}
export function run(fn,failure){return queue(async()=>{try{return await transact(fn)}catch(e){error(e);return failure}});}
// Victories are queued durably even if the first network request fails. Match IDs prevent repeat rewards.
const handlers=new Map();
export function registerReward(kind,fn){handlers.set(kind,fn);if(key)void flushRewards();}
async function flush(){if(!key)return;for(const k of list(jobPrefix(key))){const j=parse(get(k));const fn=handlers.get(j?.kind);if(!fn)continue;await transact(()=>fn(...j.args));remove(k);}}
function flushRewards(){return queue(async()=>{try{await flush()}catch(e){error(e)}});}
export function reward(kind,args,fn,failure){return queue(async()=>{try{assertKey();if(!key)return fn(...args);
 const id=String(args[0]);const k=jobPrefix(key)+kind+':'+encodeURIComponent(id);put(k,JSON.stringify({kind,args}));const result=await transact(()=>fn(...args));remove(k);return result;
 }catch(e){error(e);return failure}});}
export function refresh(){return queue(async()=>{if(!key)return;try{await fresh();await flush()}catch(e){error(e)}});}
export function init(normalizer){normalize=normalizer;window.addEventListener('focus',()=>void refresh());window.addEventListener('online',()=>void refresh());document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh()});window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue!==key){blocked=true;error(Error('Profil changé dans un autre onglet : actualise le jeu.'));}else if(key&&e.key===cacheKey(key)){const v=parse(e.newValue);if(v&&(!row||v.revision>row.revision)){row=v;dispatch();}}});setInterval(()=>{if(key&&!document.hidden)void refresh()},60000);if(key)void refresh();}
function el(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n;}
function renderStatus(){if(typeof document!=='undefined'&&document.body){let badge=document.getElementById('da-wallet-sync-warning');if(key&&status==='error'){if(!badge){badge=el('button');badge.id='da-wallet-sync-warning';badge.type='button';badge.onclick=openPanel;document.body.append(badge)}badge.textContent='Sauvegarde en attente · ouvrir';}else badge?.remove();}if(!panel)return;panel.info.textContent=key?(status==='ok'?'Synchronisé · '+(row?.state?.economy?.balance??'—')+' Digi-crédits · version '+row?.revision:status==='loading'?'Connexion à la sauvegarde…':'Synchronisation à vérifier'):'Mode local : progression de cet appareil uniquement.';panel.notice.textContent=notice;panel.key.textContent=key?'Clé : '+key:'Aucune clé active';panel.create.disabled=!!key||blocked;panel.join.disabled=!!key||blocked;panel.leave.disabled=!key||blocked;panel.copy.disabled=!key;panel.refresh.disabled=!key||blocked;}
export function openPanel(){
 if(panel){panel.dialog.focus();return;}
 const dialog=el('div');dialog.className='da-sync-overlay';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.tabIndex=-1;
 const card=el('div');card.className='da-sync-card';dialog.append(card);
 const title=el('h2','Sauvegarde entre appareils');card.append(title,el('p','Digi-crédits, collection et progression Arcade. Crée ta clé sur l’appareil qui possède la bonne sauvegarde, puis utilise cette même clé sur les autres. Tes anciennes données locales restent intactes.'));
 const info=el('p'),msg=el('p');info.setAttribute('role','status');msg.setAttribute('role','alert');msg.className='da-sync-notice';card.append(info,msg);
 const keyDisplay=el('p');keyDisplay.className='da-sync-key';card.append(keyDisplay,el('p','Garde cette clé privée : elle donne accès à ta progression. Ne la publie pas.'));
 const input=el('input');input.placeholder='Clé personnelle (64 caractères)';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label','Clé personnelle');card.append(input);
 let working=false;
 const action=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=async()=>{if(working)return;working=true;try{await queue(fn)}catch(e){error(e)}finally{working=false;renderStatus()}};card.append(b);return b};
 const create=action('Créer ma sauvegarde en ligne',async()=>{if(key||!normalize)return;if(!confirm('Utiliser la progression locale de cet appareil comme sauvegarde de référence ?'))return;
  const draftKey=PREFIX+'creation';const draft=parse(get(draftKey));const k=validKey(draft?.key)?draft.key:random(32);const state=draft?.state??localState();if(draft&&!confirm('Reprendre la première tentative de création (la sauvegarde locale est conservée) ?'))return;put(draftKey,JSON.stringify({key:k,state}));
  try{const response=await api(k,{action:'create',state});put(KEY,k);key=k;row=null;apply(response);remove(draftKey);}catch(e){if(/non configurée|données invalides/.test(e.message))remove(draftKey);error(e);}
 });
 const join=action('Connecter cet appareil',async()=>{if(key)return;const k=input.value.trim().toLowerCase();if(!validKey(k))throw Error('Clé invalide : 64 caractères hexadécimaux.');if(!confirm('Afficher la sauvegarde en ligne ? La progression locale de cet appareil restera séparée.'))return;
  const next=await api(k);put(KEY,k);key=k;row=null;apply(next);input.value='';
 });
 const copy=action('Copier ma clé',async()=>{if(key)try{await navigator.clipboard.writeText(key);notice='Clé copiée.';}catch{input.value=key;input.select();notice='Sélectionne et copie la clé affichée.';}});
 const refreshBtn=action('Synchroniser maintenant',async()=>{if(!key)return;await fresh();await flush();});
 const leave=action('Revenir au mode local',async()=>{if(!key)return;if(list(pendingPrefix(key)).length||list(jobPrefix(key)).length||get(PREFIX+key+':create'))throw Error('Synchronisation en attente : termine-la avant de déconnecter ce profil.');if(!confirm('Déconnecter la sauvegarde en ligne ? Tu retrouveras les anciennes données locales de cet appareil.'))return;remove(KEY);key=null;row=null;status='local';notice='';dispatch();});
 const close=el('button','Fermer');close.type='button';close.onclick=()=>{if(working)return;dialog.remove();panel=null};card.append(close);
 panel={dialog,info,notice:msg,key:keyDisplay,create,join,copy,refresh:refreshBtn,leave};document.body.append(dialog);renderStatus();dialog.focus();
}
