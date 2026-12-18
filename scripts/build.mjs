import { execFileSync } from 'node:child_process';
import { access, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const input = new URL('../public/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const required = [
  'index.html',
  'field-notes.html',
  'site.css',
  'story.js',
  'reader.js',
  'assets/cover-1024.webp',
  'assets/fonts/editorial-fonts.css',
  'vendor/gsap.min.js',
  'vendor/ScrollTrigger.min.js',
  'vendor/lenis.min.js',
  'vendor/lenis.css'
];
for (const name of required) {
  await access(new URL(name, input));
}
for (const file of ['story.js', 'reader.js', '../api/reader.mjs', '../server/reader-store.mjs']) {
  execFileSync(process.execPath, ['--check', fileURLToPath(new URL(file, input))], { stdio: 'inherit' });
}
await rm(output, { recursive: true, force: true });
await cp(input, output, { recursive: true });
console.log('Built the static feature, vendor runtime, and field notes in dist/.');
