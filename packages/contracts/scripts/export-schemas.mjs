import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import {
  projectConfigSchema,
  workspaceManifestSchema,
} from '../dist/schemas.js';

const packageDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const schemaDirectory = resolve(packageDirectory, '../../schemas/v1');

await mkdir(schemaDirectory, { recursive: true });

for (const [fileName, schema] of [
  ['project-config.schema.json', projectConfigSchema],
  ['workspace-manifest.schema.json', workspaceManifestSchema],
]) {
  await writeFile(
    resolve(schemaDirectory, fileName),
    `${JSON.stringify(z.toJSONSchema(schema), null, 2)}\n`,
    'utf8',
  );
}
