// Inventario de lo que no se ve y no puede cambiar al pasar la web de Shopify al build propio y al diseño nuevo
// (spec 037, research R1): el <head> de cada página e idioma (SEO, medición, verificación, article:*, JSON-LD), los
// destinos de sus enlaces (con sus utm_* y ?src=), los campos de sus formularios y los ids que pueden ser ancla desde
// fuera. `node herramientas/inventario.js [ref]` lo saca de `ref` (por defecto el `main` LOCAL, que va por delante de
// origin/main: lleva el historial de la v1.3.1) con `git archive` y lo escribe en test/inventario/;
// test/invariantes.test.js lo vuelve a sacar del build y lo compara. Es el del hub (spec 124) con la cabeza de la web
// de Gmail.
import { readFileSync, writeFileSync, mkdirSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { leer, buscar, attr, recorrer } from '@integrationnode/ui/arnes/comparar/normalizar.js';

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DIR = join(RAIZ, 'test', 'inventario');
export const ORIGEN = 'https://integrationnode.com';
export const BASE = '/shopify-odoo/';
export const IDIOMAS_CARPETA = ['es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];
// Las 56 páginas de la web (research R1): siete rutas en los 8 idiomas. La desinstalación de la 036 entra al rebasar
// (fase 8), solo en inglés.
export const RUTAS = {
  'index.html': 'todos',
  'pricing.html': 'todos',
  'blog.html': 'todos',
  'blog/odoo-shopify-order-totals-dont-match.html': 'todos',
  'changelog.html': 'todos',
  'privacy.html': 'todos',
  'user-guide.html': 'todos',
};
export const ficherosDe = (rutas = RUTAS) => Object.entries(rutas).flatMap(([ruta, idiomas]) => [
  ['en', ruta],
  ...(idiomas === 'todos' ? IDIOMAS_CARPETA.map((l) => [l, `${l}/${ruta}`]) : []),
].map(([idioma, fichero]) => ({ ruta, idioma, fichero })));

const texto = (n) => [...recorrer(n)].filter((x) => x.nodeName === '#text').map((x) => x.value).join('').trim();
const ordenado = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
const urlDePagina = (fichero) => `${ORIGEN}${BASE}${fichero.replace(/index\.html$/, '')}`;

/** El <head> que importa de una página. */
export function cabeza(html) {
  const doc = leer(html);
  const metas = buscar(doc, (n) => n.tagName === 'meta');
  const grupo = (prefijo, clave) => ordenado(Object.fromEntries(metas
    .filter((m) => (attr(m, clave) || '').startsWith(`${prefijo}:`))
    .map((m) => [attr(m, clave), attr(m, 'content')])));
  const meta = (nombre) => metas.find((m) => attr(m, 'name') === nombre)?.attrs.find((a) => a.name === 'content')?.value ?? null;
  const enlaces = buscar(doc, (n) => n.tagName === 'link');
  const scripts = buscar(doc, (n) => n.tagName === 'script');
  const ga4 = scripts.map((s) => attr(s, 'src') || '').find((s) => s.includes('googletagmanager.com/gtag/js'));
  return {
    titulo: texto(buscar(doc, (n) => n.tagName === 'title')[0] || { childNodes: [] }) || null,
    descripcion: meta('description'),
    robots: meta('robots'),
    verificacion: meta('google-site-verification'),
    canonical: attr(enlaces.find((l) => attr(l, 'rel') === 'canonical') || {}, 'href') ?? null,
    hreflang: ordenado(Object.fromEntries(enlaces.filter((l) => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang'))
      .map((l) => [attr(l, 'hreflang'), attr(l, 'href')]))),
    og: grupo('og', 'property'),
    twitter: grupo('twitter', 'name'),
    article: grupo('article', 'property'),
    ga4: ga4 ? new URL(ga4).searchParams.get('id') : null,
    ahrefs: attr(scripts.find((s) => (attr(s, 'src') || '').includes('analytics.ahrefs.com')) || {}, 'data-key') ?? null,
    jsonld: scripts.filter((s) => attr(s, 'type') === 'application/ld+json').map((s) => JSON.parse(texto(s))),
  };
}

/**
 * Los destinos de los enlaces de una página, sin repetir y ordenados: los del dominio como ruta y consulta (absolutas
 * y relativas dan lo mismo; `x/index.html` como `x/`), los de fuera como host y ruta; de la tienda, también sus UTM.
 * Las anclas de la propia página (#…), los mailto: y los enlaces a sí misma sin consulta no cuentan.
 */
export function destinos(html, fichero) {
  const base = urlDePagina(fichero);
  const set = new Set();
  for (const a of buscar(leer(html), (n) => n.tagName === 'a')) {
    const href = attr(a, 'href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('javascript:')) continue;
    let u;
    try { u = new URL(href, base); } catch { continue; }
    if (u.origin === ORIGEN) {
      const ruta = u.pathname.replace(/index\.html$/, '');
      if (ruta === new URL(base).pathname && !u.search) continue;
      set.add(`${ruta}${u.search}`);
    } else if (u.hostname === 'chromewebstore.google.com') {
      const q = u.searchParams;
      set.add(`${u.hostname}${u.pathname.replace(/\/$/, '')} ${['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map((k) => q.get(k) ?? '-').join('/')}`);
    } else {
      set.add(`${u.hostname}${u.pathname}`);
    }
  }
  return [...set].sort();
}

/** Los formularios: destino, método y campos (nombre, tipo, valor de los ocultos y de las opciones). */
export function formularios(html) {
  return buscar(leer(html), (n) => n.tagName === 'form').map((f) => ({
    action: attr(f, 'action') ?? null,
    method: (attr(f, 'method') || 'get').toLowerCase(),
    campos: buscar(f, (n) => ['input', 'textarea', 'select'].includes(n.tagName) && attr(n, 'name'))
      .map((n) => {
        const tipo = n.tagName === 'input' ? (attr(n, 'type') || 'text') : n.tagName;
        const conValor = ['hidden', 'radio', 'checkbox'].includes(tipo);
        return `${attr(n, 'name')} ${tipo}${conValor ? `=${attr(n, 'value') ?? ''}` : ''}`;
      })
      .sort(),
  }));
}

// Los ids que pueden ser ancla desde fuera (research R1): las secciones de la guía, el formulario y #features.
const ANCLAS = (html) => buscar(leer(html), (n) => attr(n, 'id')
  && (n.tagName === 'section' || ['report-connector', 'features'].includes(attr(n, 'id'))))
  .map((n) => attr(n, 'id')).sort();

/** El inventario de una ruta: por idioma, su <head>, sus destinos, sus formularios y sus anclas. */
export function inventarioDe(raiz, ruta, rutas = RUTAS) {
  const idiomas = {};
  for (const { idioma, fichero } of ficherosDe(rutas).filter((f) => f.ruta === ruta)) {
    const html = readFileSync(join(raiz, fichero), 'utf8');
    idiomas[idioma] = { head: cabeza(html), destinos: destinos(html, fichero), formularios: formularios(html), anclas: ANCLAS(html) };
  }
  return { ruta, idiomas: ordenado(idiomas), destinosNuevos: [], destinosRetirados: [], cambiosBuscados: {} };
}

export const ficheroDe = (ruta) => join(DIR, `${ruta.replace(/\.html$/, '').replace(/\//g, '__')}.json`);

/** El sitemap sin lastmod: cada <loc> con sus alternativas, su prioridad y su frecuencia. */
export function sitemap(raiz) {
  const xml = readFileSync(join(raiz, 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => ({
    loc: u.match(/<loc>([^<]+)<\/loc>/)[1].trim(),
    alternos: [...u.matchAll(/hreflang="([^"]+)"\s+href="([^"]+)"/g)].map(([, l, h]) => `${l} ${h}`).sort(),
    prioridad: u.match(/<priority>([^<]*)<\/priority>/)?.[1]?.trim() ?? null,
    frecuencia: u.match(/<changefreq>([^<]*)<\/changefreq>/)?.[1]?.trim() ?? null,
  })).sort((a, b) => a.loc.localeCompare(b.loc));
}

/** Una copia de `ref` en una carpeta temporal (git archive): el inventario se saca de lo publicado en esa versión. */
function extraer(ref) {
  const dir = mkdtempSync(join(tmpdir(), 'shopify-inventario-'));
  execFileSync('sh', ['-c', `git archive ${ref} | tar -x -C '${dir}'`], { cwd: RAIZ });
  return dir;
}

export function grabar(ref = 'main', rutas = RUTAS) {
  const raiz = extraer(ref);
  try {
    mkdirSync(DIR, { recursive: true });
    for (const ruta of Object.keys(rutas)) {
      const f = ficheroDe(ruta);
      // Lo anotado a mano (destinos nuevos o retirados, cambios buscados) se conserva al volver a grabar.
      const antes = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
      const nuevo = inventarioDe(raiz, ruta, rutas);
      if (antes) Object.assign(nuevo, { destinosNuevos: antes.destinosNuevos, destinosRetirados: antes.destinosRetirados, cambiosBuscados: antes.cambiosBuscados });
      writeFileSync(f, `${JSON.stringify(nuevo, null, 2)}\n`);
    }
    const ref7 = execFileSync('git', ['rev-parse', '--short', ref], { cwd: RAIZ }).toString().trim();
    writeFileSync(join(DIR, '_sitio.json'), `${JSON.stringify({ ref: ref7, paginas: ficherosDe(rutas).length, sitemap: sitemap(raiz) }, null, 2)}\n`);
    return { rutas: Object.keys(rutas).length, paginas: ficherosDe(rutas).length, ref: ref7 };
  } finally {
    rmSync(raiz, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = grabar(process.argv[2] || 'main');
  console.log(`[inventario] ${r.paginas} páginas (${r.rutas} rutas) de ${r.ref} en ${relative(RAIZ, DIR)}/`);
}
