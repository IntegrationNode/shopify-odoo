// El artículo del blog (blog/odoo-shopify-order-totals-dont-match.html) con el sistema de diseño (spec 037, research
// R5): la plantilla de lectura de Gmail (LecturaArticuloB), con los textos de hoy (`blogTotalsMismatch.*`) y el JSON-LD
// de hoy. Sus enlaces ya no van con URL absoluta de producción.
import { html } from '@integrationnode/ui/html';
import { articulo, notaDe, tablaProsa } from '../../sitio/lectura.js';
import { metaDe } from '../../sitio/cabecera-head.js';
import { jsonldDe } from '../../sitio/jsonld.js';

export const ruta = 'blog/odoo-shopify-order-totals-dont-match.html';
export const sistema = true;
export const prioridad = '0.7';
export const frecuencia = 'yearly';
export const ogTipo = 'article';
export const jsonld = jsonldDe(ruta);
export const article = { author: 'OdooIntegrations Team', published_time: '2026-08-25' };
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld, article }, {
    titulo: t('meta.blogTotalsMismatch.title'), descripcion: t('meta.blogTotalsMismatch.description'),
    ogTitulo: t('meta.blogTotalsMismatch.ogTitle'), ogDescripcion: t('meta.blogTotalsMismatch.ogDescription'),
    twitterTitulo: t('meta.blogTotalsMismatch.twitterTitle'), twitterDescripcion: t('meta.blogTotalsMismatch.twitterDescription'),
  });
}

