#!/usr/bin/env node

import { Command, CommanderError } from 'commander';
import { EXIT_CODES, exitCodeForError, ForjaError } from '@forja-ai/core';
import { createLogger } from './logger.js';

declare const __FORJA_VERSION__: string;

const logger = createLogger();
const program = new Command();

program
  .name('forja')
  .description(
    'Forja AI Framework — desenvolvimento orientado a especificações',
  )
  .version(__FORJA_VERSION__)
  .showHelpAfterError();

program.configureOutput({
  writeOut: (message) => {
    process.stdout.write(message);
  },
  writeErr: (message) => {
    process.stderr.write(message);
  },
});

const versionCommand = program
  .command('version')
  .description('Exibe a versão do Forja AI Framework')
  .option('--json', 'imprime a versão como JSON');

versionCommand.action(() => {
  const { json } = versionCommand.opts<{ json?: boolean }>();
  const version = json
    ? JSON.stringify({ name: '@forja-ai/cli', version: __FORJA_VERSION__ })
    : `Forja AI ${__FORJA_VERSION__}`;

  process.stdout.write(`${version}\n`);
});

program.exitOverride();

try {
  await program.parseAsync(process.argv);
} catch (error) {
  if (error instanceof CommanderError) {
    process.exitCode = error.exitCode === 0 ? 0 : EXIT_CODES.invalidInput;
  } else if (error instanceof ForjaError) {
    logger.error(error.message, {
      code: error.code,
      details: error.details,
      hint: error.hint,
    });
    process.exitCode = exitCodeForError(error);
  } else {
    logger.error(error instanceof Error ? error.message : 'Unexpected error', {
      error,
    });
    process.exitCode = exitCodeForError(error);
  }
}
