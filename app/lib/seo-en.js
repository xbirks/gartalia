// SEO de las páginas en inglés (/en y /en/slug): títulos, descripciones, canonical, hreflang y datos estructurados.
// Los datos de cada pueblo (nombre en inglés, zona) están en seo.js; aquí solo van los textos en inglés.
import { MUNICIPIOS, MARCA, SITE_URL, ID_EMPRESA, IDIOMAS_HOME, idiomasMunicipio, metadataPagina } from './seo';

function puebloEn(slug) {
  const datos = MUNICIPIOS[slug];
  if (!datos?.en) throw new Error(`Pueblo sin página en inglés: ${slug}`);
  return datos;
}

// Google corta los títulos de más de unos 60 caracteres: la marca va al final solo si cabe.
function conMarca(titulo) {
  const completo = `${titulo} | ${MARCA}`;
  return completo.length <= 60 ? completo : titulo;
}

// Lo mismo con la descripción (158 caracteres como máximo).
function conCierre(descripcion) {
  const completa = `${descripcion} Free quote.`;
  return completa.length <= 158 ? completa : descripcion;
}

// --- Metadatos ---

export const metadataHomeEn = metadataPagina({
  title: conMarca('Tree surgeon in Valencia: pruning and felling'),
  description:
    'Tree pruning and felling of tall pines, palms and large trees next to homes in Valencia. Public liability insurance and a report for the felling permit.',
  path: '/en',
  idiomas: IDIOMAS_HOME,
  locale: 'en_GB',
});

export function metadataPuebloEn(slug) {
  const { en } = puebloEn(slug);
  return metadataPagina({
    title: conMarca(`Tree surgeon in ${en}: pruning and felling`),
    description: conCierre(
      `Tree pruning and felling in ${en}: tall pines, palms and large trees next to homes. Public liability insurance. We understand English.`
    ),
    path: `/en/${slug}`,
    idiomas: idiomasMunicipio(slug),
    locale: 'en_GB',
  });
}

// --- Datos estructurados (JSON-LD) ---
// La empresa (LocalBusiness) ya la pone el layout raíz; aquí, el servicio de cada página y las migas.

function servicioEn({ nombre, area, path }) {
  return {
    '@type': 'Service',
    name: nombre,
    serviceType: 'Tree pruning and felling',
    inLanguage: 'en-GB',
    provider: { '@id': ID_EMPRESA },
    areaServed: area,
    url: `${SITE_URL}${path}`,
  };
}

function migasEn(...pasos) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: pasos.map(([nombre, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: nombre,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function jsonLdHomeEn() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      servicioEn({ nombre: 'Tree pruning and felling in Valencia', area: { '@type': 'City', name: 'Valencia' }, path: '/en' }),
      migasEn(['Home', '/en']),
    ],
  };
}

export function jsonLdPuebloEn(slug) {
  const { en, tipo } = puebloEn(slug);
  const path = `/en/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      servicioEn({ nombre: `Tree pruning and felling in ${en}`, area: { '@type': tipo, name: en }, path }),
      migasEn(['Home', '/en'], [`Tree surgeon in ${en}`, path]),
    ],
  };
}