export function cuerpo(ctx) {
  const { t } = ctx;
  const nota = notaDe(ctx);
  return articulo(ctx, {
    clave: 'blogTotalsMismatch', campaign: 'order-totals-mismatch', fecha: t('blogTotalsMismatch.date'),
    contenido: html`
      <p>${t("blogTotalsMismatch.intro")}</p>
      <p>${t("blogTotalsMismatch.intro2")}</p>

      <h2>${t("blogTotalsMismatch.section1.title")}</h2>
      <p>${t("blogTotalsMismatch.section1.p1")}</p>
      <ul>
          <li>${t("blogTotalsMismatch.section1.li1")}</li>
          <li>${t("blogTotalsMismatch.section1.li2")}</li>
          <li>${t("blogTotalsMismatch.section1.li3")}</li>
          <li>${t("blogTotalsMismatch.section1.li4")}</li>
      </ul>
      <p>${t("blogTotalsMismatch.section1.p2")}</p>
      ${nota("nota", html`${t("blogTotalsMismatch.section1.tip")}`)}

      <h2>1. ${t("blogTotalsMismatch.section2.title")}</h2>
      <p>${t("blogTotalsMismatch.section2.p1")}</p>
      <p>${t("blogTotalsMismatch.section2.p2")}</p>
      <p>${t("blogTotalsMismatch.section2.p3")}</p>
      ${nota("aviso", html`${t("blogTotalsMismatch.section2.warning")}`)}

      <h2>2. ${t("blogTotalsMismatch.section3.title")}</h2>
      <p>${t("blogTotalsMismatch.section3.p1")}</p>
      <p>${t("blogTotalsMismatch.section3.p2")}</p>
      <p>${t("blogTotalsMismatch.section3.p3")}</p>
      <p>${t("blogTotalsMismatch.section3.p4")}</p>

      <h2>3. ${t("blogTotalsMismatch.section4.title")}</h2>
      <p>${t("blogTotalsMismatch.section4.p1")}</p>
      <p>${t("blogTotalsMismatch.section4.p2")}</p>
      <p>${t("blogTotalsMismatch.section4.p3")}</p>
      ${nota("nota", html`${t("blogTotalsMismatch.section4.tip")}`)}

      <h2>4. ${t("blogTotalsMismatch.section5.title")}</h2>
      <p>${t("blogTotalsMismatch.section5.p1")}</p>
      <p>${t("blogTotalsMismatch.section5.p2")}</p>
      <p>${t("blogTotalsMismatch.section5.p3")}</p>

      <h2>5. ${t("blogTotalsMismatch.section6.title")}</h2>
      <p>${t("blogTotalsMismatch.section6.p1")}</p>
      <p>${t("blogTotalsMismatch.section6.p2")}</p>
      <p>${t("blogTotalsMismatch.section6.p3")}</p>
      ${nota("nota", html`${t("blogTotalsMismatch.section6.tip")}`)}

      <h2>6. ${t("blogTotalsMismatch.section7.title")}</h2>
      <p>${t("blogTotalsMismatch.section7.p1")}</p>
      <p>${t("blogTotalsMismatch.section7.p2")}</p>
      <p>${t("blogTotalsMismatch.section7.p3")}</p>

      <h2>7. ${t("blogTotalsMismatch.section8.title")}</h2>
      <p>${t("blogTotalsMismatch.section8.p1")}</p>
      <p>${t("blogTotalsMismatch.section8.p2")}</p>
      <p>${t("blogTotalsMismatch.section8.p3")}</p>

      <h2>8. ${t("blogTotalsMismatch.section9.title")}</h2>
      <p>${t("blogTotalsMismatch.section9.p1")}</p>
      <p>${t("blogTotalsMismatch.section9.p2")}</p>
      <p>${t("blogTotalsMismatch.section9.p3")}</p>

      <h2>${t("blogTotalsMismatch.section10.title")}</h2>
      ${tablaProsa({
      textos: true,
      cabeceras: [t("blogTotalsMismatch.section10.thSymptom"), t("blogTotalsMismatch.section10.thCause"), t("blogTotalsMismatch.section10.thCheck")],
      filas: [
        [t("blogTotalsMismatch.section10.r1s"), t("blogTotalsMismatch.section10.r1c"), t("blogTotalsMismatch.section10.r1k")],
        [t("blogTotalsMismatch.section10.r2s"), t("blogTotalsMismatch.section10.r2c"), t("blogTotalsMismatch.section10.r2k")],
        [t("blogTotalsMismatch.section10.r3s"), t("blogTotalsMismatch.section10.r3c"), t("blogTotalsMismatch.section10.r3k")],
        [t("blogTotalsMismatch.section10.r4s"), t("blogTotalsMismatch.section10.r4c"), t("blogTotalsMismatch.section10.r4k")],
        [t("blogTotalsMismatch.section10.r5s"), t("blogTotalsMismatch.section10.r5c"), t("blogTotalsMismatch.section10.r5k")],
        [t("blogTotalsMismatch.section10.r6s"), t("blogTotalsMismatch.section10.r6c"), t("blogTotalsMismatch.section10.r6k")],
        [t("blogTotalsMismatch.section10.r7s"), t("blogTotalsMismatch.section10.r7c"), t("blogTotalsMismatch.section10.r7k")],
        [t("blogTotalsMismatch.section10.r8s"), t("blogTotalsMismatch.section10.r8c"), t("blogTotalsMismatch.section10.r8k")],
      ],
    })}

      <h2>${t("blogTotalsMismatch.section11.title")}</h2>
      <p>${t("blogTotalsMismatch.section11.p1")}</p>
      <ol>
          <li>${t("blogTotalsMismatch.section11.step1")}</li>
          <li>${t("blogTotalsMismatch.section11.step2")}</li>
          <li>${t("blogTotalsMismatch.section11.step3")}</li>
          <li>${t("blogTotalsMismatch.section11.step4")}</li>
          <li>${t("blogTotalsMismatch.section11.step5")}</li>
      </ol>
      <p>${t("blogTotalsMismatch.section11.p2")}</p>

      <h3>${t("blogArticle.keepReading")}</h3>
      <ul>
          <li><a href="${ctx.enlace('user-guide.html')}">${t("footer.userGuide")}</a></li>
          <li><a href="${ctx.enlace('pricing.html')}">${t("footer.pricing")}</a></li>
          <li><a href="${ctx.enlace('changelog.html')}">${t("footer.changelog")}</a></li>
      </ul>`,
  });
}
