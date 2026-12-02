// Encrypts the World Bank case study body with the case password.
// Usage: npm run lock   (password from $LOCK_PASSWORD or private/password.txt)
// Output: src/data/locked/world-bank.json (safe to commit: AES-GCM ciphertext only).
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const ITER = 310000;
const OUT = '.lock-build';
const password = (process.env.LOCK_PASSWORD || (existsSync('private/password.txt') ? readFileSync('private/password.txt', 'utf8') : '')).trim();
if (!password) throw new Error('No password. Set LOCK_PASSWORD or create private/password.txt');
if (!existsSync('src/private/WorldBankBody.astro')) throw new Error('src/private/WorldBankBody.astro is missing');

rmSync(OUT, { recursive: true, force: true });
execSync(`npx astro build --outDir ${OUT}`, { stdio: 'inherit', env: { ...process.env, LOCK_EXPORT: '1' } });

const page = readFileSync(`${OUT}/work/world-bank/index.html`, 'utf8');
const m = page.match(/<template data-lock-start><\/template>([\s\S]*)<template data-lock-end><\/template>/);
if (!m) throw new Error('Lock markers not found in exported page');

// Inline the private screenshots so they only exist inside the ciphertext.
const html = m[1].replace(/\/img\/worldbank\/([\w-]+)\.webp/g, (src, name) => {
  if (name === 'hero') return src; // hero stays public: it is on the home card
  return 'data:image/webp;base64,' + readFileSync(`public/img/worldbank/${name}.webp`).toString('base64');
});

const enc = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(html)));
const b64 = (u) => Buffer.from(u).toString('base64');

writeFileSync('src/data/locked/world-bank.json', JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(data) }) + '\n');
rmSync(OUT, { recursive: true, force: true });
console.log(`Locked world-bank: ${(html.length / 1024).toFixed(0)} KB of HTML encrypted.`);
