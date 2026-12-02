import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveSharedDependency } from '../../packages/shared/check-render-dependencies.mjs';
const api=path.dirname(fileURLToPath(import.meta.url));
const shared=path.resolve(api,'../../packages/shared');
export function verifyDependencies(){
  const actual=fileURLToPath(import.meta.resolve('@aegis/shared'));
  if(fs.realpathSync(actual)!==fs.realpathSync(path.join(shared,'dist/index.js')))throw Error('@aegis/shared ne pointe pas vers le paquet du jeu');
  for(const [dir,resolve] of [[api,s=>import.meta.resolve(s)],[shared,resolveSharedDependency]]){
    const pkg=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'));
    for(const dep of Object.keys(pkg.dependencies||{})){
      const target=resolve(dep);const file=target.startsWith('file:')?fileURLToPath(target):target;
      if(!fs.existsSync(file))throw Error('Dependance introuvable : '+dep+' -> '+file);
      console.log('[V31.3] OK '+pkg.name+' : '+dep);
    }
  }
  const gameState=fileURLToPath(import.meta.resolve('@aegis/shared/schema/GameState'));
  if(!fs.existsSync(gameState))throw Error('Schema GameState introuvable');
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))verifyDependencies();
