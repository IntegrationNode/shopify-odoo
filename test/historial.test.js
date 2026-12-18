// El historial sale de datos/historial.json (spec 037, research R9, FR-009): cada versión de main, con su fecha y
// cada cambio (nombre y descripción) en los 8 idiomas, y nada más. Lanzar `npm run build` antes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from '../herramientas/inventario.js';
import { IDIOMAS } from '../sitio/prefijo.js';
import { leerHistorial } from '../paginas/changelog.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const dicc = (l) => JSON.parse(readFileSync(join(RAIZ, 'locales', `${l}.json`), 'utf8')).changelogPage;

test('el historial pinta cada versión, su fecha y sus cambios en los 8 idiomas', () => {
  const versiones = leerHistorial(RAIZ);
  // Las de main (7: de la v1.0.0 a la v1.3.1; la v1.3.2 entra con el rebase sobre la 036) y la más nueva primero.
  assert.ok(versiones.length >= 7);
  const num = (v) => v.version.split('.').map(Number).reduce((a, n) => a * 100 + n, 0);
  assert.deepEqual(versiones.map(num), [...versiones.map(num)].sort((a, b) => b - a));
  const errores = [];
  for (const l of IDIOMAS) {
    const pagina = readFileSync(join(RAIZ, l === 'en' ? '' : l, 'changelog.html'), 'utf8');
    const c = dicc(l);
    for (const v of versiones) {
      const textos = [c[v.clave].date, ...v.secciones.flatMap((s) => [c.sections[s.tipo], ...s.cambios.flatMap((x) => [x.nombre && c[v.clave][x.nombre], x.descripcion && c[v.clave][x.descripcion]])])].filter(Boolean);
      for (const tx of textos) if (!pagina.includes(esc(tx).replace(/ ·/g, ' ·'))) errores.push(`${l} ${v.version}: falta «${tx.slice(0, 50)}»`);
    }
    if (!pagina.includes(esc(c.comingSoon.text))) errores.push(`${l}: falta «próximamente»`);
  }
  assert.deepEqual(errores, []);
});

test('cada clave de versión de locales/ está en el historial (ninguna versión se pierde)', () => {
  const claves = new Set(leerHistorial(RAIZ).map((v) => v.clave));
  const enLocales = Object.keys(dicc('en')).filter((k) => /^v\d+$/.test(k));
  assert.deepEqual(enLocales.filter((k) => !claves.has(k)), []);
});
