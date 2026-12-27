import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const metaPath = path.join(root, 'src', 'userscript.meta.js');
const entryPath = path.join(root, 'src', 'main.ts');
const outPath = path.join(root, 'soul-plus-next.user.js');
const tmpOut = path.join(root, 'node_modules', '.cache', 'soul-plus-next.bundle.js');

const releaseChannel = process.env.SOULPLUS_RELEASE_CHANNEL === 'pre' ? 'pre' : 'stable';
const stableUrl = releaseChannel === 'pre'
  ? 'https://github.com/jiozhaoyue/soul-plus-next/releases/download/pre/soul-plus-next.user.js'
  : 'https://github.com/jiozhaoyue/soul-plus-next/releases/latest/download/soul-plus-next.user.js';
const meta = fs.readFileSync(metaPath, 'utf8')
  .trimEnd()
  .replace(/^(\/\/ @(?:updateURL|downloadURL)\s+).*$/gm, `$1${stableUrl}`);

await build({
  entryPoints: [entryPath],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome100', 'firefox100', 'safari15'],
  outfile: tmpOut,
  minify: false,
  legalComments: 'none',
  loader: { '.css': 'text' },
  logLevel: 'info',
});

const bundle = fs.readFileSync(tmpOut, 'utf8');
const output = meta + '\n\n' + bundle;
fs.writeFileSync(outPath, output, { encoding: 'utf8' });
console.log(`Built ${path.relative(root, outPath)} (${Buffer.byteLength(output)} bytes)`);
