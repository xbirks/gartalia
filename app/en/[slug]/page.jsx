import '../../style.scss';
import JsonLd from '../../components/seo/jsonLd';
import Portada from '../componentes/portada';
import Resenas from '../componentes/resenas';
import Servicios from '../componentes/servicios';
import Empresas from '../componentes/empresas';
import Nosotros from '../componentes/nosotros';
import Presupuesto from '../componentes/formulario';
import Zona from '../componentes/zona';
import Otros from '../componentes/otros';
import { Preguntas, BannerPreguntas } from '../componentes/preguntas';
import TextosLargos from '../componentes/textosLargos';
import { BarraContacto } from '../../components/contacto/botonesContacto';
import { MUNICIPIOS, PUEBLOS_EN } from '../../lib/seo';
import { mensajeEn } from '../../lib/whatsapp-en';
import { metadataPuebloEn, jsonLdPuebloEn } from '../../lib/seo-en';

// Una página en inglés por cada pueblo con «en» en MUNICIPIOS (lib/seo.js). Cualquier otra /en/… da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PUEBLOS_EN.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  return metadataPuebloEn(params.slug);
}

// Igual que la página de un pueblo en español (app/municipios/eliana), incluido el div.master__gartalia que pone su layout.
// El bloque de la zona de trabajo va según la zona del pueblo: Costa Blanca, Castellón o, si no tiene, Valencia.
export default function PuebloIngles({ params }) {
  const { slug } = params;
  const { en: pueblo, zona = 'valencia' } = MUNICIPIOS[slug];

  return (
    <div className="master__gartalia" lang="en">
      <JsonLd data={jsonLdPuebloEn(slug)} />
      <div className="gartalia">
        <div className="master">
          <Portada pueblo={pueblo} />
          <Resenas />
          <Servicios pueblo={pueblo} />
          <Empresas />
          <Nosotros pueblo={pueblo} />
          <Presupuesto />
          <Zona pueblo={pueblo} zona={zona} />
        </div>
        <div className="other">
          <div className="masterOther">
            <Otros pueblo={pueblo} />
          </div>
        </div>
        <div className="faq" id="preguntas">
          <div className="masterFaq">
            <Preguntas />
          </div>
        </div>
        <BannerPreguntas />
        <div className="master">
          <TextosLargos pueblo={pueblo} />
        </div>
        <BarraContacto mensaje={mensajeEn("I'd like a quote for a tree", pueblo)} textoLlamar="Call" etiqueta="Quick contact" />
      </div>
    </div>
  );
}
