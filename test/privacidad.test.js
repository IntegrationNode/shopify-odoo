// La política de privacidad dice que la web mide visitas con Google Analytics (spec 037, FR-014, decisión de Laciel del
// 13-dic; párrafo aprobado el 19-dic), en los 8 idiomas. Lanzar `npm run build` antes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from '../herramientas/inventario.js';
import { IDIOMAS } from '../sitio/prefijo.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

test('la privacidad lleva el párrafo de la medición de la web en los 8 idiomas', () => {
  for (const l of IDIOMAS) {
    const w = JSON.parse(readFileSync(join(RAIZ, 'locales', `${l}.json`), 'utf8')).privacyPage.website;
    assert.ok(w && w.title && w.intro && w.extension && w.optOut, `${l}: faltan textos de privacyPage.website`);
    const h = readFileSync(join(RAIZ, l === 'en' ? '' : l, 'privacy.html'), 'utf8');
    for (const k of ['title', 'intro', 'extension', 'optOut']) assert.ok(h.includes(esc(w[k])), `${l}: no sale privacyPage.website.${k}`);
    assert.match(h, /id="website"/);
    assert.match(h, /tools\.google\.com\/dlpage\/gaoptout/);
  }
});
