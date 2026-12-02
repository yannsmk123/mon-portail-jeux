import {readFileSync, realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const manifest = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
let failures = 0;
for (const name of Object.keys(manifest.dependencies || {})) {
  try {
    const resolved = realpathSync(fileURLToPath(import.meta.resolve(name)));
    if (name === '@aegis/shared') {
      const expected = realpathSync(fileURLToPath(new URL('../../packages/shared/dist/index.js', import.meta.url)));
      if (resolved !== expected) throw new Error('Lien workspace incorrect : ' + resolved);
    }
    console.log('[V31.2] OK', name);
  } catch (error) {
    failures++;
    console.error('[V31.2] ECHEC', name, error.message);
  }
}
if (failures) process.exitCode = 1;
else console.log('[V31.2] Toutes les dependances directes sont resolues');
