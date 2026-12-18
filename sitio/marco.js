// La cabecera y el pie de la web de Shopify (spec 037, research R5 y R11.3), con las piezas del paquete y los textos
// de locales/. Es el marco de la web de Gmail con lo de Shopify: los enlaces dentro del sitio salen de ctx.enlace()
// (camino absoluto bajo /shopify-odoo/), los de los otros sitios de urlDe() con su ?src=, y los botones a la Chrome
// Web Store llevan los utm_* de hoy (mail-client-extensions/docs/producto/utm-scheme.md).
import { html } from '@integrationnode/ui/html';
import { barraGlobal, barraProducto, barraFlotante, cabecera, pie } from '@integrationnode/ui/piezas';
import { urlDe } from '@integrationnode/ui/sitios';
import { NOMBRES } from './prefijo.js';

const TIENDA = 'https://chromewebstore.google.com/detail/chemgagmpiackpmhclekpacpfjmffbei/';
export const SOPORTE = 'odoointegrations.team@gmail.com';

/** Las UTM de las páginas «landing / utilidad» (portada, Precios, historial, privacidad, guía). */
export const UTM_SITIO = { source: 'landing', medium: 'web', campaign: 'site' };

/**
 * El enlace a la Chrome Web Store con las UTM de su familia de páginas: utm = { source, medium, campaign } de la
 * página y `content`, la posición del botón. tienda('home_hero') usa las del sitio.
 */
export function tienda(utm, content) {
  const u = typeof utm === 'string' ? UTM_SITIO : utm;
  const c = typeof utm === 'string' ? utm : content;
  const q = new URLSearchParams({ utm_source: u.source, utm_medium: u.medium, utm_campaign: u.campaign, utm_content: c });
  return `${TIENDA}?${q}`;
}

/**
 * cabeceraShopify(ctx, { activa, utm, boton, flotante, producto })
 * - activa: 'features' | 'pricing' | 'guide' | 'blog' | null, la sección de la barra de producto que se marca;
 * - utm y boton: las UTM de la página y el utm_content del botón de la barra (p. ej. 'pricing_navbar');
 * - flotante: { boton } con el utm_content del botón de la barra flotante, si la página la lleva (la portada);
 * - producto: false para no pintar la barra de producto (la desinstalación).
 */
export function cabeceraShopify(ctx, { activa = null, utm = UTM_SITIO, boton, flotante = null, producto = true } = {}) {
  const { t, idioma } = ctx;
  const nombre = NOMBRES[idioma];
  const global = barraGlobal({
    marca: { texto: t('nav.brandHome'), href: urlDe('hub', '', idioma) },
    productos: [
      // En la barra global, el nombre de cada producto a secas: son marcas, iguales en los 8 idiomas.
      { texto: 'Gmail', href: urlDe('gmail', '', idioma) },
      { texto: 'Shopify', href: ctx.enlace('index.html'), actual: true },
      { texto: t('nav.outlook'), href: urlDe('outlook', '', idioma, { src: 'menu' }) },
    ],
    servicios: { texto: t('nav.services'), href: urlDe('hub', 'services/', idioma, { src: 'shopify' }) },
    idioma: {
      // El nombre accesible empieza por lo que se ve («ES»), como pide axe (label-content-name-mismatch).
      texto: t('nav.currentLang'), etiqueta: `${t('nav.currentLang')} · ${t('nav.langLabel', { lang: nombre })}`, nombre,
      opciones: ctx.idiomas.map((l) => ({ idioma: l, texto: NOMBRES[l], href: ctx.enlaceIdioma(l), actual: l === idioma })),
    },
    menu: { abrir: t('nav.menuOpen'), cerrar: t('nav.menuClose'), volver: t('nav.menuBack'), etiqueta: t('nav.menu') },
  });
  // «Saltar al contenido»: el primer enlace de la página, a <main id="contenido"> (lo pone el documento del paquete).
  const saltar = html`<a class="saltar" href="#contenido">${t('nav.skipToContent')}</a>`;
  if (!producto) return html`${saltar}${cabecera({ global })}`;
  const barra = barraProducto({
    nombre: t('nav.productShopify'), href: ctx.enlace('index.html'), etiquetaSecciones: t('nav.sections'),
    secciones: [
      { texto: t('nav.features'), href: `${ctx.enlace('index.html')}#features`, actual: activa === 'features' },
      { texto: t('nav.pricing'), href: ctx.enlace('pricing.html'), actual: activa === 'pricing' },
      { texto: t('nav.userGuide'), href: ctx.enlace('user-guide.html'), actual: activa === 'guide' },
      { texto: t('nav.blog'), href: ctx.enlace('blog.html'), actual: activa === 'blog' },
    ],
    // «Obtener extensión», y «Obtener» en la barra móvil (opción A del 10-dic; tablero S37BarraDespues).
    accion: { texto: t('nav.getExtension'), corto: t('nav.installShort'), href: tienda(utm, boton) },
  });
  const arriba = flotante ? barraFlotante({
    nombre: t('nav.productShopify'), href: ctx.enlace('index.html'),
    secundario: { texto: t('nav.pricing'), href: ctx.enlace('pricing.html') },
    accion: { texto: t('nav.getExtension'), corto: t('nav.installShort'), href: tienda(utm, flotante.boton) },
  }) : '';
  return html`${saltar}${cabecera({ global, producto: barra, flotante: arriba })}`;
}

/**
 * El pie común de las tres webs (R11.3; tablero ShopifyPortada): marca con «Creado por» y el aviso de marcas,
 * productos, Shopify (lo que hoy está en «Recursos», con el soporte) e IntegrationNode («More integrations» de hoy).
 */
export function pieShopify(ctx) {
  const { t, idioma } = ctx;
  return pie({
    marca: t('nav.brandHome'),
    // Dos líneas bajo la marca (ui 1.3.0), como el hub: «Creado por…» y el aviso de marcas.
    legal: [`${t('footer.builtBy')} OdooIntegrations Team`, `${t('footer.notAffiliated')} ${t('footer.odooTrademark')}`],
    columnas: [
      { titulo: t('nav.productsLabel'), enlaces: [
        { texto: t('nav.productGmail'), href: urlDe('gmail', '', idioma) },
        { texto: t('nav.productShopify'), href: ctx.enlace('index.html') },
        { texto: t('footer.outlookWaitlist'), href: urlDe('outlook', '', idioma, { src: 'home' }) },
      ] },
      { titulo: 'Shopify', enlaces: [
        { texto: t('footer.pricing'), href: ctx.enlace('pricing.html') },
        { texto: t('footer.userGuide'), href: ctx.enlace('user-guide.html') },
        { texto: t('footer.blog'), href: ctx.enlace('blog.html') },
        { texto: t('footer.changelog'), href: ctx.enlace('changelog.html') },
        { texto: t('footer.privacy'), href: ctx.enlace('privacy.html') },
        { texto: t('footer.support'), href: `mailto:${SOPORTE}` },
      ] },
      { titulo: t('nav.brandHome'), enlaces: [
        { texto: t('footer.consultingServices'), href: urlDe('hub', 'services/', idioma, { src: 'shopify' }) },
      ] },
    ],
    copia: `© ${t('footer.copyright')}`,
  });
}

/** Un importe en dólares como lo escribe hoy cada idioma en Precios: «$19» (los importes de hoy son enteros). */
export const importe = (n) => `$${n}`;
