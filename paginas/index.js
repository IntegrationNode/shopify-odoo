// La portada (index.html) con el sistema de diseño (spec 037, research R5): tableros ShopifyPortada y
// ShopifyPortadaMovil, con las capturas construidas del 18-dic (S37Portada, S37PortadaMovil y la fila «Spec 037 · 7»
// del canvas): hero B con el pedido de fondo y el panel delante, funciones, pasos, «Solo lectura», planes de periodo
// fijo, preguntas y cierre, sin la prueba social del tablero (R11.1). Textos de hoy; los de las preguntas y el cierre,
// los de la guía y Precios, como en el tablero.
import { html, cls } from '@integrationnode/ui/html';
import { hero, escenarioShopify, tarjetas, pasos, bloqueNegro, tablaTramos, preguntas, cierre } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify, tienda, importe, SOPORTE } from '../sitio/marco.js';
import { PLANES } from '../sitio/planes.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { jsonldDe } from '../sitio/jsonld.js';

export const ruta = 'index.html';
export const sistema = true;
export const prioridad = '1.0';
export const frecuencia = 'weekly';
export const ogTipo = 'website';
export const jsonld = jsonldDe(ruta);
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.index.title'), descripcion: t('meta.index.description'),
    ogTitulo: t('meta.index.ogTitle'), ogDescripcion: t('meta.index.ogDescription'),
    twitterTitulo: t('meta.index.twitterTitle'), twitterDescripcion: t('meta.index.twitterDescription'),
  });
}

// Los textos alternativos de las capturas, en inglés en los 8 idiomas como el de la captura de hoy (el panel solo
// existe en inglés); traducirlos es de la spec de contenido.
const ALT = {
  pedido: 'An Odoo sales order: customer, order lines and totals',
  panel: 'The Odoo ⇄ Shopify panel over the order: amounts, billing and delivery in Shopify and in Odoo, with one line flagged as a discrepancy',
  shopify: 'The comparison panel opened from a Shopify order: amounts, billing and status, with each Odoo value checked',
  desglose: 'Billing and delivery line by line in Shopify and in Odoo; the last delivery line does not match',
  facturado: 'The “This order was invoiced” notice and the Shopify amounts next to what was invoiced in Odoo',
};
// Las preguntas de la portada (tablero ShopifyPortada): las de la guía, en este orden.
const PREGUNTAS = [1, 2, 3, 4, 7, 5];

export function cuerpo(ctx) {
  const { t, imagen } = ctx;
  const captura = (src, alt) => imagen({ src, ancho: 360, alt, claseImg: cls('captura', 'mv-c mv-d2') });
  const f = (k) => ({ titulo: t(`features.${k}.title`), texto: t(`features.${k}.description`) });
  return html`${cabeceraShopify(ctx, { activa: 'features', boton: 'home_navbar', flotante: { boton: 'home_floating' } })}
<main>
${hero({
    titulo: t('hero.title'), subtitulo: t('hero.subtitle'),
    accion: { texto: t('hero.getExtension'), href: tienda('home_hero') },
    secundario: { texto: t('hero.learnMore'), href: '#features' },
    lineas: [
      [`${t('compatibility.odooVersions')} · ${t('compatibility.editions')}`, `${t('compatibility.online')} ${t('compatibility.onlineNote')} · ${t('compatibility.odooSh')}`],
      [t('pricing.trialNote'), t('hero.noCard')],
    ],
    escenario: escenarioShopify({
      imagen,
      pedido: { src: 'sh-pedido.png', alt: ALT.pedido },
      panel: { src: 'sh-panel.png', alt: ALT.panel },
    }),
    claseEscenario: 'escenario--shopify',
  })}
${tarjetas({
    id: 'features', titulo: t('features.title'),
    ancha: { ...f('instant'), imagen: captura('sh-shopify.png', ALT.shopify) },
    medias: [
      { ...f('records'), imagen: captura('sh-desglose.png', ALT.desglose) },
      { ...f('emailLogging'), imagen: captura('sh-facturado.png', ALT.facturado) },
    ],
    columnas: ['autoLogging', 'multiCompany'].map((k) => [t(`features.${k}.title`), t(`features.${k}.description`)]),
  })}
${pasos({
    variante: 'columnas', id: 'pasos', titulo: t('howItWorks.title'), subtitulo: t('howItWorks.subtitle'),
    pasos: [1, 2, 3].map((n) => [t(`howItWorks.step${n}.title`), t(`howItWorks.step${n}.description`)]),
    accion: { texto: t('howItWorks.cta'), href: tienda('home_howitworks') },
    notaAccion: t('howItWorks.sessionNote'),
  })}
${bloqueNegro({ titulo: t('features.fast.title'), texto: t('features.fast.description'), enlace: { texto: t('footer.privacy'), href: ctx.enlace('privacy.html') } })}
${tablaTramos({
    id: 'precios', titulo: t('pricing.title'), subtitulo: t('pricing.subtitle'),
    periodo: 'mensual', etiqueta: t('pricing.title'), etiquetaNombre: t('pricingPage.planLabel'),
    columnas: ['', t('pricingPage.comparison.scope'), t('pricing.billingMonthly')],
    tramos: PLANES.map((p) => ({
      nombre: t(`pricing.${p.id}.name`), insignia: p.destacado ? t('pricing.growth.badge') : null,
      descripcion: t(`pricingPage.${p.id}.description`), alcance: t(`pricing.${p.id}.feature1`), destacado: p.destacado,
      mensual: { importe: importe(p.mensual), per: t('pricing.perMonth') },
    })),
    accion: { texto: t('howItWorks.cta'), href: tienda('home_pricing') },
    notaTarjeta: t('pricingPage.priceNote'),
    frase: html`${t('pricing.teamQuestion')} <a href="${ctx.enlace('pricing.html')}">${t('pricing.viewPlans')}</a> ${t('pricing.or')} <a href="mailto:${SOPORTE}">${t('pricing.contactUs')}</a>`,
  })}
${preguntas({ titulo: t('userGuide.faq.title'), items: PREGUNTAS.map((n) => [t(`userGuide.faq.q${n}`), t(`userGuide.faq.a${n}`)]) })}
${cierre({
    titulo: t('pricingPage.cta.title'), subtitulo: t('pricingPage.cta.subtitle'),
    accion: { texto: t('pricingPage.cta.getStarted'), href: tienda('home_cta') },
    secundario: { texto: t('pricing.viewPlans'), href: ctx.enlace('pricing.html') },
  })}
</main>
${pieShopify(ctx)}`;
}
