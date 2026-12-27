import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cssRoot } from '@caredesk/tokens';

// dist/styles.css = every token as a CSS variable, then the component styles.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const components = await readFile(join(root, 'src', 'styles.css'), 'utf8');
await mkdir(join(root, 'dist'), { recursive: true });
await writeFile(join(root, 'dist', 'styles.css'), `${cssRoot()}\n${components}`);
process.stdout.write('Wrote dist/styles.css\n');