import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL, PUEBLOS_NUEVOS, PUEBLOS_EN } from './lib/seo';

// Sitemap generado en cada build a partir de las páginas que existen de verdad,
// para que nunca incluya direcciones que den error.

const existe = (...partes) => fs.existsSync(path.join(process.cwd(), 'app', ...partes));

// Pueblos con carpeta propia (los de siempre). Las carpetas [slug] son las rutas de los pueblos nuevos, que van aparte.
function subpaginas(carpeta) {
  const dir = path.join(process.cwd(), 'app', carpeta);
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('[') && fs.existsSync(path.join(dir, d.name, 'page.jsx')))
    .map((d) => `/${carpeta}/${d.name}`);
}

// Pueblos de la ampliación del 28/11/2026, generados con la ruta [slug] de esa carpeta.
function nuevos(carpeta) {
  return existe(carpeta, '[slug]', 'page.jsx') ? PUEBLOS_NUEVOS.map((slug) => `/${carpeta}/${slug}`) : [];
}

const ordenadas = (rutas) => [...rutas].sort();

export default function sitemap() {
  const rutas = [
    { path: '/', priority: 1 },
    { path: '/poda-tala', priority: 0.9 },
    ...(existe('ayuntamientos', 'page.jsx') ? [{ path: '/ayuntamientos', priority: 0.8 }] : []),
    ...ordenadas([...subpaginas('poda-tala/tala'), ...nuevos('poda-tala/tala')]).map((p) => ({ path: p, priority: 0.7 })),
    ...ordenadas([...subpaginas('poda-tala/poda'), ...nuevos('poda-tala/poda')]).map((p) => ({ path: p, priority: 0.7 })),
    ...ordenadas([...subpaginas('municipios'), ...nuevos('municipios')]).map((p) => ({ path: p, priority: 0.5 })),
    // Páginas en inglés: la home (/en) y una por pueblo con versión en inglés
    ...(existe('en', 'page.jsx') ? [{ path: '/en', priority: 0.8 }] : []),
    ...(existe('en', '[slug]', 'page.jsx') ? ordenadas(PUEBLOS_EN.map((slug) => `/en/${slug}`)).map((p) => ({ path: p, priority: 0.5 })) : []),
  ];

  return rutas.map(({ path: p, priority }) => ({
    url: `${SITE_URL}${p === '/' ? '/' : p}`,
    priority,
  }));
}
