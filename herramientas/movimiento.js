// Comprobación del movimiento de la portada de Shopify (spec 037, research R10): las fichas aprobadas que el arnés no
// mide (tableros ShopifyMov, ShopifyMovMovil y ShopifyMovReducido).
//   - ficha 1 con otro recorrido: el panel del hero llega desde 560 px (`--movimiento-panel-desde`) con mv-panel-desde;
//   - ficha mv-cubre: la tapa de la columna de Odoo se retira en 800 ms, 1 s después de que entra el escenario;
//   - ficha 3: la barra flotante aparece al bajar;
//   - con «reducir movimiento», nada se desplaza y la tapa no se pinta; sin JavaScript, todo se ve.
// `node herramientas/movimiento.js` sirve la raíz del repo (lanzar `npm run build` antes) en
// http://sitio.test/shopify-odoo/, como el arnés. Fuera del contenedor del arnés, CHROME=<ruta de un Chromium> si
// Playwright no tiene el suyo. Es el del hub (spec 124) con las fichas de esta portada.
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { join, dirname, resolve, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGEN = 'http://sitio.test';
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json' };

async function contexto(navegador, opciones = {}) {
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, ...opciones });
  await ctx.route('**/*', async (ruta) => {
    const url = new URL(ruta.request().url());
    if (url.origin !== ORIGEN) return ruta.abort();
    // La web se sirve en /shopify-odoo/, como en producción: sus recursos van con camino absoluto.
    let local = decodeURIComponent(url.pathname.replace(/^\/shopify-odoo\//, '/').slice(1));
    if (local === '' || local.endsWith('/')) local += 'index.html';
    const fichero = normalize(join(RAIZ, local));
    if (!fichero.startsWith(RAIZ)) return ruta.fulfill({ status: 403, body: '' });
    try {
      return ruta.fulfill({ body: await readFile(fichero), contentType: TIPOS[extname(local)] || 'application/octet-stream' });
    } catch { return ruta.fulfill({ status: 404, body: 'no existe' }); }
  });
  return ctx;
}

const fallos = [];
const comprobar = (condicion, mensaje) => { if (!condicion) fallos.push(mensaje); };
const ms = (v) => (typeof v === 'number' ? v : parseFloat(v) * (String(v).endsWith('ms') ? 1 : 1000));
const BASE = `${ORIGEN}/shopify-odoo/`;

async function escenario(navegador) {
  const ctx = await contexto(navegador);
  const page = await ctx.newPage();
  await page.goto(BASE);
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => {
    const anim = (el, nombre) => {
      const a = el?.getAnimations().find((x) => x.animationName === nombre);
      return a ? { desde: (a.effect.getKeyframes()[0] || {}).translate || null, duracion: a.effect.getTiming().duration, retraso: a.effect.getTiming().delay } : null;
    };
    const panel = document.querySelector('.escenario--shopify .mv-panel');
    const cubre = document.querySelector('.escenario--shopify .mv-cubre');
    return {
      panel: anim(panel, 'mv-panel-desde'),
      desde: panel ? getComputedStyle(panel).getPropertyValue('--movimiento-panel-desde').trim() : null,
      cubre: anim(cubre, 'mv-cubre'),
    };
  });
  comprobar(!!r.panel, 'ficha 1: el panel del hero no anima con mv-panel-desde');
  comprobar(r.desde === '560px', `ficha 1: el panel llega desde «${r.desde}», no desde 560 px`);
  comprobar(!!r.cubre, 'mv-cubre: la tapa de la columna de Odoo no anima');
  if (r.cubre) {
    comprobar(ms(r.cubre.duracion) === 800, `mv-cubre: dura ${r.cubre.duracion} ms, no 800`);
    comprobar(ms(r.cubre.retraso) === 1000, `mv-cubre: espera ${r.cubre.retraso} ms, no 1000`);
  }
  // Ficha 3: la barra flotante aparece al bajar.
  const barra = page.locator('.barra-flotante');
  if (await barra.count()) {
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(800);
    const visible = await barra.evaluate((el) => getComputedStyle(el).visibility !== 'hidden' && parseFloat(getComputedStyle(el).opacity) > 0.9);
    comprobar(visible, 'ficha 3: la barra flotante no aparece al bajar');
  } else {
    fallos.push('ficha 3: la portada no tiene barra flotante');
  }
  await ctx.close();
}

/** Con «reducir movimiento» o sin JavaScript, todo lo animable se ve y nada queda desplazado; la tapa no tapa nada. */
async function todoVisible(navegador, nombre, opciones) {
  for (const ruta of ['', 'pricing.html', 'es/', 'pl/pricing.html']) {
    const ctx = await contexto(navegador, opciones);
    const page = await ctx.newPage();
    await page.goto(`${BASE}${ruta}`);
    // Bajando por pasos, como una persona: un salto de golpe deja sin pasar por la pantalla (y sin arrancar) lo de en medio.
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += 400) { await page.mouse.wheel(0, 400); await page.waitForTimeout(80); }
    await page.waitForTimeout(opciones.javaScriptEnabled === false ? 4500 : 1500);
    const r = await page.evaluate(() => ({
      ocultos: [...document.querySelectorAll('[class*="mv-"]')]
        .filter((el) => el.offsetParent !== null && !el.closest('.barra-flotante') && !el.classList.contains('mv-cubre'))
        .filter((el) => { const s = getComputedStyle(el); return parseFloat(s.opacity) < 0.99 || (s.translate && s.translate !== 'none' && s.translate !== '0px'); })
        .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`).slice(0, 5),
      // La tapa no tapa si no se pinta o si ya se retiró (scale 1 0, con los disparadores de CSS también sin JS).
      tapa: [...document.querySelectorAll('.mv-cubre')].some((el) => { const s = getComputedStyle(el); return s.display !== 'none' && !/^1 0$/.test(s.scale); }),
    }));
    comprobar(!r.ocultos.length, `${nombre} /${ruta}: quedan ocultos o desplazados: ${r.ocultos.join(', ')}`);
    comprobar(!r.tapa, `${nombre} /${ruta}: la tapa sigue sobre la columna de Odoo`);
    await ctx.close();
  }
}

const navegador = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
try {
  await escenario(navegador);
  await todoVisible(navegador, 'reducir movimiento', { reducedMotion: 'reduce' });
  await todoVisible(navegador, 'sin JavaScript', { javaScriptEnabled: false });
} finally {
  await navegador.close();
}
console.log(fallos.length ? `FALLA (${fallos.length}):\n- ${fallos.join('\n- ')}` : 'PASA: fichas 1 (desde 560 px), mv-cubre y 3, «reducir movimiento» y sin JavaScript');
process.exit(fallos.length ? 1 : 0);
