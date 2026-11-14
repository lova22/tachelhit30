// db/dict-es/batch-NNN.txt ("id|spanish" per line) -> batch-NNN.json
import fs from 'node:fs'; import path from 'node:path';
const dir = 'db/dict-es';
for (const f of fs.readdirSync(dir).filter(f => /^batch-\d+\.txt$/.test(f))) {
  const o = {};
  for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
    const i = line.indexOf('|'); if (i < 1) continue;
    const id = line.slice(0, i).trim(), t = line.slice(i + 1).trim();
    if (/^\d+$/.test(id) && t) o[id] = t;
  }
  fs.writeFileSync(path.join(dir, f.replace('.txt', '.json')), JSON.stringify(o));
  console.log(f, Object.keys(o).length);
}
