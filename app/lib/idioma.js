// Idioma de cada página según su dirección, y la página equivalente en el otro idioma.
// Las páginas en inglés son la home (/en) y los pueblos con «en» en MUNICIPIOS (/en/slug).
import { MUNICIPIOS } from './seo';

// Solo /en y lo que cuelga de /en/ (no, por ejemplo, una futura /entrada).
export const esRutaInglesa = (ruta) => /^\/en(\/|$)/.test(ruta || '');

// Devuelve la misma página en el otro idioma, o null si no tiene: / ⇄ /en y /municipios/slug ⇄ /en/slug.
export function otraVersion(ruta) {
  const limpia = (ruta || '/').replace(/\/+$/, '') || '/';
  if (limpia === '/') return '/en';
  if (limpia === '/en') return '/';
  const [, carpeta, slug, resto] = limpia.split('/');
  if (resto !== undefined || !MUNICIPIOS[slug]?.en) return null;
  if (carpeta === 'en') return `/municipios/${slug}`;
  if (carpeta === 'municipios') return `/en/${slug}`;
  return null;
}
