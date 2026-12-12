import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import {
  basename,
  dirname,
  extname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from 'node:path';
import { fileURLToPath } from 'node:url';

const packageDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const repositoryRoot = resolve(packageDirectory, '../..');
const temporaryRoot = resolve(repositoryRoot, '.tmp');
const pnpmExecutable = process.env.npm_execpath;

if (!pnpmExecutable) {
  throw new Error(
    'Execute este smoke test via pnpm para disponibilizar npm_execpath.',
  );
}

const pnpmIsJavaScript = ['.cjs', '.js', '.mjs'].includes(
  extname(pnpmExecutable).toLowerCase(),
);
const pnpmCommand = pnpmIsJavaScript ? process.execPath : pnpmExecutable;
const pnpmPrefix = pnpmIsJavaScript ? [pnpmExecutable] : [];

function runPnpm(args, cwd) {
  const result = spawnSync(pnpmCommand, [...pnpmPrefix, ...args], {
    cwd,
    encoding: 'utf8',
    windowsHide: true,
  });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      [
        'pnpm ' + args.join(' ') + ' exited with status ' + result.status,
        result.stdout.trim(),
        result.stderr.trim(),
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }

  return result.stdout;
}

function assertContained(parent, target) {
  const pathFromParent = relative(parent, target);
  if (
    pathFromParent === '' ||
    pathFromParent === '..' ||
    pathFromParent.startsWith('..' + sep) ||
    isAbsolute(pathFromParent)
  ) {
    throw new Error(
      'Caminho temporário fora do diretório permitido: ' + target,
    );
  }
}

mkdirSync(temporaryRoot, { recursive: true });
const smokeRoot = mkdtempSync(join(temporaryRoot, 'forja-cli-pack-'));
assertContained(temporaryRoot, smokeRoot);

try {
  const packDirectory = join(smokeRoot, 'pack');
  const installDirectory = join(smokeRoot, 'install');
  mkdirSync(packDirectory);
  mkdirSync(installDirectory);
  writeFileSync(
    join(installDirectory, 'package.json'),
    JSON.stringify(
      { name: 'forja-cli-pack-smoke', private: true, version: '0.0.0' },
      null,
      2,
    ),
  );
  writeFileSync(
    join(installDirectory, 'pnpm-workspace.yaml'),
    'packages: []\n',
  );

  runPnpm(['pack', '--pack-destination', packDirectory], packageDirectory);
  const packageManifest = JSON.parse(
    readFileSync(join(packageDirectory, 'package.json'), 'utf8'),
  );
  const packageVersion = packageManifest.version;
  const packageFileName = packageManifest.name
    .replace(/^@/, '')
    .replaceAll('/', '-');
  const tarball = resolve(
    packDirectory,
    packageFileName + '-' + packageVersion + '.tgz',
  );
  if (!existsSync(tarball)) {
    throw new Error('Tarball esperado não foi gerado: ' + tarball);
  }

  runPnpm(
    [
      '--dir',
      installDirectory,
      'add',
      '--ignore-scripts',
      '--registry=https://registry.npmjs.org/',
      tarball,
    ],
    repositoryRoot,
  );

  const installedPackage = JSON.parse(
    readFileSync(
      join(
        installDirectory,
        'node_modules',
        '@forja-ai',
        'cli',
        'package.json',
      ),
      'utf8',
    ),
  );
  if (installedPackage.bin?.forja !== './dist/index.js') {
    throw new Error(
      'O tarball instalado não declara o executável forja esperado.',
    );
  }

  const binDirectory = join(installDirectory, 'node_modules', '.bin');
  const binNames =
    process.platform === 'win32'
      ? ['forja.cmd', 'forja.ps1', 'forja']
      : ['forja'];
  if (!binNames.some((binName) => existsSync(join(binDirectory, binName)))) {
    throw new Error('A instalação não criou o shim executável do bin forja.');
  }

  const helpOutput = runPnpm(
    ['--dir', installDirectory, 'exec', 'forja', '--help'],
    repositoryRoot,
  );
  if (!helpOutput.includes('Usage: forja')) {
    throw new Error('O comando forja --help não retornou o uso esperado.');
  }

  const versionOutput = runPnpm(
    ['--dir', installDirectory, 'exec', 'forja', '--version'],
    repositoryRoot,
  ).trim();
  if (versionOutput !== installedPackage.version) {
    throw new Error(
      'Versão do bin instalada diverge do pacote: ' + versionOutput,
    );
  }

  process.stdout.write(
    'PASS tarball ' +
      basename(tarball) +
      '; instalação limpa; bin forja --help e --version ' +
      versionOutput +
      '\n',
  );
} finally {
  assertContained(temporaryRoot, smokeRoot);
  rmSync(smokeRoot, { recursive: true, force: true });
}
