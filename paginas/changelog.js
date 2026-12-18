// El historial de versiones (changelog.html) con el sistema de diseño (spec 037, research R9): la plantilla de
// lectura de Gmail (Historial) pintando datos/historial.json, que lista las versiones, la más nueva primero; sus textos
// siguen en `changelogPage.<clave>.*` de locales/, con la fecha traducida en `changelogPage.<clave>.date`. Una versión
// nueva se añade al principio del JSON, con sus claves en los 8 idiomas (skill de release, paso 4).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from '@integrationnode/ui/html';
import { lecturaArticulo } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify, tienda } from '../sitio/marco.js';
import { notaDe } from '../sitio/lectura.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { jsonldDe } from '../sitio/jsonld.js';

export const ruta = 'changelog.html';
export const sistema = true;
export const prioridad = '0.5';
export const frecuencia = 'weekly';
export const ogTipo = 'article';
export const jsonld = jsonldDe(ruta);
export const comunes = ['datos/historial.json'];

export const leerHistorial = (raiz) => JSON.parse(readFileSync(join(raiz, 'datos', 'historial.json'), 'utf8'));
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.changelog.title'), descripcion: t('meta.changelog.description'),
    ogTitulo: t('meta.changelog.ogTitle'), ogDescripcion: t('meta.changelog.ogDescription'),
    twitterTitulo: t('meta.changelog.twitterTitle'), twitterDescripcion: t('meta.changelog.twitterDescription'),
  });
}

// Entre el nombre de un cambio y su descripción va un punto, salvo que el nombre ya acabe en signo (tablero Historial).
const conPunto = (nombre) => (/[.?!:…]$/.test(nombre) ? ' ' : '. ');

function cambio(t, clave, c) {
  const k = (x) => t(`changelogPage.${clave}.${x}`);
  const nombre = c.nombre ? k(c.nombre) : '';
  return html`<li>${nombre ? html`<strong>${nombre}</strong>` : ''}${nombre && c.descripcion ? conPunto(nombre) : ''}${c.descripcion ? k(c.descripcion) : ''}</li>`;
}

function version(ctx, v) {
  const { t } = ctx;
  return html`<section class="version" id="v${v.version.replaceAll('.', '-')}">
<h2>${t('changelogPage.version')} ${v.version}</h2>
<p class="fecha-version">${t(`changelogPage.${v.clave}.date`)}</p>
${v.secciones.map((s) => html`<h3>${t(`changelogPage.sections.${s.tipo}`)}</h3>
<ul>${s.cambios.map((c) => cambio(t, v.clave, c))}</ul>`)}
</section>`;
}

export function cuerpo(ctx) {
  const { t } = ctx;
  return html`${cabeceraShopify(ctx, { boton: 'changelog_navbar' })}
${lecturaArticulo({
    titulo: t('changelogPage.header.title'),
    contenido: html`<p class="entradilla">${t('changelogPage.header.subtitle')}</p>
${leerHistorial(ctx.config.raiz).map((v) => version(ctx, v))}
${notaDe(ctx)('info', html`<p><strong>${t('changelogPage.comingSoon.label')}</strong> ${t('changelogPage.comingSoon.text')}</p>`)}`,
    salida: {
      titulo: t('changelogPage.cta.title'), texto: t('changelogPage.cta.subtitle'),
      accion: { texto: t('changelogPage.cta.install'), href: tienda('changelog_cta') },
      secundario: { texto: t('changelogPage.cta.viewPricing'), href: ctx.enlace('pricing.html') },
    },
  })}
${pieShopify(ctx)}`;
}
