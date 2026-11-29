// Datos de SEO de toda la web: títulos, descripciones, canonical y datos estructurados.
// Cambiar un texto aquí lo cambia en todas las páginas de ese tipo.

export const SITE_URL = 'https://www.gartalia.com';
export const MARCA = 'Gartalia';
export const ID_EMPRESA = `${SITE_URL}/#empresa`;
export const TELEFONO = '+34657170847';
export const FICHA_GOOGLE = 'https://www.google.com/maps?cid=16804389010768211644';

// Imagen que sale al compartir la web (WhatsApp, redes) y la que ve Google como imagen de la empresa.
// Desde el 07/10/2026, elegida por el usuario: la bota de un trepador con espuelas subiendo a una palmera, con degradado
// verde oscuro desde abajo y el logo completo en el centro (antes, una foto del equipo anterior posando).
// Si se cambia, usar un nombre de archivo nuevo: WhatsApp y Facebook guardan la imagen por su dirección.
export const IMAGEN_SOCIAL = {
  url: '/seo/poda-palmera-altura-gartalia-1200x630.jpg',
  width: 1200,
  height: 630,
  alt: 'Trepador subiendo a una palmera con espuelas, arnés y motosierra, con el logo de Gartalia',
};

// Nombre correcto de cada pueblo o urbanización, por slug de la URL.
// tipo: 'City' para municipios, 'Place' para urbanizaciones y barrios.
export const MUNICIPIOS = {
  albal: { nombre: 'Albal', tipo: 'City' },
  alboraya: { nombre: 'Alboraya', tipo: 'City' },
  alfafar: { nombre: 'Alfafar', tipo: 'City' },
  alginet: { nombre: 'Alginet', tipo: 'City' },
  alzira: { nombre: 'Alzira', tipo: 'City' },
  benaguasil: { nombre: 'Benaguasil', tipo: 'City' },
  benifaio: { nombre: 'Benifaió', tipo: 'City' },
  betera: { nombre: 'Bétera', tipo: 'City' },
  burjassot: { nombre: 'Burjassot', tipo: 'City' },
  calicanto: { nombre: 'Calicanto', tipo: 'Place' },
  campoolivar: { nombre: 'Campolivar', tipo: 'Place' },
  canada: { nombre: 'La Cañada', tipo: 'Place' },
  casinos: { nombre: 'Casinos', tipo: 'City' },
  cheste: { nombre: 'Cheste', tipo: 'City' },
  chiva: { nombre: 'Chiva', tipo: 'City' },
  cullera: { nombre: 'Cullera', tipo: 'City' },
  eliana: { nombre: 'La Eliana', tipo: 'City' },
  gandia: { nombre: 'Gandia', tipo: 'City' },
  godella: { nombre: 'Godella', tipo: 'City' },
  liria: { nombre: 'Llíria', tipo: 'City' },
  manises: { nombre: 'Manises', tipo: 'City' },
  marines: { nombre: 'Marines', tipo: 'City' },
  mascamarena: { nombre: 'Mas Camarena', tipo: 'Place' },
  massarojos: { nombre: 'Massarrojos', tipo: 'Place' },
  mislata: { nombre: 'Mislata', tipo: 'City' },
  moncada: { nombre: 'Moncada', tipo: 'City' },
  montserrat: { nombre: 'Montserrat', tipo: 'City' },
  naquera: { nombre: 'Náquera', tipo: 'City' },
  olocau: { nombre: 'Olocau', tipo: 'City' },
  paterna: { nombre: 'Paterna', tipo: 'City' },
  picassent: { nombre: 'Picassent', tipo: 'City' },
  'pobla-de-vallbona': { nombre: 'La Pobla de Vallbona', tipo: 'City' },
  pucol: { nombre: 'Puçol', tipo: 'City' },
  ribarroja: { nombre: 'Riba-roja de Túria', tipo: 'City' },
  rocafort: { nombre: 'Rocafort', tipo: 'City' },
  santabarbara: { nombre: 'Santa Bárbara', tipo: 'Place' },
  sedavi: { nombre: 'Sedaví', tipo: 'City' },
  silla: { nombre: 'Silla', tipo: 'City' },
  'torre-en-conill': { nombre: 'Torre en Conill', tipo: 'Place' },
  torrent: { nombre: 'Torrent', tipo: 'City' },
  turis: { nombre: 'Turís', tipo: 'City' },
  valencia: { nombre: 'Valencia', tipo: 'City' },
  vilamarxant: { nombre: 'Vilamarxant', tipo: 'City' },

  // --- Ampliación del 28/11/2026 (decisión del usuario): las mismas tres páginas que el resto de pueblos. ---
  // nuevo: se generan con las rutas [slug] (app/municipios/[slug], app/poda-tala/poda/[slug] y app/poda-tala/tala/[slug]).
  // zona: qué texto y qué enlaces lleva el bloque de la zona de trabajo (lib/zonas.js).
  // en: nombre en la página en inglés (/en/slug), solo en los pueblos con muchos residentes extranjeros.

  // Costa Blanca: Marina Alta, Marina Baixa y Oliva
  javea: { nombre: 'Jávea', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Jávea' },
  denia: { nombre: 'Dénia', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Denia' },
  calpe: { nombre: 'Calpe', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Calpe' },
  moraira: { nombre: 'Moraira', tipo: 'Place', zona: 'costa-blanca', nuevo: true, en: 'Moraira' },
  benissa: { nombre: 'Benissa', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Benissa' },
  benitachell: { nombre: 'Benitachell', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Benitachell' },
  pedreguer: { nombre: 'Pedreguer', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Pedreguer' },
  'gata-de-gorgos': { nombre: 'Gata de Gorgos', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Gata de Gorgos' },
  jalon: { nombre: 'Jalón', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Jalón' },
  pego: { nombre: 'Pego', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Pego' },
  altea: { nombre: 'Altea', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Altea' },
  'alfaz-del-pi': { nombre: 'l’Alfàs del Pi', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Alfaz del Pi' },
  'la-nucia': { nombre: 'La Nucía', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'La Nucía' },
  polop: { nombre: 'Polop', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Polop' },
  finestrat: { nombre: 'Finestrat', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Finestrat' },
  benidorm: { nombre: 'Benidorm', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Benidorm' },
  oliva: { nombre: 'Oliva', tipo: 'City', zona: 'costa-blanca', nuevo: true, en: 'Oliva' },

  // La Font de la Figuera y alrededores: La Costera, la Vall d'Albaida, el Alto Vinalopó, Almansa y Caudete
  'font-de-la-figuera': { nombre: 'La Font de la Figuera', tipo: 'City', zona: 'costera', nuevo: true },
  moixent: { nombre: 'Moixent', tipo: 'City', zona: 'costera', nuevo: true },
  xativa: { nombre: 'Xàtiva', tipo: 'City', zona: 'costera', nuevo: true },
  ontinyent: { nombre: 'Ontinyent', tipo: 'City', zona: 'costera', nuevo: true },
  bocairent: { nombre: 'Bocairent', tipo: 'City', zona: 'costera', nuevo: true },
  villena: { nombre: 'Villena', tipo: 'City', zona: 'costera', nuevo: true },
  biar: { nombre: 'Biar', tipo: 'City', zona: 'costera', nuevo: true },
  'banyeres-de-mariola': { nombre: 'Banyeres de Mariola', tipo: 'City', zona: 'costera', nuevo: true },
  almansa: { nombre: 'Almansa', tipo: 'City', zona: 'costera', nuevo: true },
  caudete: { nombre: 'Caudete', tipo: 'City', zona: 'costera', nuevo: true },

  // Valencia: huecos cerca de la zona de siempre
  'san-antonio-de-benageber': { nombre: 'San Antonio de Benagéber', tipo: 'City', zona: 'valencia', nuevo: true },
  serra: { nombre: 'Serra', tipo: 'City', zona: 'valencia', nuevo: true },
  gilet: { nombre: 'Gilet', tipo: 'City', zona: 'valencia', nuevo: true },
  estivella: { nombre: 'Estivella', tipo: 'City', zona: 'valencia', nuevo: true },
  sagunto: { nombre: 'Sagunto', tipo: 'City', zona: 'valencia', nuevo: true },
  canet: { nombre: 'Canet d’en Berenguer', tipo: 'City', zona: 'valencia', nuevo: true },
  'el-puig': { nombre: 'El Puig', tipo: 'City', zona: 'valencia', nuevo: true },
  godelleta: { nombre: 'Godelleta', tipo: 'City', zona: 'valencia', nuevo: true },
  bunol: { nombre: 'Buñol', tipo: 'City', zona: 'valencia', nuevo: true },
  'siete-aguas': { nombre: 'Siete Aguas', tipo: 'City', zona: 'valencia', nuevo: true },
  pedralba: { nombre: 'Pedralba', tipo: 'City', zona: 'valencia', nuevo: true },
  montroi: { nombre: 'Montroi', tipo: 'City', zona: 'valencia', nuevo: true },

  // Provincia de Castellón
  castellon: { nombre: 'Castellón', tipo: 'City', zona: 'castellon', nuevo: true },
  benicassim: { nombre: 'Benicàssim', tipo: 'City', zona: 'castellon', nuevo: true, en: 'Benicàssim' },
  oropesa: { nombre: 'Oropesa del Mar', tipo: 'City', zona: 'castellon', nuevo: true, en: 'Oropesa del Mar' },
  borriol: { nombre: 'Borriol', tipo: 'City', zona: 'castellon', nuevo: true },
  cabanes: { nombre: 'Cabanes', tipo: 'City', zona: 'castellon', nuevo: true },
  vilafames: { nombre: 'Vilafamés', tipo: 'City', zona: 'castellon', nuevo: true },
  'vila-real': { nombre: 'Vila-real', tipo: 'City', zona: 'castellon', nuevo: true },
  burriana: { nombre: 'Burriana', tipo: 'City', zona: 'castellon', nuevo: true },
  'vall-d-uixo': { nombre: 'La Vall d’Uixó', tipo: 'City', zona: 'castellon', nuevo: true },
  onda: { nombre: 'Onda', tipo: 'City', zona: 'castellon', nuevo: true },
  nules: { nombre: 'Nules', tipo: 'City', zona: 'castellon', nuevo: true },
  segorbe: { nombre: 'Segorbe', tipo: 'City', zona: 'castellon', nuevo: true },
  altura: { nombre: 'Altura', tipo: 'City', zona: 'castellon', nuevo: true },
  navajas: { nombre: 'Navajas', tipo: 'City', zona: 'castellon', nuevo: true },
  jerica: { nombre: 'Jérica', tipo: 'City', zona: 'castellon', nuevo: true },
  viver: { nombre: 'Viver', tipo: 'City', zona: 'castellon', nuevo: true },
  alcora: { nombre: 'L’Alcora', tipo: 'City', zona: 'castellon', nuevo: true },
  vinaros: { nombre: 'Vinaròs', tipo: 'City', zona: 'castellon', nuevo: true, en: 'Vinaròs' },
  benicarlo: { nombre: 'Benicarló', tipo: 'City', zona: 'castellon', nuevo: true },
  peniscola: { nombre: 'Peñíscola', tipo: 'City', zona: 'castellon', nuevo: true, en: 'Peñíscola' },
  alcossebre: { nombre: 'Alcossebre', tipo: 'Place', zona: 'castellon', nuevo: true, en: 'Alcossebre' },
};

// Pueblos de antes que también tienen página en inglés (muchas familias extranjeras).
// Valencia no va aquí: su versión en inglés es la home en inglés (/en).
const EN_ANTIGUOS = { canada: 'La Cañada', eliana: 'La Eliana', betera: 'Bétera', pucol: 'Puçol' };
for (const [slug, en] of Object.entries(EN_ANTIGUOS)) MUNICIPIOS[slug].en = en;

// Pueblos que se generan con las rutas [slug] y pueblos con página en inglés, en el orden de arriba.
export const PUEBLOS_NUEVOS = Object.keys(MUNICIPIOS).filter((slug) => MUNICIPIOS[slug].nuevo);
export const PUEBLOS_EN = Object.keys(MUNICIPIOS).filter((slug) => MUNICIPIOS[slug].en);

function municipio(slug) {
  const datos = MUNICIPIOS[slug];
  if (!datos) throw new Error(`Municipio sin datos de SEO: ${slug}`);
  return datos;
}

// Cierra la descripción con la llamada a la acción solo si cabe en lo que muestra Google.
function conCierre(descripcion) {
  const completa = `${descripcion} Presupuesto sin compromiso.`;
  return completa.length <= 158 ? completa : descripcion;
}

// Añade la marca al final solo si el título no queda demasiado largo para Google.
function conMarca(titulo) {
  const completo = `${titulo} | ${MARCA}`;
  return completo.length <= 62 ? completo : titulo;
}

// idiomas: versiones de la página en cada idioma (hreflang), p. ej. { 'es-ES': '/municipios/javea', en: '/en/javea' }.
// locale: 'es_ES' en las páginas en español y 'en_GB' en las de inglés.
export function metadataPagina({ title, description, path, idiomas, locale = 'es_ES' }) {
  return {
    title,
    description,
    alternates: idiomas ? { canonical: path, languages: idiomas } : { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: MARCA,
      locale,
      type: 'website',
      images: [IMAGEN_SOCIAL],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [IMAGEN_SOCIAL.url],
    },
  };
}

// --- Páginas fijas ---

// Páginas que tienen versión en inglés: la home (su versión es /en) y los pueblos con «en» en MUNICIPIOS (/en/slug).
export const IDIOMAS_HOME = { 'es-ES': '/', en: '/en', 'x-default': '/' };
export function idiomasMunicipio(slug) {
  if (!MUNICIPIOS[slug]?.en) return undefined;
  return { 'es-ES': `/municipios/${slug}`, en: `/en/${slug}`, 'x-default': `/municipios/${slug}` };
}

export const metadataHome = metadataPagina({
  title: 'Gartalia | Poda y tala en altura en Valencia',
  description:
    'Poda y tala en altura de pinos, palmeras y árboles grandes junto a casas en Valencia. Con seguro de responsabilidad civil e informe técnico para el permiso.',
  path: '/',
  idiomas: IDIOMAS_HOME,
});

export const metadataPodaTala = metadataPagina({
  title: 'Poda y tala de árboles en Valencia | Empresa de tala en altura',
  description:
    'Poda y tala de pinos, palmeras y árboles peligrosos en Valencia. Te preparamos el informe para el permiso de tala y retiramos todos los restos.',
  path: '/poda-tala',
});

export const metadataAyuntamientos = metadataPagina({
  title: 'Poda y tala para ayuntamientos y empresas | Gartalia',
  description:
    'Poda y tala en altura de arbolado urbano, palmeras y parques para ayuntamientos, empresas y urbanizaciones. Contratos menores y licitaciones.',
  path: '/ayuntamientos',
});

export const metadataCookies = metadataPagina({
  title: 'Política de cookies | Gartalia',
  description: 'Qué cookies usa gartalia.com, para qué sirven y cómo cambiar tu elección.',
  path: '/legal/cookies',
});

export const metadataPrivacidad = metadataPagina({
  title: 'Política de privacidad | Gartalia',
  description: 'Cómo trata Gartalia los datos que nos envías al pedir presupuesto o dejarnos tu teléfono.',
  path: '/legal/privacidad',
});

// --- Páginas por municipio ---

export function metadataMunicipio(slug) {
  const { nombre } = municipio(slug);
  return metadataPagina({
    title: conMarca(`Jardineros en ${nombre}: poda y tala en altura`),
    description: conCierre(`Jardineros en ${nombre} especializados en poda y tala en altura de pinos, palmeras y árboles grandes. También desbrozamos parcelas.`),
    path: `/municipios/${slug}`,
    idiomas: idiomasMunicipio(slug),
  });
}

export function metadataPoda(slug) {
  const { nombre } = municipio(slug);
  return metadataPagina({
    title: conMarca(`Poda de árboles y palmeras en ${nombre}`),
    description: conCierre(`Poda en altura de pinos, palmeras y árboles grandes en ${nombre}. Cortes limpios que no dañan el árbol y recogemos todos los restos.`),
    path: `/poda-tala/poda/${slug}`,
  });
}

export function metadataTala(slug) {
  const { nombre } = municipio(slug);
  return metadataPagina({
    title: conMarca(`Tala de árboles y pinos en ${nombre}`),
    description: conCierre(`Talamos pinos, palmeras y árboles peligrosos en ${nombre}, también junto a casas. Te preparamos el informe para el permiso y lo dejamos todo limpio.`),
    path: `/poda-tala/tala/${slug}`,
  });
}

// --- Datos estructurados (JSON-LD) ---

const SERVICIOS = [
  'Poda en altura',
  'Tala de árboles y pinos',
  'Poda y tala de palmeras',
  'Tala de árboles peligrosos junto a viviendas',
  'Destoconado',
  'Retirada de bolsones de procesionaria',
  'Informe técnico para permisos de tala',
  'Desbroce y limpieza de parcelas',
];

function lugar(slug) {
  const { nombre, tipo } = municipio(slug);
  return { '@type': tipo, name: nombre };
}

export function jsonLdEmpresa() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#web`,
        url: `${SITE_URL}/`,
        name: MARCA,
        inLanguage: 'es-ES',
        publisher: { '@id': ID_EMPRESA },
      },
      {
        '@type': 'LocalBusiness',
        '@id': ID_EMPRESA,
        name: MARCA,
        description:
          'Empresa de Valencia especializada en poda y tala en altura de pinos, palmeras y árboles grandes, y en desbroce de parcelas.',
        url: `${SITE_URL}/`,
        telephone: TELEFONO,
        image: `${SITE_URL}${IMAGEN_SOCIAL.url}`,
        logo: `${SITE_URL}/seo/favicon_500x500.png`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: "Av. de l'Equador, 103",
          addressLocality: 'València',
          addressRegion: 'Valencia',
          postalCode: '46025',
          addressCountry: 'ES',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 39.4966513, longitude: -0.3937826 },
        hasMap: FICHA_GOOGLE,
        sameAs: [FICHA_GOOGLE],
        founder: { '@type': 'Person', name: 'Carlos Correa' },
        areaServed: Object.keys(MUNICIPIOS)
          .filter((slug) => MUNICIPIOS[slug].tipo === 'City')
          .map(lugar),
        knowsAbout: SERVICIOS,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios de Gartalia',
          itemListElement: SERVICIOS.map((nombre) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: nombre },
          })),
        },
      },
    ],
  };
}

function migas(...pasos) {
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

function servicio({ nombre, tipo, area, path }) {
  return {
    '@type': 'Service',
    name: nombre,
    serviceType: tipo,
    provider: { '@id': ID_EMPRESA },
    areaServed: area,
    url: `${SITE_URL}${path}`,
  };
}

export function jsonLdPodaTala() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      servicio({
        nombre: 'Poda y tala de árboles en Valencia',
        tipo: 'Poda y tala en altura',
        area: lugar('valencia'),
        path: '/poda-tala',
      }),
      migas(['Inicio', '/'], ['Poda y tala', '/poda-tala']),
    ],
  };
}

export function jsonLdAyuntamientos() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...servicio({
          nombre: 'Poda y tala en altura para ayuntamientos y empresas',
          tipo: 'Poda y tala de arbolado urbano',
          area: { '@type': 'AdministrativeArea', name: 'Comunitat Valenciana' },
          path: '/ayuntamientos',
        }),
        audience: { '@type': 'BusinessAudience', name: 'Ayuntamientos, empresas, urbanizaciones y comunidades de propietarios' },
      },
      migas(['Inicio', '/'], ['Ayuntamientos y empresas', '/ayuntamientos']),
    ],
  };
}

export function jsonLdMunicipio(slug) {
  const { nombre } = municipio(slug);
  const path = `/municipios/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      servicio({ nombre: `Poda y tala en altura en ${nombre}`, tipo: 'Poda y tala en altura', area: lugar(slug), path }),
      migas(['Inicio', '/'], [`Jardineros en ${nombre}`, path]),
    ],
  };
}

export function jsonLdPoda(slug) {
  const { nombre } = municipio(slug);
  const path = `/poda-tala/poda/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      servicio({ nombre: `Poda de árboles y palmeras en ${nombre}`, tipo: 'Poda de árboles', area: lugar(slug), path }),
      migas(['Inicio', '/'], ['Poda y tala', '/poda-tala'], [`Poda en ${nombre}`, path]),
    ],
  };
}

export function jsonLdTala(slug) {
  const { nombre } = municipio(slug);
  const path = `/poda-tala/tala/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      servicio({ nombre: `Tala de árboles y pinos en ${nombre}`, tipo: 'Tala de árboles', area: lugar(slug), path }),
      migas(['Inicio', '/'], ['Poda y tala', '/poda-tala'], [`Tala en ${nombre}`, path]),
    ],
  };
}
