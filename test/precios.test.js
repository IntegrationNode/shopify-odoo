// Precios (spec 037, FR-007, research R5 y R8): los importes de hoy en cada modo y en los 8 idiomas, el modo mensual
// marcado de partida (sin JavaScript se ven los mensuales: el selector es CSS), la región que anuncia el periodo y un
// solo botón a la tienda por tabla de planes. Lanzar `npm run build` antes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { RAIZ } from '../herramientas/inventario.js';
import { IDIOMAS } from '../sitio/prefijo.js';
import { PLANES } from '../sitio/planes.js';

const pagina = (l, f) => readFileSync(join(RAIZ, l === 'en' ? '' : l, f), 'utf8');
// Los importes de main, tal como los escribía src/pricing.html (data-monthly / data-annual).
const DE_MAIN = [...execFileSync('git', ['show', 'main:src/pricing.html'], { cwd: RAIZ }).toString().matchAll(/data-monthly="\$(\d+)" data-annual="\$(\d+)"/g)].map(([, m, a]) => [Number(m), Number(a)]);

test('los importes de los planes son los de main', () => {
  assert.deepEqual(PLANES.map((p) => [p.mensual, p.anual]), DE_MAIN);
  for (const p of PLANES) assert.equal(p.anterior, p.mensual * 12, `${p.id}: el anterior del anual es 12 × el mensual`);
});

test('Precios pinta en los 8 idiomas el mensual y el anual de cada plan, con el mensual de partida', () => {
  for (const l of IDIOMAS) {
    const h = pagina(l, 'pricing.html');
    const mensuales = [...h.matchAll(/relevo__mensual"><div class="cifra-fila"><span class="tramos__importe"><b[^>]*>\$(\d+)/g)].map((m) => Number(m[1]));
    const anuales = [...h.matchAll(/relevo__anual"><div class="cifra-fila"><span class="tramos__importe"><s[^>]*>.*?<\/span>\$(\d+)<\/s><b[^>]*>\$(\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    assert.deepEqual(mensuales, PLANES.map((p) => p.mensual), `${l}: mensuales`);
    assert.deepEqual(anuales, PLANES.map((p) => [p.anterior, p.anual]), `${l}: anuales`);
    assert.match(h, /value="mensual" checked/, `${l}: el mensual no es el de partida`);
    assert.match(h, /role="status" aria-live="polite"/, `${l}: falta la región que anuncia el periodo`);
    assert.doesNotMatch(h, /aria-label=""/, `${l}: hay una etiqueta vacía`);
  }
});

test('la portada pinta los importes mensuales de hoy', () => {
  for (const l of IDIOMAS) {
    const h = pagina(l, 'index.html');
    const i = h.indexOf('id="precios"');
    const cifras = [...h.slice(i, i + 8000).matchAll(/tramos__cifra[^>]*>\$(\d+)/g)].map((m) => Number(m[1]));
    assert.deepEqual(cifras, PLANES.map((p) => p.mensual), `${l}: portada`);
  }
});
