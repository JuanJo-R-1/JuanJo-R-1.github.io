import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const collections = ['proyectos', 'bitacora', 'capitulos'];
const problems = [];

for (const c of collections) {
  const base = join('src', 'content', c);
  for (const [from, to] of [['es', 'en'], ['en', 'es']]) {
    const dir = join(base, from);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      if (!existsSync(join(base, to, file))) problems.push(`${c}/${from}/${file} → falta ${c}/${to}/${file}`);
    }
  }
}

const es = JSON.parse((await import('node:fs')).readFileSync('src/i18n/es.json', 'utf8'));
const en = JSON.parse((await import('node:fs')).readFileSync('src/i18n/en.json', 'utf8'));
const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
const kes = new Set(keys(es)), ken = new Set(keys(en));
for (const k of kes) if (!ken.has(k)) problems.push(`i18n: falta "${k}" en en.json`);
for (const k of ken) if (!kes.has(k)) problems.push(`i18n: falta "${k}" en es.json`);

if (problems.length) {
  console.warn(`\n⚠ Traducciones pendientes (${problems.length}):\n  - ` + problems.join('\n  - ') + '\n');
} else {
  console.log('✓ Todo está traducido.');
}
