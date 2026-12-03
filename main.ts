import fs from 'node:fs';
import path from 'node:path';
const entry = `eunoia`;
const out = process.env.OUTPUT_DIR ? path.join(process.env.OUTPUT_DIR, 'entry.txt') : '/output/entry.txt';
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, entry);
