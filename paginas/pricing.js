// Precios (pricing.html) con el sistema de diseño (spec 037, research R5): tableros ShopifyPrecios, ShopifyPreciosAnual y
// ShopifyPreciosMovil (planes B: una fila por plan y lo que incluyen todos, con el selector Mensual / Anual, que se
// anuncia a los lectores de pantalla), la comparación detallada (#full-comparison), las preguntas y el cierre. Los
// importes son los de hoy (sitio/planes.js); sin JavaScript se ven los mensuales. Un botón por tabla (R8, R11.5): los
// tres por plan de hoy se retiran.
import { html } from '@integrationnode/ui/html';
import { tablaTramos, tablaPrecios, preguntas, cierre } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify, tienda, importe } from '../sitio/marco.js';
import { PLANES, INCLUYE_TODOS } from '../sitio/planes.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { jsonldDe } from '../sitio/jsonld.js';

export const ruta = 'pricing.html';
export const sistema = true;
export const prioridad = '0.9';
export const frecuencia = 'monthly';
export const ogTipo = 'website';
export const jsonld = jsonldDe(ruta);
// El LCP de Precios es el titular (texto), como en Gmail: sin precargar la fuente, no le quita ancho de banda a la hoja.
export const precargarFuente = false;
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.pricing.title'), descripcion: t('meta.pricing.description'),
    ogTitulo: t('meta.pricing.ogTitle'), ogDescripcion: t('meta.pricing.ogDescription'),
    twitterTitulo: t('meta.pricing.twitterTitle'), twitterDescripcion: t('meta.pricing.twitterDescription'),
  });
}

// La comparación detallada, como la tabla de hoy: grupos y filas de `pricingPage.comparison.*`; true = incluido.
const ILIMITADO = Symbol('ilimitado');
const GRUPOS = [
  ['scope', [['odooInstances', ['1', '1', ILIMITADO]], ['shopifyStores', ['1', ILIMITADO, ILIMITADO]], ['companyWide', [true, true, true]]]],
  ['coreFeatures', [['fieldByField', [true, true, true]], ['globalVerdict', [true, true, true]], ['invoicedVerdict', [true, true, true]], ['refundContext', [true, true, true]]]],
  ['setupSafety', [['zeroConfig', [true, true, true]], ['readOnly', [true, true, true]], ['cancelledDetection', [true, true, true]]]],
];
// Las preguntas de Precios (tablero ShopifyPrecios): las de la suscripción de la guía. La tercera del tablero («¿Puedo
// cambiar de plan…?») no tiene respuesta hoy (textos pendientes nº 30): entra con la spec de contenido.
const PREGUNTAS = [4, 5];

export function cuerpo(ctx) {
  const { t } = ctx;
  const k = (x) => t(`pricingPage.${x}`);
  const c = (x) => t(`pricingPage.comparison.${x}`);
  return html`${cabeceraShopify(ctx, { activa: 'pricing', boton: 'pricing_navbar' })}
<main>
${tablaTramos({
    id: 'planes', nivel: 1, titulo: k('hero.title'), subtitulo: k('hero.subtitle'),
    selector: {
      leyenda: k('billingLegend'), mensual: k('billingMonthly'), anual: `${k('billingAnnual')} · ${k('twoMonthsFree')}`, inicial: 'mensual',
      anuncio: { mensual: k('announceMonthly'), anual: k('announceAnnual') },
    },
    etiqueta: k('hero.title'), etiquetaNombre: k('planLabel'),
    columnas: ['', c('scope'), { mensual: k('billingMonthly'), anual: k('billingAnnual') }],
    tramos: PLANES.map((p) => ({
      nombre: k(`${p.id}.name`), insignia: p.destacado ? k('growth.badge') : null, descripcion: k(`${p.id}.description`),
      // El alcance, como en el tablero y en la portada: «1 instancia de Odoo + tiendas Shopify ilimitadas».
      alcance: t(`pricing.${p.id}.feature1`), destacado: p.destacado,
      mensual: { importe: importe(p.mensual), per: k('perMonth') },
      anual: { importe: importe(p.anual), per: k('perYear'), ancla: importe(p.anterior), anterior: k('previousPrice') },
      extraAnual: k('twoMonthsFree'),
    })),
    accion: { texto: k('starter.cta'), href: tienda('pricing_plans') }, notaAccion: k('trialNote'),
    incluye: { titulo: k('featuresIncluded'), texto: k('priceNote'), items: INCLUYE_TODOS.map(c) },
    enlaces: [{ texto: k('growth.seeFullComparison').replace(/\s*→$/, ''), href: '#full-comparison' }],
  })}
${tablaPrecios({
    id: 'full-comparison', titulo: c('title'), etiquetaFuncion: c('feature'),
    etiquetas: { si: c('included'), no: c('notIncluded') },
    columnas: PLANES.map((p) => ({ nombre: k(`${p.id}.name`), precio: { importe: importe(p.mensual), per: k('perMonth') }, destacado: p.destacado })),
    grupos: GRUPOS.map(([g, filas]) => ({
      titulo: c(g),
      filas: filas.map(([f, valores]) => ({ texto: c(f), valores: valores.map((v) => (v === ILIMITADO ? c('unlimited') : v)) })),
    })),
    nota: { texto: c('teamNote') },
  })}
${preguntas({ titulo: t('userGuide.faq.title'), items: PREGUNTAS.map((n) => [t(`userGuide.faq.q${n}`), t(`userGuide.faq.a${n}`)]) })}
${cierre({
    titulo: k('cta.title'), subtitulo: k('cta.subtitle'),
    accion: { texto: k('cta.getStarted'), href: tienda('pricing_cta_free') },
    secundario: { texto: k('cta.upgrade'), href: tienda('pricing_cta_plus') },
  })}
</main>
${pieShopify(ctx)}`;
}
