/** pnpm prepare — facultatif en dehors d'un depot Git, multiplateforme. */
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function prepare(project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'),
                        exec = spawnSync, log = console) {
  if (!existsSync(path.join(project, '.git'))) {
    log.log('[prepare] Archive du jeu : aucun depot Git ; hooks ignores.');
    return 0;
  }
  const result = exec('git', ['config', 'core.hooksPath', '.githooks'], {
    cwd: project, stdio: 'inherit', shell: false,
  });
  if (result.error || result.status !== 0) {
    log.log('[prepare] Hooks Git non disponibles ; installation poursuivie.');
  }
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = prepare();
}
