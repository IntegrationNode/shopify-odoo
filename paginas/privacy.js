// La política de privacidad (privacy.html) con el sistema de diseño (spec 037, research R5): la plantilla de lectura de
// Gmail, con el texto tal cual (`privacyPage.*`) y el párrafo de la medición de la web (`privacyPage.website.*`, FR-014,
// aprobado por Laciel el 19-dic). Con la 036 fusionada cambia su texto. Al cambiar la política, cambia ACTUALIZADA.
import { html } from '@integrationnode/ui/html';
import { lecturaArticulo } from '@integrationnode/ui/piezas';
import { cabeceraShopify, pieShopify } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { jsonldDe } from '../sitio/jsonld.js';

export const ruta = 'privacy.html';
export const sistema = true;
export const prioridad = '0.3';
export const frecuencia = 'yearly';
export const ogTipo = 'article';
export const jsonld = jsonldDe(ruta);
// La fecha del día en que se publique la política con el párrafo de la web (FR-014); con la 036 se vuelve a fijar.
const ACTUALIZADA = 'December 19, 2026';
export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.privacy.title'), descripcion: t('meta.privacy.description'),
    ogTitulo: t('meta.privacy.ogTitle'), ogDescripcion: t('meta.privacy.ogDescription'),
    twitterTitulo: t('meta.privacy.twitterTitle'), twitterDescripcion: t('meta.privacy.twitterDescription'),
  });
}

