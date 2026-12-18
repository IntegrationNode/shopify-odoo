// Los textos (spec 037, research R6; constitución VII): cada clave existe en los 8 idiomas. El build ya falla si una
// página usa una clave que falta en su idioma; esto cuida además que ningún idioma se quede atrás.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from '../herramientas/inventario.js';
import { IDIOMAS } from '../sitio/prefijo.js';

const claves = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? claves(v, `${p}${k}.`) : [`${p}${k}`]));
const de = (l) => new Set(claves(JSON.parse(readFileSync(join(RAIZ, 'locales', `${l}.json`), 'utf8'))));

test('las claves de texto son las mismas en los 8 idiomas', () => {
  const en = de('en');
  for (const l of IDIOMAS.filter((x) => x !== 'en')) {
    const otras = de(l);
    assert.deepEqual({ l, faltan: [...en].filter((k) => !otras.has(k)), sobran: [...otras].filter((k) => !en.has(k)) }, { l, faltan: [], sobran: [] });
  }
});
