'use strict';
const {createHash}=require('node:crypto');
const {createRequire}=require('node:module');
const path=require('node:path');
const LIMIT=2*1024*1024;
const KEY=/^[a-f0-9]{64}$/;
const OP=/^[a-f0-9]{32}$/;
const ID=/^[A-Za-z0-9_-]{2,50}$/;
const integer=(x,max=999999999)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function validateState(s){
 if(!object(s)||!object(s.economy)||!object(s.arcade))throw Error('Sauvegarde invalide');
 const e=s.economy;
 for(const k of ['balance','totalEarned','totalSpent','victories','boostersOpened'])if(!integer(e[k]))throw Error('Portefeuille invalide');
 if(!object(e.owned)||Object.keys(e.owned).length>20000||Object.entries(e.owned).some(([k,v])=>!ID.test(k)||!integer(v,9999)||v===0))throw Error('Collection invalide');
 if(!Array.isArray(e.awardedMatchIds)||e.awardedMatchIds.length>5000||e.awardedMatchIds.some(x=>typeof x!=='string'||x.length<3||x.length>120)||new Set(e.awardedMatchIds).size!==e.awardedMatchIds.length)throw Error('Historique invalide');
 if(!Array.isArray(e.latest)||e.latest.length>40||e.latest.some(x=>!object(x)||typeof x.cardId!=='string'||typeof x.setId!=='string'||!ID.test(x.cardId)||!ID.test(x.setId)))throw Error('Cartes recentes invalides');
 const a=s.arcade;
 if(!object(a.campaigns)||Object.keys(a.campaigns).length>100||!Array.isArray(a.recordedMatchIds)||a.recordedMatchIds.length>5000||a.recordedMatchIds.some(x=>typeof x!=='string'||x.length>100||!x))throw Error('Arcade invalide');
 const aid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(x);
 for(const [k,v] of Object.entries(a.campaigns)){
  if(!aid(k)||!object(v))throw Error('Campagne invalide');
  for(const f of ['clearedBattleIds','clearedChapterIds'])if(!Array.isArray(v[f])||v[f].length>1000||v[f].some(x=>!aid(x)))throw Error('Campagne invalide');
  for(const f of ['wins','losses'])if(!object(v[f])||Object.keys(v[f]).length>1000||Object.entries(v[f]).some(([id,n])=>!aid(id)||!integer(n,1000000)))throw Error('Campagne invalide');
 }
 if(Buffer.byteLength(JSON.stringify(s))>LIMIT-4096)throw Error('Sauvegarde trop grande');
 return s;
}
const profileId=key=>createHash('sha256').update('digimon-wallet-v318:'+key).digest('hex');
function postgresStore(connectionString){
 let pool,ready;
 async function db(){if(!ready)ready=(async()=>{
  const requireApi=createRequire(path.join(__dirname,'apps/api/package.json'));
  const {Pool}=requireApi('pg');
  // Use provider connection string as supplied (TLS must remain enabled for remote databases).
  if(!pool){pool=new Pool({connectionString,max:2,idleTimeoutMillis:10000,connectionTimeoutMillis:12000,statement_timeout:12000,query_timeout:15000});pool.on('error',()=>{console.warn('[Digimon sync] connexion PostgreSQL interrompue')});}
  await pool.query(`CREATE TABLE IF NOT EXISTS digimon_wallet_v318 (profile text PRIMARY KEY, revision integer NOT NULL CHECK (revision>0), state jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`);
  await pool.query(`CREATE TABLE IF NOT EXISTS digimon_wallet_operations_v318 (profile text NOT NULL REFERENCES digimon_wallet_v318(profile), operation text NOT NULL, PRIMARY KEY(profile,operation))`);
  return pool;
 })().catch(e=>{ready=null;throw e});return ready;}
 const view=row=>row?{revision:row.revision,state:row.state}:null;
 return {
  async get(id){return view((await (await db()).query('SELECT revision,state FROM digimon_wallet_v318 WHERE profile=$1',[id])).rows[0]);},
  async create(id,state){const p=await db();await p.query('INSERT INTO digimon_wallet_v318(profile,revision,state) VALUES($1,1,$2::jsonb) ON CONFLICT(profile) DO NOTHING',[id,JSON.stringify(state)]);return this.get(id)},
  async commit(id,revision,operation,state){const c=await (await db()).connect();try{
   await c.query('BEGIN');const current=(await c.query('SELECT revision,state FROM digimon_wallet_v318 WHERE profile=$1 FOR UPDATE',[id])).rows[0];
   if(!current){await c.query('ROLLBACK');return {status:404};}
   const prior=(await c.query('SELECT 1 FROM digimon_wallet_operations_v318 WHERE profile=$1 AND operation=$2',[id,operation])).rowCount;
   if(prior||current.revision!==revision){await c.query('COMMIT');return {status:prior?200:409,...view(current)};}
   const next=(await c.query('UPDATE digimon_wallet_v318 SET revision=revision+1,state=$2::jsonb,updated_at=now() WHERE profile=$1 RETURNING revision,state',[id,JSON.stringify(state)])).rows[0];
   await c.query('INSERT INTO digimon_wallet_operations_v318(profile,operation) VALUES($1,$2)',[id,operation]);await c.query('COMMIT');return {status:200,...view(next)};
  }catch(e){try{await c.query('ROLLBACK')}catch{}throw e}finally{c.release()}},
  async close(){if(pool)await pool.end()}
 };
}
function reply(res,status,data){if(res.destroyed)return;res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));}
async function body(req){let n=0,parts=[];for await(const b of req){n+=b.length;if(n>LIMIT)throw Error('Sauvegarde trop grande');parts.push(b)}return JSON.parse(Buffer.concat(parts).toString('utf8'));}
function createWalletHandler({connectionString=process.env.DIGIMON_SYNC_DATABASE_URL,store=connectionString?postgresStore(connectionString):null}={}){
 let active=0;
 return async function(req,res){
  if(!store)return reply(res,503,{error:'database-not-configured'});
  if(req.method!=='GET'&&req.method!=='POST')return reply(res,405,{error:'method'});
  const key=req.headers['x-digimon-wallet-key'];if(typeof key!=='string'||!KEY.test(key))return reply(res,401,{error:'key'});
  if(active>=6)return reply(res,503,{error:'busy'});
  active++;try{
   const id=profileId(key);
   if(req.method==='GET'){const row=await store.get(id);return reply(res,row?200:404,row||{error:'profile-not-found'});}
   if(!String(req.headers['content-type']||'').startsWith('application/json'))return reply(res,415,{error:'content-type'});
   let p;try{p=await body(req);if(!object(p)||!['create','commit'].includes(p.action))throw Error();validateState(p.state);if(p.action==='commit'&&(!integer(p.revision,2147483646)||p.revision<1||typeof p.operation!=='string'||!OP.test(p.operation)))throw Error();}catch{return reply(res,400,{error:'invalid-save'});}
   if(p.action==='create')return reply(res,200,await store.create(id,p.state));
   const {status,...result}=await store.commit(id,p.revision,p.operation,p.state);return reply(res,status,result);
  }catch(e){console.warn('[Digimon sync] base indisponible : '+(e.code||e.name||'error'));return reply(res,503,{error:'database-unavailable'});}finally{active--;}
 };
}
module.exports={createWalletHandler,postgresStore,validateState,profileId};