export function cuerpo(ctx) {
  const { t } = ctx;
  return html`${cabeceraShopify(ctx, { boton: 'privacy_navbar' })}
${lecturaArticulo({
    titulo: t('privacyPage.title'), fecha: `${t('privacyPage.lastUpdated')}: ${ACTUALIZADA}`,
    contenido: html`
      <section>
          <h2>${t("privacyPage.overview.title")}</h2>
          <p>${t("privacyPage.overview.intro")}</p>
          <p>${t("privacyPage.overview.readOnly")}</p>
          <p><strong>${t("privacyPage.overview.developer")}</strong> IntegrationNode</p>
      </section>

      <section>
          <h2>${t("privacyPage.infoCollect.title")}</h2>
          <p>${t("privacyPage.infoCollect.intro")}</p>

          <h3>${t("privacyPage.infoCollect.odooData")}</h3>
          <p>${t("privacyPage.infoCollect.odooDataDesc")}</p>
          <ul>
              <li>${t("privacyPage.infoCollect.odooData1")}</li>
              <li>${t("privacyPage.infoCollect.odooData2")}</li>
              <li>${t("privacyPage.infoCollect.odooData3")}</li>
              <li>${t("privacyPage.infoCollect.odooData4")}</li>
          </ul>

          <h3>${t("privacyPage.infoCollect.shopifyData")}</h3>
          <p>${t("privacyPage.infoCollect.shopifyDataDesc")}</p>
          <ul>
              <li>${t("privacyPage.infoCollect.shopifyData1")}</li>
              <li>${t("privacyPage.infoCollect.shopifyData2")}</li>
              <li>${t("privacyPage.infoCollect.shopifyData3")}</li>
          </ul>
          <p><strong>${t("privacyPage.infoCollect.tokenNoteTitle")}</strong> <span>${t("privacyPage.infoCollect.tokenNote")}</span></p>

          <h3>${t("privacyPage.infoCollect.localData")}</h3>
          <p>${t("privacyPage.infoCollect.localDataDesc")}</p>
          <ul>
              <li>${t("privacyPage.infoCollect.localData1")}</li>
              <li>${t("privacyPage.infoCollect.localData2")}</li>
              <li>${t("privacyPage.infoCollect.localData3")}</li>
              <li>${t("privacyPage.infoCollect.localData4")}</li>
              <li>${t("privacyPage.infoCollect.localData5")}</li>
          </ul>
          <p><strong>${t("privacyPage.infoCollect.noOrderDataTitle")}</strong> <span>${t("privacyPage.infoCollect.noOrderData")}</span></p>
      </section>

      <section>
          <h2>${t("privacyPage.howWeUse.title")}</h2>
          <p>${t("privacyPage.howWeUse.intro")}</p>
          <ul>
              <li><strong>${t("privacyPage.howWeUse.compare")}</strong> <span>${t("privacyPage.howWeUse.compareDesc")}</span></li>
              <li><strong>${t("privacyPage.howWeUse.verdict")}</strong> <span>${t("privacyPage.howWeUse.verdictDesc")}</span></li>
              <li><strong>${t("privacyPage.howWeUse.caching")}</strong> <span>${t("privacyPage.howWeUse.cachingDesc")}</span></li>
              <li><strong>${t("privacyPage.howWeUse.licensing")}</strong> <span>${t("privacyPage.howWeUse.licensingDesc")}</span></li>
          </ul>
      </section>

      <section>
          <h2>${t("privacyPage.storage.title")}</h2>
          <p><strong>${t("privacyPage.storage.readOnly")}</strong> <span>${t("privacyPage.storage.readOnlyDesc")}</span></p>
          <p><strong>${t("privacyPage.storage.serviceWorker")}</strong> <span>${t("privacyPage.storage.serviceWorkerDesc")}</span></p>
          <p><strong>${t("privacyPage.storage.tokenInMemory")}</strong> <span>${t("privacyPage.storage.tokenInMemoryDesc")}</span></p>
          <p><strong>${t("privacyPage.storage.localOnly")}</strong> <span>${t("privacyPage.storage.localOnlyDesc")}</span></p>
          <p><strong>${t("privacyPage.storage.transmission")}</strong> <span>${t("privacyPage.storage.transmissionDesc")}</span></p>
      </section>

      <section>
          <h2>${t("privacyPage.thirdParty.title")}</h2>
          <h3>Polar (<span>${t("privacyPage.thirdParty.paymentProcessing")}</span>)</h3>
          <p>${t("privacyPage.thirdParty.polarIntro")}</p>
          <ul>
              <li>${t("privacyPage.thirdParty.polar1")}</li>
              <li>${t("privacyPage.thirdParty.polar2")}</li>
              <li>${t("privacyPage.thirdParty.polar3")}</li>
          </ul>
          <p>${t("privacyPage.thirdParty.licenseKeyNote")}</p>
          <p><strong>${t("privacyPage.thirdParty.polarPolicy")}</strong> <a href="https://polar.sh/legal/privacy" target="_blank">https://polar.sh/legal/privacy</a></p>
          <p><strong>${t("privacyPage.thirdParty.important")}</strong> <span>${t("privacyPage.thirdParty.importantDesc")}</span></p>

          <h3>PostHog (<span>${t("privacyPage.thirdParty.analytics")}</span>)</h3>
          <p>${t("privacyPage.thirdParty.posthogIntro")}</p>
          <ul>
              <li>${t("privacyPage.thirdParty.posthog1")}</li>
              <li>${t("privacyPage.thirdParty.posthog2")}</li>
              <li>${t("privacyPage.thirdParty.posthog3")}</li>
              <li>${t("privacyPage.thirdParty.posthog4")}</li>
          </ul>
          <p><strong>${t("privacyPage.thirdParty.posthogPolicy")}</strong> <a href="https://posthog.com/privacy" target="_blank">https://posthog.com/privacy</a></p>
          <p><strong>${t("privacyPage.thirdParty.optOut")}</strong> <span>${t("privacyPage.thirdParty.optOutDesc")}</span></p>
      </section>
      <section id="website">
          <h2>${t("privacyPage.website.title")}</h2>
          <p>${t("privacyPage.website.intro")}</p>
          <p>${t("privacyPage.website.extension")}</p>
          <p>${t("privacyPage.website.optOut")} <a href="https://tools.google.com/dlpage/gaoptout" target="_blank">https://tools.google.com/dlpage/gaoptout</a></p>
      </section>

      <section>
          <h2>${t("privacyPage.dataSharing.title")}</h2>
          <p><strong>${t("privacyPage.dataSharing.noShare")}</strong></p>
          <p>${t("privacyPage.dataSharing.onlyWith")}</p>
          <ul>
              <li><strong>${t("privacyPage.dataSharing.yourOdoo")}</strong> <span>${t("privacyPage.dataSharing.yourOdooDesc")}</span></li>
              <li><strong>${t("privacyPage.dataSharing.yourShopify")}</strong> <span>${t("privacyPage.dataSharing.yourShopifyDesc")}</span></li>
              <li><strong>Polar:</strong> <span>${t("privacyPage.dataSharing.polarDesc")}</span></li>
              <li><strong>PostHog (EU):</strong> <span>${t("privacyPage.dataSharing.posthogDesc")}</span></li>
          </ul>
          <p>${t("privacyPage.dataSharing.doesNot")}</p>
          <ul>
              <li>${t("privacyPage.dataSharing.notSell")}</li>
              <li>${t("privacyPage.dataSharing.notAdvertising")}</li>
              <li>${t("privacyPage.dataSharing.notDeveloper")}</li>
          </ul>
      </section>

      <section>
          <h2>${t("privacyPage.permissions.title")}</h2>
          <p>${t("privacyPage.permissions.intro")}</p>

          <h3>${t("privacyPage.permissions.required")}</h3>
          <ul>
              <li><strong>storage:</strong> <span>${t("privacyPage.permissions.storage")}</span></li>
              <li><strong>host_permissions (*.myshopify.com):</strong> <span>${t("privacyPage.permissions.hostShopify")}</span></li>
              <li><strong>host_permissions (*.odoo.com / Odoo.sh):</strong> <span>${t("privacyPage.permissions.hostOdoo")}</span></li>
              <li><strong>host_permissions (api.polar.sh):</strong> <span>${t("privacyPage.permissions.hostPolar")}</span></li>
              <li><strong>optional_host_permissions (https://*/*):</strong> <span>${t("privacyPage.permissions.hostOptional")}</span></li>
          </ul>

          <h3>${t("privacyPage.permissions.why")}</h3>
          <p>${t("privacyPage.permissions.whyIntro")}</p>
          <ul>
              <li>${t("privacyPage.permissions.why1")}</li>
              <li>${t("privacyPage.permissions.why2")}</li>
              <li>${t("privacyPage.permissions.why3")}</li>
          </ul>
          <p><strong>${t("privacyPage.permissions.note")}</strong> <span>${t("privacyPage.permissions.noteDesc")}</span></p>
      </section>

      <section>
          <h2>${t("privacyPage.rights.title")}</h2>
          <p>${t("privacyPage.rights.intro")}</p>
          <ul>
              <li><strong>${t("privacyPage.rights.access")}</strong> <span>${t("privacyPage.rights.accessDesc")}</span></li>
              <li><strong>${t("privacyPage.rights.deletion")}</strong> <span>${t("privacyPage.rights.deletionDesc")}</span></li>
              <li><strong>${t("privacyPage.rights.portability")}</strong> <span>${t("privacyPage.rights.portabilityDesc")}</span></li>
              <li><strong>${t("privacyPage.rights.control")}</strong> <span>${t("privacyPage.rights.controlDesc")}</span></li>
          </ul>
      </section>

      <section>
          <h2>${t("privacyPage.retention.title")}</h2>
          <p>${t("privacyPage.retention.intro")}</p>
          <ul>
              <li><strong>${t("privacyPage.retention.localData")}</strong> <span>${t("privacyPage.retention.localDataDesc")}</span></li>
              <li><strong>${t("privacyPage.retention.cachedData")}</strong> <span>${t("privacyPage.retention.cachedDataDesc")}</span></li>
              <li><strong>${t("privacyPage.retention.orderData")}</strong> <span>${t("privacyPage.retention.orderDataDesc")}</span></li>
          </ul>
          <p>${t("privacyPage.retention.uninstall")}</p>
      </section>

      <section>
          <h2>${t("privacyPage.children.title")}</h2>
          <p>${t("privacyPage.children.desc")}</p>
      </section>

      <section>
          <h2>${t("privacyPage.changes.title")}</h2>
          <p>${t("privacyPage.changes.desc1")}</p>
          <p>${t("privacyPage.changes.desc2")}</p>
      </section>

      <section>
          <h2>${t("privacyPage.contact.title")}</h2>
          <p>${t("privacyPage.contact.desc")}</p>
          <p><strong>${t("privacyPage.overview.developer")}</strong> IntegrationNode<br>
          <strong>Email:</strong> odoointegrations.team@gmail.com</p>
      </section>

      <section>
          <h2>${t("privacyPage.legal.title")}</h2>
          <p>${t("privacyPage.legal.desc1")}</p>
          <p>${t("privacyPage.legal.desc2")}</p>
      </section>`,
  })}
${pieShopify(ctx)}`;
}
