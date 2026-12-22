// Builds the self-contained browser bundle (dsh-effort-gpt-skin/client.js) from
// the readable overlay stylesheet and the module body. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const body = fs.readFileSync(path.join(dir, 'client.body.js'), 'utf8');
const css = fs.readFileSync(path.join(dir, 'styles.css'), 'utf8');
if (!body.includes('__DSH_EFFORT_GPT_SKIN_CSS__')) throw new Error('CSS marker missing in client.body.js');
const out = 'window.__DSH_EFFORT_GPT_SKIN_CSS__ = ' + JSON.stringify(css) + ';\n' + body;
fs.writeFileSync(path.join(dir, 'client.js'), out, 'utf8');
console.log('client.js written:', out.length, 'chars');
