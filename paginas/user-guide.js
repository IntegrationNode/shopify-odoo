// La guía de usuario (user-guide.html) con el sistema de diseño (spec 037, research R5 y R7): la plantilla de guía con
// índice lateral de Gmail (LecturaGuiaA) y el formulario «Informa de tu conector» (variante `guia`, estados Con* de
// «Estados que faltaban»), con los textos de hoy (`userGuide.*`). Los ids de sección y #report-connector son los de
// hoy: la extensión enlaza a user-guide.html#report-connector. El envío lo hace user-guide/formulario.js.
import { html } from '@integrationnode/ui/html';
import { formulario, lecturaGuia } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify, SOPORTE } from '../sitio/marco.js';
import { notaDe } from '../sitio/lectura.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { jsonldDe } from '../sitio/jsonld.js';

export const ruta = 'user-guide.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'article';
export const jsonld = jsonldDe(ruta);
export const scripts = ['user-guide/formulario.js'];
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.userGuide.title'), descripcion: t('meta.userGuide.description'),
    ogTitulo: t('meta.userGuide.ogTitle'), ogDescripcion: t('meta.userGuide.ogDescription'),
    twitterTitulo: t('meta.userGuide.twitterTitle'), twitterDescripcion: t('meta.userGuide.twitterDescription'),
  });
}

// El índice lateral: las secciones de hoy, con sus ids.
const INDICE = ['installation', 'getting-started', 'verdict', 'breakdown', 'invoiced', 'context', 'from-shopify', 'settings',
  'subscription', 'troubleshooting', 'report-connector', 'faq'];
const claveNav = (id) => id.replace(/-(\w)/g, (m, c) => c.toUpperCase());

// Lo que recibe Web3Forms, igual que en main (contracts/formulario-y-medicion.md): la vuelta, en inglés en todos los
// idiomas, como hoy.
const WEB3FORMS = 'https://api.web3forms.com/submit';
const OCULTOS = [
  { nombre: 'access_key', valor: '9741a17f-91d5-420a-85eb-4c4a988d83d9' },
  { nombre: 'subject', valor: 'Connector report — Odoo-Shopify Order Check' },
  { nombre: 'src', valor: 'user-guide' },
  { nombre: 'redirect', valor: 'https://integrationnode.com/shopify-odoo/user-guide.html#report-connector' },
];

export function conector(ctx) {
  const { t } = ctx;
  const k = (x) => t(`userGuide.reportConnector.${x}`);
  const correo = html`<a href="mailto:${SOPORTE}">${SOPORTE}</a>`;
  return formulario({
    id: 'connector-form', variante: 'guia', accion: WEB3FORMS, ocultos: OCULTOS, senuelo: 'botcheck',
    campos: [
      { tipo: 'texto', id: 'rc-name', nombre: 'name', etiqueta: k('nameLabel'), obligatorio: true, autocompletar: 'name', error: k('nameError') },
      { tipo: 'texto', id: 'rc-email', nombre: 'email', etiqueta: k('emailLabel'), obligatorio: true, tipoInput: 'email', autocompletar: 'email', error: k('emailError') },
      { tipo: 'area', id: 'rc-connector', nombre: 'connector', etiqueta: k('connectorLabel'), obligatorio: true, filas: 5, error: k('connectorError'), pista: k('connectorHint') },
    ],
    enviar: { texto: k('submit'), enviando: k('sending') },
    errorRed: html`${k('error')} ${correo}.`,
    gracias: k('success'),
  });
}

