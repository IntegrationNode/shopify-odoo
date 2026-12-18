// Los tres planes de la web de Shopify (spec 037, data-model «Plan»), en un solo sitio para que la portada y Precios
// no se separen. Los importes son los de hoy (`data-monthly` / `data-annual` de src/pricing.html de main); el
// anterior del anual, 12 × el mensual (tablero ShopifyPreciosAnual). Los textos, de `pricingPage.<id>.*`; el alcance
// es su `feature1`. El utm_content es de la tabla (`home_pricing`, `pricing_plans`), no del plan (research R8).
export const PLANES = [
  { id: 'starter', mensual: 19, anual: 190, anterior: 228, destacado: false, incluye: ['feature1', 'feature2', 'feature3', 'feature4', 'feature5', 'feature6'], encabezado: 'featuresIncluded' },
  { id: 'growth', mensual: 39, anual: 390, anterior: 468, destacado: true, incluye: ['feature1', 'feature2', 'feature3', 'feature4'], encabezado: 'everythingInStarter' },
  { id: 'agency', mensual: 79, anual: 790, anterior: 948, destacado: false, incluye: ['feature1', 'feature2', 'feature3', 'feature4'], encabezado: 'everythingInGrowth' },
];

/** Lo que incluyen todos los planes (`pricingPage.comparison.*`), en el orden de la tabla de hoy. */
export const INCLUYE_TODOS = ['fieldByField', 'globalVerdict', 'invoicedVerdict', 'refundContext', 'zeroConfig', 'readOnly', 'cancelledDetection', 'companyWide'];
