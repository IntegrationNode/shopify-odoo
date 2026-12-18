// Lo que no se ve y no puede cambiar (spec 037, contracts/pagina-shopify.md y formulario-y-medicion.md), comparado
// con el inventario grabado del main local (test/inventario/). Se mira lo publicado en la raíz, que es lo que sirve
// GitHub Pages: lanzar `npm run build` antes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, RUTAS, ficherosDe, ficheroDe, inventarioDe, sitemap } from '../herramientas/inventario.js';

// Las rutas ya migradas al diseño nuevo (fases 5 a 9): en las demás, los destinos, los formularios y las anclas aún
// no pueden coincidir (el esqueleto solo lleva el marco).
export const MIGRADAS = new Set(['privacy.html', 'pricing.html', 'index.html', 'changelog.html', 'user-guide.html', 'blog.html', 'blog/odoo-shopify-order-totals-dont-match.html']);
const pendiente = (ruta) => !MIGRADAS.has(ruta);

const inventario = (ruta) => JSON.parse(readFileSync(ficheroDe(ruta), 'utf8'));

// Un cambio buscado vale para la ruta entera (texto con el motivo) o solo para unos idiomas ({ idiomas, motivo }).
// La clave es un campo del <head> (`ga4`) o un campo dentro de un grupo (`og.og:url`).
const buscado = (cambios, campo, idioma) => {
  const c = (cambios || {})[campo];
  return !!c && (typeof c === 'string' || c.idiomas.includes(idioma));
};
const GRUPOS = ['og', 'twitter', 'article'];

test('1. el <head> de cada página e idioma es el del inventario, salvo los cambios buscados', () => {
  const errores = [];
  for (const ruta of Object.keys(RUTAS)) {
    const inv = inventario(ruta);
    const hoy = inventarioDe(RAIZ, ruta);
    for (const [idioma, { head }] of Object.entries(inv.idiomas)) {
      const nuevo = hoy.idiomas[idioma]?.head;
      if (!nuevo) { errores.push(`${ruta} ${idioma}: no publicada`); continue; }
      for (const campo of Object.keys(head)) {
        if (buscado(inv.cambiosBuscados, campo, idioma)) continue;
        if (GRUPOS.includes(campo)) {
          const claves = new Set([...Object.keys(head[campo]), ...Object.keys(nuevo[campo])]);
          for (const k of claves) {
            if (buscado(inv.cambiosBuscados, `${campo}.${k}`, idioma)) continue;
            if (head[campo][k] !== nuevo[campo][k]) errores.push(`${ruta} ${idioma} ${k}: ${JSON.stringify(head[campo][k])} → ${JSON.stringify(nuevo[campo][k])}`);
          }
        } else if (JSON.stringify(head[campo]) !== JSON.stringify(nuevo[campo])) {
          errores.push(`${ruta} ${idioma} ${campo}: ${JSON.stringify(head[campo]).slice(0, 160)} → ${JSON.stringify(nuevo[campo]).slice(0, 160)}`);
        }
      }
    }
  }
  assert.deepEqual(errores, []);
});

test('2. los cambios buscados del <head> son los anotados: GA4 del dominio, sin Ahrefs, canonical propio', () => {
  const errores = [];
  for (const ruta of Object.keys(RUTAS)) {
    const hoy = inventarioDe(RAIZ, ruta);
    for (const [idioma, { head }] of Object.entries(hoy.idiomas)) {
      if (head.ga4 !== 'G-0YPS5MV3D6') errores.push(`${ruta} ${idioma}: GA4 ${head.ga4}`);
      if (head.ahrefs !== null) errores.push(`${ruta} ${idioma}: Ahrefs`);
      if (head.verificacion !== null) errores.push(`${ruta} ${idioma}: verificación ${head.verificacion}`);
      const propia = `https://integrationnode.com/shopify-odoo/${idioma === 'en' ? '' : `${idioma}/`}${ruta.replace(/index\.html$/, '')}`;
      if (head.canonical !== propia) errores.push(`${ruta} ${idioma}: canonical ${head.canonical}`);
      if (head.og['og:url'] !== propia) errores.push(`${ruta} ${idioma}: og:url ${head.og['og:url']}`);
    }
  }
  assert.deepEqual(errores, []);
});

