// Lo común de las páginas de lectura de la web de Shopify (spec 037, research R2): el de la web de Gmail con el marco
// de Shopify. Las notas y figuras de la prosa (capturas a 920 px) y el artículo del blog entero, con su salida a
// instalar.
import { html } from '@integrationnode/ui/html';
import { ICON, lecturaArticulo } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify, tienda } from './marco.js';

/** Una nota de la prosa: información o aviso, con su icono y su nombre accesible. */
export const notaDe = (ctx) => (tipo, contenido) => html`<div class="nota" role="note" aria-label="${ctx.t(tipo === 'aviso' ? 'lectura.aviso' : 'lectura.nota')}">${tipo === 'aviso' ? ICON.aviso : ICON.info}<div>${contenido}</div></div>`;

/** Una captura de la prosa, más ancha que el texto (920 px), con su pie, que es su texto alternativo. */
export const figuraDe = (ctx) => (src, alt) => html`<figure class="ancha">${ctx.imagen({ src, ancho: 920, anchos: [690, 920, 1840], sizes: '(max-width: 967px) calc(100vw - 48px), 920px', alt })}<figcaption>${alt}</figcaption></figure>`;

/**
 * articulo(ctx, { clave, campaign, contenido }): un artículo del blog. `clave` es la de sus textos
 * (blogTotalsMismatch…), `campaign` la de sus UTM (utm-scheme.md) y `contenido` el cuerpo en prosa.
 */
export function articulo(ctx, { clave, campaign, contenido, fecha, firma = 'OdooIntegrations Team' }) {
  const { t } = ctx;
  const utm = { source: 'blog', medium: 'content', campaign };
  return html`${cabeceraShopify(ctx, { activa: 'blog', utm, boton: 'navbar' })}
${lecturaArticulo({
    volver: { texto: t('blogArticle.backToBlog'), href: ctx.enlace('blog.html') },
    titulo: t(`${clave}.title`), fecha, firma,
    contenido, visor: { etiqueta: t('lectura.visor') },
    salida: { titulo: t(`${clave}.cta.title`), texto: t(`${clave}.cta.subtitle`), accion: { texto: t(`${clave}.cta.button`), href: tienda(utm, 'footer_cta') }, secundario: { texto: t('blogArticle.backToBlog'), href: ctx.enlace('blog.html') } },
  })}
${pieShopify(ctx)}`;
}

/**
 * tablaProsa({ cabeceras, filas, textos }): una tabla de la prosa que en móvil pasa a fichas (LecturaArticuloB). La
 * primera columna es el nombre de cada fila (el título de su ficha). Con `textos`, todas las celdas se parten (la del
 * artículo de Shopify lleva frases en todas las columnas; ui 1.3.0, `.tabla--textos`).
 */
export const tablaProsa = ({ cabeceras, filas, textos = false }) => html`<table class="${textos ? 'tabla tabla--textos' : 'tabla'}"><thead><tr>${cabeceras.map((c) => html`<th scope="col">${c}</th>`)}</tr></thead>
<tbody>${filas.map(([nombre, ...resto]) => html`<tr><td>${nombre}</td>${resto.map((v) => html`<td>${v}</td>`)}</tr>`)}</tbody></table>
<div class="fichas">${filas.map(([nombre, ...resto]) => html`<div class="ficha"><h3>${nombre}</h3><dl>${resto.map((v, i) => html`<dt>${cabeceras[i + 1]}</dt><dd>${v}</dd>`)}</dl></div>`)}</div>`;
