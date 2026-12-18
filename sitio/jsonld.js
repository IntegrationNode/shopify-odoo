// JSON-LD de una página (research R12, R15): los bloques en inglés de la página; por idioma, sustituidos con
// schemas/<idioma>/<ruta>.json como hacía patch-schemas.js (por @graph o por @type); y encima, en todos los
// idiomas, lo que la página genera desde datos/ (reseñas, preguntas).
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const copia = (o) => JSON.parse(JSON.stringify(o));

export function schemasDe(raiz, idioma, ruta) {
  const f = join(raiz, 'schemas', idioma, ruta.replace(/\.html$/, '.json'));
  if (!existsSync(f)) return [];
  const s = JSON.parse(readFileSync(f, 'utf8'));
  return Array.isArray(s) ? s : [s];
}

export function bloquesJsonLd(ctx, mod) {
  const bloques = (mod.jsonld || []).map(copia);
  const schemas = schemasDe(ctx.config.raiz, ctx.idioma, ctx.ruta);
  const grafo = schemas.find((s) => s['@graph']);
  const porTipo = Object.fromEntries(schemas.filter((s) => !s['@graph'] && s['@type']).map((s) => [s['@type'], s]));
  const traducidos = bloques.map((b) => (b['@graph'] && grafo ? copia(grafo) : porTipo[b['@type']] ? copia(porTipo[b['@type']]) : b));
  return mod.jsonldDatos ? mod.jsonldDatos(ctx, traducidos) : traducidos;
}

// Texto de locales/ para el JSON-LD: tal cual (sin la tipografía de lo que se ve) y con el mismo error del build
// si falta la clave.
const diccionarios = new Map();
export function texto(ctx, clave, idioma = ctx.idioma) {
  const f = join(ctx.config.raiz, 'locales', `${idioma}.json`);
  const cuando = statSync(f).mtimeMs;
  if (diccionarios.get(f)?.cuando !== cuando) diccionarios.set(f, { cuando, d: JSON.parse(readFileSync(f, 'utf8')) });
  const v = clave.split('.').reduce((o, k) => (o == null ? o : o[k]), diccionarios.get(f).d);
  if (typeof v !== 'string') throw new Error(`${ctx.ruta} [${idioma}]: falta la clave «${clave}» (JSON-LD)`);
  return v;
}

// Los bloques de hoy de cada ruta (spec 037, research R2): en inglés en los 8 idiomas, como los publicaba main
// (scripts/patch-schemas.js no hacía nada: no hay schemas/). Sacados del inventario de main a datos/jsonld.json;
// traducirlos es de la spec de contenido.
const HOY = JSON.parse(readFileSync(new URL('../datos/jsonld.json', import.meta.url), 'utf8'));
export const jsonldDe = (ruta) => HOY[ruta] || [];
