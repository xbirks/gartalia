import Link from 'next/link';
import '../../components/location/location.scss';

import StandardButton from '../../buttons/standardButton.jsx';
import { enlaceWhatsApp } from '../../lib/whatsapp';
import { mensajeEn } from '../../lib/whatsapp-en';
import { MUNICIPIOS, PUEBLOS_EN } from '../../lib/seo';
import { TEXTO_PRESUPUESTO } from './textos';

// Bloque «zona de trabajo» en inglés, según la zona del pueblo (campo «zona» de MUNICIPIOS en lib/seo.js).
// Sin zona, el de Valencia. Los textos traducen los del bloque en español (components/location y lib/zonas.js).
const ZONAS = {
  'costa-blanca': {
    trabajamos: (
      <>
        We work across the Marina Alta and the Marina Baixa: <strong>Jávea, Denia, Moraira, Calpe, Benissa, Benitachell, Pedreguer, Gata de Gorgos, Jalón, Pego, Altea, Alfaz del Pi, La Nucía, Polop, Finestrat, Benidorm and Oliva</strong>, and in urbanisations such as Cumbre del Sol, El Tosalet, Les Rotes or Altea Hills.
      </>
    ),
    parrafo:
      'These are areas of villas with pines and palms that have grown far bigger than anyone expected, often on hillsides, with difficult access or right next to the house, the pool or the neighbour’s fence. That’s exactly the kind of work we do best.',
  },
  castellon: {
    trabajamos: (
      <>
        We work in <strong>Benicàssim, Oropesa del Mar, Vinaròs, Peñíscola, Alcossebre</strong> and the rest of the province of Castellón.
      </>
    ),
    parrafo:
      'It is a mountainous province, with villas and country houses surrounded by pine forest, where a large pine next to the house is a worry because of the wind and the risk of fire. That’s exactly the kind of work we do best.',
  },
  // Home en inglés: las tres zonas con páginas en inglés
  todas: {
    trabajamos: (
      <>
        We work in Valencia and the surrounding towns, such as <strong>La Cañada, La Eliana, Bétera and Puçol</strong>; on the Costa Blanca, in <strong>Jávea, Denia, Moraira, Calpe, Altea, Benidorm</strong> and nearby towns; and in the province of Castellón, in <strong>Benicàssim, Oropesa del Mar, Peñíscola, Alcossebre</strong> and more.
      </>
    ),
    parrafo:
      'These are areas of villas with pines and palms that have grown far bigger than anyone expected, often right next to the house, the pool or the neighbour’s fence. That’s exactly the kind of work we do best.',
  },
  valencia: {
    trabajamos: (
      <>
        We work in Valencia and the surrounding towns and urbanisations, such as <strong>La Cañada, La Eliana, Bétera and Puçol</strong>.
      </>
    ),
    parrafo:
      'These are areas of villas with pines and palms that, over twenty or thirty years, have grown far bigger than anyone expected, often right next to the house, the pool or the neighbour’s fence. That’s exactly the kind of work we do best.',
  },
};

// pueblo: nombre en inglés; zona: la de MUNICIPIOS (en la home, Valencia).
export default function Zona({ pueblo, zona }) {
  const textos = ZONAS[zona] || ZONAS.valencia;

  return (
    <div className="location__master">
      <h3 className="location__title">Where do you need us?</h3>
      <p className="location__description">
        {textos.trabajamos}
        <br></br><br></br>
        {textos.parrafo}
        <br></br><br></br>
        Send us a few photos on WhatsApp, in English if you like, or fill in the form. We come and take a look and give you the price before we start, with no obligation.
      </p>

      <div className="location__buttons">
        <StandardButton
          link={enlaceWhatsApp(`${mensajeEn("I'd like a quote for a tree", pueblo)} I'll send you some photos.`)}
          title="WhatsApp"
          style="standardButton"
        ></StandardButton>

        <StandardButton link="#presupuesto" title={TEXTO_PRESUPUESTO} style="emptyStandardButton"></StandardButton>
      </div>

      {/* Enlaces a todas las páginas en inglés */}
      <div className="location__seo-link">
        <Link href="/en">Tree surgeon in Valencia</Link>
        {PUEBLOS_EN.map((slug) => (
          <Link key={slug} href={`/en/${slug}`}>Tree surgeon in {MUNICIPIOS[slug].en}</Link>
        ))}
      </div>
    </div>
  );
}
