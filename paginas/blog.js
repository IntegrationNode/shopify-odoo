// El blog (blog.html) con el sistema de diseño (spec 037, research R5): la plantilla de lectura de Gmail
// (LecturaBlogB), con los textos de hoy (`blog.*`). Hay un solo artículo y no tiene captura propia: va como fila de la
// lista, sin destacado con imagen (no se añade una imagen ni su texto alternativo que hoy no existen).
import { html } from '@integrationnode/ui/html';
import { lecturaIndice } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify, tienda } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { jsonldDe } from '../sitio/jsonld.js';

export const ruta = 'blog.html';
export const sistema = true;
export const prioridad = '0.6';
export const frecuencia = 'monthly';
export const ogTipo = 'website';
export const jsonld = jsonldDe(ruta);
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.blog.title'), descripcion: t('meta.blog.description'),
    ogTitulo: t('meta.blog.ogTitle'), ogDescripcion: t('meta.blog.ogDescription'),
    twitterTitulo: t('meta.blog.twitterTitle'), twitterDescripcion: t('meta.blog.twitterDescription'),
  });
}

const UTM = { source: 'blog', medium: 'content', campaign: 'blog_index' };
// Del más reciente al más antiguo: la clave de sus textos en `blog.*` y su ruta.
const ARTICULOS = [['article1', 'blog/odoo-shopify-order-totals-dont-match.html']];

export function cuerpo(ctx) {
  const { t } = ctx;
  const art = ([k, r]) => ({ titulo: t(`blog.${k}.title`), href: ctx.enlace(r), fecha: t(`blog.${k}.date`), entradilla: t(`blog.${k}.excerpt`) });
  return html`${cabeceraShopify(ctx, { activa: 'blog', utm: UTM, boton: 'navbar' })}
${lecturaIndice({
    titulo: t('blog.hero.title'), subtitulo: t('blog.hero.subtitle'), leer: t('blog.readMore'),
    articulos: ARTICULOS.map(art),
    salida: { titulo: t('blog.cta.title'), texto: t('blog.cta.subtitle'), accion: { texto: t('blog.cta.button'), href: tienda(UTM, 'footer_cta') } },
  })}
${pieShopify(ctx)}`;
}