export function cuerpo(ctx) {
  const { t } = ctx;
  const nota = notaDe(ctx);
  return html`${cabeceraShopify(ctx, { activa: 'guide', boton: 'userguide_navbar' })}
${lecturaGuia({
    titulo: t('userGuide.header.title'), subtitulo: t('userGuide.header.subtitle'),
    indice: { titulo: t('userGuide.quickNav'), entradas: INDICE.map((id) => ({ href: `#${id}`, texto: t(`userGuide.nav.${claveNav(id)}`) })) },
    contenido: html`
      <section id="installation">
          <h2>${t("userGuide.installation.title")}</h2>
          <h3>${t("userGuide.installation.prerequisites")}</h3>
          <ul>
              <li><strong>${t("userGuide.installation.chromeLabel")}</strong>: <span>${t("userGuide.installation.chromeVersion")}</span></li>
              <li><strong>${t("userGuide.installation.odooLabel")}</strong>: <span>${t("userGuide.installation.odooVersion")}</span></li>
              <li><strong>${t("userGuide.installation.shopifyLabel")}</strong>: <span>${t("userGuide.installation.shopifyVersion")}</span></li>
          </ul>
          <h3>${t("userGuide.installation.stepsTitle")}</h3>
          <ol class="pasos">
              <li><strong>${t("userGuide.installation.step1Title")}</strong><span>${t("userGuide.installation.step1Desc")}</span></li>
              <li><strong>${t("userGuide.installation.step2Title")}</strong><span>${t("userGuide.installation.step2Desc")}</span></li>
              <li><strong>${t("userGuide.installation.step3Title")}</strong><span>${t("userGuide.installation.step3Desc")}</span></li>
              <li><strong>${t("userGuide.installation.step4Title")}</strong><span>${t("userGuide.installation.step4Desc")}</span></li>
          </ol>
          ${nota('info', html`<p><strong>${t("userGuide.installation.noteTitle")}</strong></p> <span>${t("userGuide.installation.noteDesc")}</span>`)}
      </section>

      <section id="getting-started">
          <h2>${t("userGuide.gettingStarted.title")}</h2>
          <p>${t("userGuide.gettingStarted.intro")}</p>
          <ol class="pasos">
              <li><strong>${t("userGuide.gettingStarted.step1Title")}</strong><span>${t("userGuide.gettingStarted.step1Desc")}</span></li>
              <li><strong>${t("userGuide.gettingStarted.step2Title")}</strong><span>${t("userGuide.gettingStarted.step2Desc")}</span></li>
              <li><strong>${t("userGuide.gettingStarted.step3Title")}</strong><span>${t("userGuide.gettingStarted.step3Desc")}</span></li>
          </ol>
          ${nota('info', html`<p><strong>${t("userGuide.gettingStarted.zeroConfigTitle")}</strong></p> <span>${t("userGuide.gettingStarted.zeroConfigDesc")}</span>`)}
          ${nota('info', html`<p><strong>${t("userGuide.gettingStarted.readOnlyTitle")}</strong></p> <span>${t("userGuide.gettingStarted.readOnlyDesc")}</span>`)}
      </section>

      <section id="verdict">
          <h2>${t("userGuide.verdict.title")}</h2>
          <p>${t("userGuide.verdict.intro")}</p>
          <ul>
              <li><strong>${t("userGuide.verdict.matchLabel")}</strong>: <span>${t("userGuide.verdict.matchDesc")}</span></li>
              <li><strong>${t("userGuide.verdict.mismatchLabel")}</strong>: <span>${t("userGuide.verdict.mismatchDesc")}</span></li>
              <li><strong>${t("userGuide.verdict.errorLabel")}</strong>: <span>${t("userGuide.verdict.errorDesc")}</span></li>
          </ul>
          <h3>${t("userGuide.verdict.expandTitle")}</h3>
          <p>${t("userGuide.verdict.expandDesc")}</p>
      </section>

      <section id="breakdown">
          <h2>${t("userGuide.breakdown.title")}</h2>
          <p>${t("userGuide.breakdown.intro")}</p>
          <ul>
              <li><strong>${t("userGuide.breakdown.totalsLabel")}</strong>: <span>${t("userGuide.breakdown.totalsDesc")}</span></li>
              <li><strong>${t("userGuide.breakdown.taxesLabel")}</strong>: <span>${t("userGuide.breakdown.taxesDesc")}</span></li>
              <li><strong>${t("userGuide.breakdown.quantitiesLabel")}</strong>: <span>${t("userGuide.breakdown.quantitiesDesc")}</span></li>
              <li><strong>${t("userGuide.breakdown.linesLabel")}</strong>: <span>${t("userGuide.breakdown.linesDesc")}</span></li>
              <li><strong>${t("userGuide.breakdown.addressesLabel")}</strong>: <span>${t("userGuide.breakdown.addressesDesc")}</span></li>
          </ul>
          ${nota('info', html`<p><strong>${t("userGuide.breakdown.severityTitle")}</strong></p> <span>${t("userGuide.breakdown.severityDesc")}</span>`)}
      </section>

      <section id="invoiced">
          <h2>${t("userGuide.invoiced.title")}</h2>
          <p>${t("userGuide.invoiced.intro")}</p>
          <h3>${t("userGuide.invoiced.whyTitle")}</h3>
          <p>${t("userGuide.invoiced.whyDesc")}</p>
          <h3>${t("userGuide.invoiced.howTitle")}</h3>
          <ul>
              <li><strong>${t("userGuide.invoiced.odooSideLabel")}</strong>: <span>${t("userGuide.invoiced.odooSideDesc")}</span></li>
              <li><strong>${t("userGuide.invoiced.shopifySideLabel")}</strong>: <span>${t("userGuide.invoiced.shopifySideDesc")}</span></li>
          </ul>
          ${nota('info', html`<p><strong>${t("userGuide.invoiced.preInvoiceTitle")}</strong></p> <span>${t("userGuide.invoiced.preInvoiceDesc")}</span>`)}
      </section>

      <section id="context">
          <h2>${t("userGuide.context.title")}</h2>
          <p>${t("userGuide.context.intro")}</p>
          <ul>
              <li><strong>${t("userGuide.context.refundsLabel")}</strong>: <span>${t("userGuide.context.refundsDesc")}</span></li>
              <li><strong>${t("userGuide.context.returnsLabel")}</strong>: <span>${t("userGuide.context.returnsDesc")}</span></li>
              <li><strong>${t("userGuide.context.editsLabel")}</strong>: <span>${t("userGuide.context.editsDesc")}</span></li>
          </ul>
          <h3>${t("userGuide.context.cancelledTitle")}</h3>
          <p>${t("userGuide.context.cancelledDesc")}</p>
          ${nota('info', html`<p><strong>${t("userGuide.context.noteTitle")}</strong></p> <span>${t("userGuide.context.noteDesc")}</span>`)}
      </section>

      <section id="from-shopify">
          <h2>${t("userGuide.fromShopify.title")}</h2>
          <p>${t("userGuide.fromShopify.intro")}</p>
          <h3>${t("userGuide.fromShopify.howTitle")}</h3>
          <ol class="pasos">
              <li>${t("userGuide.fromShopify.step1")}</li>
              <li>${t("userGuide.fromShopify.step2")}</li>
              <li>${t("userGuide.fromShopify.step3")}</li>
          </ol>
          ${nota('aviso', html`<p><strong>${t("userGuide.fromShopify.notLearnedTitle")}</strong></p> <span>${t("userGuide.fromShopify.notLearnedDesc")}</span>`)}
      </section>

      <section id="settings">
          <h2>${t("userGuide.settings.title")}</h2>
          <p>${t("userGuide.settings.intro")}</p>
          <h3>${t("userGuide.settings.whereTitle")}</h3>
          <ul>
              <li><strong>${t("userGuide.settings.popupLabel")}</strong>: <span>${t("userGuide.settings.popupDesc")}</span></li>
              <li><strong>${t("userGuide.settings.gearLabel")}</strong>: <span>${t("userGuide.settings.gearDesc")}</span></li>
          </ul>
          <h3>${t("userGuide.settings.whatTitle")}</h3>
          <ul>
              <li><strong>${t("userGuide.settings.what1Label")}</strong>: <span>${t("userGuide.settings.what1Desc")}</span></li>
              <li><strong>${t("userGuide.settings.what2Label")}</strong>: <span>${t("userGuide.settings.what2Desc")}</span></li>
              <li><strong>${t("userGuide.settings.what3Label")}</strong>: <span>${t("userGuide.settings.what3Desc")}</span></li>
              <li><strong>${t("userGuide.settings.what4Label")}</strong>: <span>${t("userGuide.settings.what4Desc")}</span></li>
          </ul>
          <h3>${t("userGuide.settings.diagnosticsTitle")}</h3>
          <p>${t("userGuide.settings.diagnosticsDesc")}</p>
          <ul>
              <li>${t("userGuide.settings.diag1")}</li>
              <li>${t("userGuide.settings.diag2")}</li>
              <li>${t("userGuide.settings.diag3")}</li>
              <li>${t("userGuide.settings.diag4")}</li>
          </ul>
      </section>

      <section id="subscription">
          <h2>${t("userGuide.subscription.title")}</h2>

          <h3>${t("userGuide.subscription.trialTitle")}</h3>
          <p>${t("userGuide.subscription.trialDesc")}</p>

          <h3>${t("userGuide.subscription.plansTitle")}</h3>
          <ul>
              <li><strong>${t("userGuide.subscription.starterLabel")}</strong>: <span>${t("userGuide.subscription.starterDesc")}</span></li>
              <li><strong>${t("userGuide.subscription.growthLabel")}</strong>: <span>${t("userGuide.subscription.growthDesc")}</span></li>
              <li><strong>${t("userGuide.subscription.agencyLabel")}</strong>: <span>${t("userGuide.subscription.agencyDesc")}</span></li>
          </ul>

          <h3>${t("userGuide.subscription.buyTitle")}</h3>
          <ol class="pasos">
              <li>${t("userGuide.subscription.buyStep1")}</li>
              <li>${t("userGuide.subscription.buyStep2")}</li>
              <li>${t("userGuide.subscription.buyStep3")}</li>
          </ol>

          <h3>${t("userGuide.subscription.activateTitle")}</h3>
          <ol class="pasos">
              <li>${t("userGuide.subscription.activateStep1")}</li>
              <li>${t("userGuide.subscription.activateStep2")}</li>
              <li>${t("userGuide.subscription.activateStep3")}</li>
          </ol>
          ${nota('info', html`<p><strong>${t("userGuide.subscription.companyWideTitle")}</strong></p> <span>${t("userGuide.subscription.companyWideDesc")}</span>`)}

          <h3>${t("userGuide.subscription.manageTitle")}</h3>
          <p>${t("userGuide.subscription.manageDesc")}</p>
          <ol class="pasos">
              <li>${t("userGuide.subscription.manageStep1")}</li>
              <li>${t("userGuide.subscription.manageStep2")}</li>
              <li>${t("userGuide.subscription.manageStep3")}</li>
          </ol>
          <p>${t("userGuide.subscription.manageNote")}</p>
      </section>

      <section id="troubleshooting">
          <h2>${t("userGuide.troubleshooting.title")}</h2>

          <h3>${t("userGuide.troubleshooting.noSessionTitle")}</h3>
          <p>${t("userGuide.troubleshooting.noSessionDesc")}</p>
          <ol>
              <li>${t("userGuide.troubleshooting.noSessionStep1")}</li>
              <li>${t("userGuide.troubleshooting.noSessionStep2")}</li>
              <li>${t("userGuide.troubleshooting.noSessionStep3")}</li>
          </ol>

          <h3>${t("userGuide.troubleshooting.notLinkedTitle")}</h3>
          <ul>
              <li><strong>${t("userGuide.troubleshooting.notLinked1Label")}</strong>: <span>${t("userGuide.troubleshooting.notLinked1Desc")}</span></li>
              <li><strong>${t("userGuide.troubleshooting.notLinked2Label")}</strong>: <span>${t("userGuide.troubleshooting.notLinked2Desc")}</span></li>
          </ul>

          <h3>${t("userGuide.troubleshooting.notDetectedTitle")}</h3>
          <ul>
              <li><strong>${t("userGuide.troubleshooting.notDetected1Label")}</strong>: <span>${t("userGuide.troubleshooting.notDetected1Desc")}</span></li>
              <li><strong>${t("userGuide.troubleshooting.notDetected2Label")}</strong>: <span>${t("userGuide.troubleshooting.notDetected2Desc")}</span></li>
          </ul>

          <h3>${t("userGuide.troubleshooting.panelTitle")}</h3>
          <ol>
              <li><strong>${t("userGuide.troubleshooting.panelReload")}</strong>: <span>${t("userGuide.troubleshooting.panelReloadDesc")}</span></li>
              <li><strong>${t("userGuide.troubleshooting.panelEnabled")}</strong>: <span>${t("userGuide.troubleshooting.panelEnabledDesc")}</span></li>
          </ol>
          ${nota('info', html`<p><strong>${t("userGuide.troubleshooting.noteTitle")}</strong></p> <span>${t("userGuide.troubleshooting.noteDesc")}</span>`)}
      </section>

      <section id="report-connector">
          <h2>${t("userGuide.reportConnector.title")}</h2>
          <p>${t("userGuide.reportConnector.intro")}</p>
          <p>${t("userGuide.reportConnector.intro2")}</p>

          <h3>${t("userGuide.reportConnector.helpsTitle")}</h3>
          <ul>
              <li>${t("userGuide.reportConnector.helps1")}</li>
              <li>${t("userGuide.reportConnector.helps2")}</li>
              <li>${t("userGuide.reportConnector.helps3")}</li>
          </ul>

          ${conector(ctx)}
      </section>

      <section id="faq">
          <h2>${t("userGuide.faq.title")}</h2>
          <h3>${t("userGuide.faq.generalTitle")}</h3>
          <h4>${t("userGuide.faq.q1")}</h4>
              <p>${t("userGuide.faq.a1")}</p>
          <h4>${t("userGuide.faq.q2")}</h4>
              <p>${t("userGuide.faq.a2")}</p>
          <h4>${t("userGuide.faq.q3")}</h4>
              <p>${t("userGuide.faq.a3")}</p>
          <h3>${t("userGuide.faq.subscriptionTitle")}</h3>
          <h4>${t("userGuide.faq.q4")}</h4>
              <p>${t("userGuide.faq.a4")}</p>
          <h4>${t("userGuide.faq.q5")}</h4>
              <p>${t("userGuide.faq.a5")}</p>
          <h3>${t("userGuide.faq.privacyTitle")}</h3>
          <h4>${t("userGuide.faq.q6")}</h4>
              <p>${t("userGuide.faq.a6")}</p>
          <h4>${t("userGuide.faq.q7")}</h4>
              <p>${t("userGuide.faq.a7")}</p>
      </section>

      <section>
          <h2>${t("userGuide.help.title")}</h2>
          <h3>${t("userGuide.help.contactSupport")}</h3>
          <p>${t("userGuide.help.contactDesc")}</p>
          <ul>
              <li><strong>${t("userGuide.help.emailLabel")}</strong>: <a href="mailto:odoointegrations.team@gmail.com">odoointegrations.team@gmail.com</a></li>
              <li>${t("userGuide.help.includeVersion")}</li>
              <li>${t("userGuide.help.includeScreenshots")}</li>
          </ul>
      </section>`,
  })}
${pieShopify(ctx)}`;
}
