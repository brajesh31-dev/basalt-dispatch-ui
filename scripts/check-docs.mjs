import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, relative, isAbsolute } from 'node:path';

const root = process.cwd();
const docs = [];
const exports = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).exports;
const componentFolders = [...new Set(Object.entries(exports).filter(([key])=>key!=='.').map(([,value])=>dirname(value).replace(/^\.\//,'')))];
for (const folder of ['', 'docs', 'examples', ...componentFolders]) {
  for (const name of readdirSync(resolve(root, folder))) {
    if (name.endsWith('.md')) docs.push(resolve(root, folder, name));
  }
}
let checks = 0;
for (const doc of docs) {
  const text = readFileSync(doc, 'utf8').replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, '');
  for (const [,raw] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(raw) || raw.startsWith('//')) continue;
    const [path,hash] = raw.split('#');
    const dest = path ? resolve(dirname(doc), decodeURIComponent(path)) : doc;
    const inside = relative(root, dest);
    assert(!inside.startsWith('..') && !isAbsolute(inside), `${doc}: outside repo: ${raw}`);
    assert(existsSync(dest), `${doc}: missing: ${raw}`);
    if (hash && statSync(dest).isFile() && dest.endsWith('.md')) {
      const slug = x => x.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
      const actual = [...readFileSync(dest, 'utf8').matchAll(/^#{1,6} (.+)$/gm)].map(m=>slug(m[1]));
      assert(actual.includes(decodeURIComponent(hash)), `${doc}: missing heading: ${raw}`);
    }
    checks++;
  }
}
console.log(`Checked ${checks} local documentation links across ${docs.length} files.`);
