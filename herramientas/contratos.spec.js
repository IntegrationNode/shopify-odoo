// Capa de contratos de la web de Shopify (spec 037, contracts/formulario-y-medicion.md): lo que no se ve en una
// captura y no puede cambiar al migrar. Lo que el formulario «Informa de tu conector» envía a Web3Forms y adónde
// lleva (con y sin JavaScript, con respuesta buena, error, sin red y tiempo agotado), que cada enlace a la Chrome Web
// Store lleva sus cuatro utm_*, y que todas las páginas cargan GA4 del dominio y ninguna Ahrefs, salvo la de
// desinstalación, que no carga ninguna analítica (constitución v1.5.0). Web3Forms y gtag se simulan en la frontera.
// Los envíos se comparan con lo grabado de main en test/inventario/contratos/ (`check:design -- inventario`, con
// ARNES_GRABAR). Los campos se buscan por su `name`, que es lo que no cambia entre la página de main y la nueva.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect, abrir } from '@integrationnode/ui/arnes/sitio.js';
import { REPO, RUTAS, urlDe } from '@integrationnode/ui/arnes/paginas.js';

const DIR = join(REPO, 'test', 'inventario', 'contratos');
const grabando = !!process.env.ARNES_GRABAR;
const PRUEBA = 'spec037-test@integrationnode.com';
const GUIA = 'user-guide.html';
const GA4 = 'G-0YPS5MV3D6';
// Las páginas que no cargan ninguna analítica del sitio (constitución v1.5.0, condición 4; research R13).
export const SIN_ANALITICA = ['uninstall/index.html'];

const CASOS = [
  { nombre: 'guia-es-correcto', idioma: 'es', respuesta: 'ok' },
  { nombre: 'guia-en-error-http', idioma: 'en', respuesta: 'http' },
  { nombre: 'guia-de-sin-red', idioma: 'de', respuesta: 'red' },
  { nombre: 'guia-pl-tiempo-agotado', idioma: 'pl', respuesta: 'colgada' },
  { nombre: 'guia-en-sin-js', idioma: 'en', sinJs: true },
  { nombre: 'guia-es-sin-js', idioma: 'es', sinJs: true },
  { nombre: 'guia-es-vacio', idioma: 'es', respuesta: 'ok', vacio: true },
];

/** Los campos de un cuerpo multipart o urlencoded, como «nombre=valor» ordenados. */
function campos(peticion) {
  const cuerpo = peticion.postData() || '';
  const tipo = peticion.headers()['content-type'] || '';
  if (tipo.includes('application/x-www-form-urlencoded')) return [...new URLSearchParams(cuerpo)].map(([k, v]) => `${k}=${v}`).sort();
  return [...cuerpo.matchAll(/name="([^"]+)"\r\n\r\n([\s\S]*?)\r\n--/g)].map(([, k, v]) => `${k}=${v}`).sort();
}

/** Lo que se ve del formulario tras el envío, en la página de main (ids de entonces) y en la nueva (piezas). */
const estado = (page) => page.evaluate(() => {
  const visible = (sel) => [...document.querySelectorAll(sel)].some((e) => !e.hidden && !e.closest('[hidden]'));
  const boton = document.querySelector('#connector-form button[type="submit"]');
  const correo = document.querySelector('#connector-form input[name="email"]');
  return {
    error: visible('#rc-error, .formulario__red'),
    gracias: visible('#rc-success, .formulario__gracias'),
    botonActivo: boton ? !boton.disabled && boton.getAttribute('aria-disabled') !== 'true' : null,
    correoConservado: correo ? correo.value !== '' : null,
  };
});

for (const caso of CASOS) {
  test.describe(() => {
    if (caso.sinJs) test.use({ javaScriptEnabled: false });
    test(`contratos ${caso.nombre}`, async ({ page, context }) => {
      const envios = [];
      let colgada = null;
      await context.route('**/*', async (ruta) => {
        const url = new URL(ruta.request().url());
        if (url.hostname !== 'api.web3forms.com') return ruta.fallback();
        envios.push({ metodo: ruta.request().method(), campos: campos(ruta.request()) });
        if (caso.sinJs) return ruta.fulfill({ status: 200, contentType: 'text/html', body: '<p>web3forms</p>' });
        if (caso.respuesta === 'red') return ruta.abort();
        if (caso.respuesta === 'http') return ruta.fulfill({ status: 500, json: { success: false, message: 'error' } });
        if (caso.respuesta === 'colgada') { colgada = ruta; return undefined; }
        return ruta.fulfill({ status: 200, json: { success: true, message: 'ok' } });
      });
      if (caso.respuesta === 'colgada') await page.clock.install();
      await abrir(page, urlDe(GUIA, caso.idioma));
      await page.waitForTimeout(caso.sinJs ? 300 : 800);
      if (!caso.vacio) {
        await page.locator('#connector-form input[name="name"]').fill('Prueba del arnés');
        await page.locator('#connector-form input[name="email"]').fill(PRUEBA);
        await page.locator('#connector-form textarea[name="connector"]').fill('Prueba automática de la spec 037: no responder.');
      }
      await page.locator('#connector-form button[type="submit"]').click();
      if (caso.respuesta === 'colgada') await page.clock.runFor(15500);
      await page.waitForTimeout(1500);
      const r = { envios };
      const destino = new URL(page.url());
      r.destino = `${destino.hostname === 'api.web3forms.com' ? destino.hostname : ''}${destino.pathname}${destino.search}`;
      if (!caso.sinJs) r.estado = await estado(page);
      if (colgada) await colgada.abort().catch(() => {});
      const fichero = join(DIR, `${caso.nombre}.json`);
      if (grabando) {
        mkdirSync(DIR, { recursive: true });
        writeFileSync(fichero, `${JSON.stringify(r, null, 2)}\n`);
        return;
      }
      expect(existsSync(fichero), `falta el inventario de ${caso.nombre} (check:design -- inventario)`).toBe(true);
      expect(r).toEqual(JSON.parse(readFileSync(fichero, 'utf8')));
    });
  });
}

// Medición y atribución: no se compara con main (allí GA4 llevaba un id de ejemplo y estaba Ahrefs), se exige.
test('contratos medición y utm de cada página', async ({ page }) => {
  test.skip(grabando, 'sin inventario: no se compara con main');
  const errores = [];
  for (const ruta of RUTAS) {
    await abrir(page, urlDe(ruta, 'en'));
    const r = await page.evaluate(() => ({
      ga4: [...document.querySelectorAll('script[src*="googletagmanager.com/gtag/js"]')].map((s) => new URL(s.src).searchParams.get('id')),
      ahrefs: !!document.querySelector('script[src*="ahrefs"]'),
      terceros: [...document.querySelectorAll('script[src]')].map((s) => new URL(s.src, location.href)).filter((u) => u.hostname !== location.hostname).map((u) => u.hostname),
      tienda: [...document.querySelectorAll('a[href*="chromewebstore.google.com"]')].map((a) => new URL(a.href).searchParams)
        .filter((q) => ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].some((k) => !q.get(k))).length,
    }));
    if (SIN_ANALITICA.includes(ruta)) {
      if (r.terceros.length) errores.push(`${ruta}: carga terceros (${r.terceros.join(', ')})`);
    } else if (r.ga4.join() !== GA4) errores.push(`${ruta}: GA4 ${r.ga4.join() || 'ninguno'}`);
    if (r.ahrefs) errores.push(`${ruta}: carga Ahrefs`);
    if (r.tienda) errores.push(`${ruta}: ${r.tienda} enlaces a la tienda sin sus cuatro utm_*`);
  }
  expect(errores).toEqual([]);
});
