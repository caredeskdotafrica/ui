import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Release licence gate. Every published package must say "license": "MIT" and ship
// a LICENSE file with the MIT text. Private packages are skipped.

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const packagesDir = join(root, 'packages');
const failures = [];

for (const name of await readdir(packagesDir)) {
  const dir = join(packagesDir, name);
  const manifest = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8').catch(() => '{}'));
  if (!manifest.name || manifest.private) continue;
  if (manifest.license !== 'MIT') failures.push(`${manifest.name}: license is ${JSON.stringify(manifest.license)}, not "MIT"`);
  const license = await readFile(join(dir, 'LICENSE'), 'utf8').catch(() => '');
  if (!/\bMIT License\b/i.test(license)) failures.push(`${manifest.name}: LICENSE is missing or is not the MIT text`);
}

if (failures.length) throw new Error(`Publication is blocked:\n- ${failures.join('\n- ')}`);
process.stdout.write('Release licence gate passed (MIT).\n');