// El marco del sistema (como en Gmail y el hub) enlaza las otras webs del dominio en el idioma de la página y pone el
// selector de idioma con la misma página en los demás idiomas. Para comparar con main, los dos lados se llevan a la
// misma forma: la misma página en otro idioma no cuenta, y lo localizado se compara con su versión de main
// (`/es/services/` ↔ `/services/`, `/gmail-odoo/es/` ↔ `/gmail-odoo/`, `/shopify-odoo/` ↔ `/shopify-odoo/es/`).
const IDS = 'es|fr|de|it|pt|nl|pl';
export function canon(d, idioma, ruta) {
  const pagina = ruta.replace(/index\.html$/, '');
  if (new RegExp(`^/shopify-odoo/(?:(?:${IDS})/)?${pagina.replace(/[.]/g, '\\.')}$`).test(d)) return null;
  if (idioma === 'en') return d;
  if (d === '/shopify-odoo/') return `/shopify-odoo/${idioma}/`;
  return d.replace(new RegExp(`^/${idioma}/`), '/').replace(new RegExp(`^/gmail-odoo/${idioma}/`), '/gmail-odoo/');
}

test('3. cada destino de main sigue enlazado (con sus utm_* y ?src=), salvo los retirados anotados', (t) => {
  const errores = [];
  for (const ruta of Object.keys(RUTAS)) {
    if (pendiente(ruta)) { t.diagnostic(`${ruta}: pendiente de migrar`); continue; }
    const inv = inventario(ruta);
    const hoy = inventarioDe(RAIZ, ruta);
    for (const [idioma, { destinos: deMain }] of Object.entries(inv.idiomas)) {
      const forma = (ds) => [...new Set(ds.map((d) => canon(d, idioma, ruta)).filter(Boolean))];
      const destinos = forma(deMain);
      const nuevos = new Set(forma(hoy.idiomas[idioma].destinos));
      for (const d of destinos) if (!nuevos.has(d) && !inv.destinosRetirados.includes(d)) errores.push(`${ruta} ${idioma}: falta ${d}`);
      for (const d of nuevos) if (!destinos.includes(d) && !inv.destinosNuevos.some((n) => d === n || d.startsWith(n))) errores.push(`${ruta} ${idioma}: sobra ${d} (si es buscado, a destinosNuevos)`);
    }
  }
  assert.deepEqual(errores, []);
});

test('4. los formularios envían los mismos campos y valores que en main, y las anclas siguen', (t) => {
  const errores = [];
  for (const ruta of Object.keys(RUTAS)) {
    if (pendiente(ruta)) { t.diagnostic(`${ruta}: pendiente de migrar`); continue; }
    const inv = inventario(ruta);
    const hoy = inventarioDe(RAIZ, ruta);
    for (const [idioma, { formularios, anclas }] of Object.entries(inv.idiomas)) {
      // El señuelo (botcheck) es el de main: casilla oculta, vacía. El paquete la pinta como checkbox sin valor.
      const norm = (fs) => fs.map((f) => ({ ...f, campos: f.campos.map((c) => (c.startsWith('botcheck ') ? 'botcheck' : c)) }));
      if (JSON.stringify(norm(formularios)) !== JSON.stringify(norm(hoy.idiomas[idioma].formularios))) {
        errores.push(`${ruta} ${idioma}: ${JSON.stringify(formularios)} → ${JSON.stringify(hoy.idiomas[idioma].formularios)}`);
      }
      const nuevas = new Set(hoy.idiomas[idioma].anclas);
      for (const a of anclas) if (!nuevas.has(a)) errores.push(`${ruta} ${idioma}: falta el ancla #${a}`);
    }
  }
  assert.deepEqual(errores, []);
});

test('5. las 56 páginas y el sitemap (sin lastmod) son los del inventario', () => {
  const sitio = JSON.parse(readFileSync(join(RAIZ, 'test', 'inventario', '_sitio.json'), 'utf8'));
  assert.equal(ficherosDe().length, sitio.paginas);
  for (const { fichero } of ficherosDe()) assert.ok(existsSync(join(RAIZ, fichero)), `falta ${fichero}`);
  assert.deepEqual(sitemap(RAIZ), sitio.sitemap);
});

test('6. lo que no es del build sigue en la raíz tras publicar', () => {
  for (const f of ['robots.txt', 'favicon.png', 'assets/og-image.png', 'assets/data/cws-stats.json']) {
    assert.ok(existsSync(join(RAIZ, f)), `falta ${f}`);
  }
  const salida = JSON.parse(readFileSync(join(RAIZ, '.salida.json'), 'utf8'));
  for (const f of ['robots.txt', 'favicon.png']) assert.ok(!salida.includes(f), `${f} no puede ser salida del build`);
});
