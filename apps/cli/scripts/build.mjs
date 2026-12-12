import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const packageDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const packageJson = JSON.parse(
  readFileSync(resolve(packageDirectory, 'package.json'), 'utf8'),
);
const external = Object.keys(packageJson.dependencies ?? {}).filter(
  (dependency) => !dependency.startsWith('@forja-ai/'),
);

await build({
  entryPoints: [resolve(packageDirectory, 'src/index.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node24',
  outfile: resolve(packageDirectory, 'dist/index.js'),
  external,
  define: { __FORJA_VERSION__: JSON.stringify(packageJson.version) },
});
