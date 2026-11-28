import '../style.scss';
import JsonLd from '../components/seo/jsonLd';
import Portada from './componentes/portada';
import Resenas from './componentes/resenas';
import Servicios from './componentes/servicios';
import Empresas from './componentes/empresas';
import Nosotros from './componentes/nosotros';
import Presupuesto from './componentes/formulario';
import Zona from './componentes/zona';
import Otros from './componentes/otros';
import { Preguntas, BannerPreguntas } from './componentes/preguntas';
import TextosLargos from './componentes/textosLargos';
import { BarraContacto } from '../components/contacto/botonesContacto';
import { MENSAJE_GENERAL_EN } from '../lib/whatsapp-en';
import { metadataHomeEn, jsonLdHomeEn } from '../lib/seo-en';

export const metadata = metadataHomeEn;

// Home en inglés (Valencia): los mismos bloques, en el mismo orden y con las mismas clases que la home en español (app/page.jsx).
export default function HomeIngles() {
  return (
    <div className="Gartalia" lang="en">
      <JsonLd data={jsonLdHomeEn()} />
      <div className="master">
        <Portada pueblo="Valencia" enHome />
        <Resenas />
        <Servicios />
        <Empresas />
        <Nosotros />
        <Presupuesto />
        <Zona zona="valencia" />
      </div>
      <div className="other">
        <div className="masterOther">
          <Otros pueblo="Valencia" />
        </div>
      </div>
      <div className="faq" id="preguntas">
        <div className="masterFaq">
          <Preguntas />
        </div>
      </div>
      <BannerPreguntas />

      <div className="master">
        <TextosLargos />
      </div>
      <BarraContacto mensaje={MENSAJE_GENERAL_EN} textoLlamar="Call" etiqueta="Quick contact" />
    </div>
  );
}
