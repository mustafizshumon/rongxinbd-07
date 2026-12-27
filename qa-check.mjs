import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = path.dirname(fileURLToPath(import.meta.url));
const fail = (msg) => { console.error(`FAIL: ${msg}`); process.exitCode = 1; };
const pass = (msg) => console.log(`PASS: ${msg}`);
const files = fs.readdirSync(root, { withFileTypes: true });
if (files.some(x => x.isDirectory())) fail('Flat root contains a subfolder'); else pass(`Flat root (${files.length} entries)`);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const ref of [...html.matchAll(/(?:src|href)=["']\.\/([^"']+)["']/g)].map(x => x[1])) {
  const local = ref.split(/[?#]/)[0];
  if (!fs.existsSync(path.join(root, local))) fail(`HTML reference missing: ${local}`);
}
pass('HTML local references');
for (const f of files.filter(x => x.isFile() && x.name.endsWith('.js'))) {
  try { execFileSync(process.execPath, ['--check', path.join(root, f.name)], { stdio: 'pipe' }); }
  catch { fail(`JavaScript syntax: ${f.name}`); }
}
pass('JavaScript syntax');
for (const f of files.filter(x => x.isFile() && x.name.endsWith('.json'))) {
  try { JSON.parse(fs.readFileSync(path.join(root, f.name), 'utf8')); }
  catch { fail(`JSON parse: ${f.name}`); }
}
pass('JSON parsing');
const required = ['index.html','tailwind.css','runtime.js','boot.js','legacy-app.js','images.js','data.js','favicon.ico','favicon-16.png','favicon-32.png','favicon-512.png','apple-touch-icon.png','navigation.json','product-categories.json'];
for (const f of required) if (!fs.existsSync(path.join(root, f))) fail(`Required root file missing: ${f}`);
pass('Required deployment files');
const imageRegistry = fs.readFileSync(path.join(root,'images.js'),'utf8');
const registryEntries = [...imageRegistry.matchAll(/\b([A-Za-z][A-Za-z0-9]+):\s*\{\s*file:\s*"([^"]+)"\s*,\s*fallback:\s*"([^"]+)"/g)];
if (!registryEntries.length) fail('Image registry could not be parsed');
for (const [, key, file, fallback] of registryEntries) {
  if (!fs.existsSync(path.join(root,file))) fail(`Image missing (${key}): ${file}`);
  if (!fs.existsSync(path.join(root,fallback.replace(/^\.\//,'')))) fail(`Image fallback missing (${key}): ${fallback}`);
}
pass(`Local image registry and fallbacks (${registryEntries.length} mappings)`);
if (!html.includes('rel="canonical"') || !html.includes('name="description"')) fail('SEO canonical/description missing'); else pass('SEO canonical and meta description');
if (!html.includes('favicon.ico?v=5.3.5')) fail('Favicon cache version mismatch'); else pass('Favicon cache version');
if (process.exitCode) console.error('QA RESULT: FAIL'); else console.log('QA RESULT: PASS (static checks only; live hosting/browser checks are separate)');
