import Link from 'next/link';
import '../style.scss';
import Intro from '../components/cabecera/intro';
import Empresas from '../components/empresas/empresas';
import Nosotros from '../components/nosotros&review/nosotros';
import Location from '../components/location/location';
import FormularioAyuntamientos from './componentes/formularioAyuntamientos';
import { BarraContacto } from '../components/contacto/botonesContacto';
import JsonLd from '../components/seo/jsonLd';
import ServiciosAyuntamientos from './componentes/serviciosAyuntamientos';
import PreguntasAyuntamientos from './componentes/preguntasAyuntamientos';
import ComoTrabajamos from './componentes/comoTrabajamos';
import { metadataAyuntamientos, jsonLdAyuntamientos } from '../lib/seo';

export const metadata = metadataAyuntamientos;

const GARANTIAS = ['Contratos menores y licitaciones', 'Seguro de responsabilidad civil', 'Documentación al día'];

// Página para ayuntamientos, empresas, urbanizaciones y comunidades (pedida por el usuario el 28/11/2026).
// Mismos bloques y mismo diseño que el resto de la web: portada, quién confía, servicios, quién está detrás,
// formulario, zona, preguntas y textos largos.
export default function PaginaAyuntamientos() {
  return (
    <div className="Gartalia">
      <JsonLd data={jsonLdAyuntamientos()} />
      <div className="master">
        <Intro
          titulo={<><span className="intro__h1-high">Poda y tala en altura</span> para ayuntamientos y empresas</>}
          entradilla="Arbolado de calles, parques, colegios y urbanizaciones: pinos, palmeras y árboles grandes que hay que podar o talar sin poner en riesgo a nadie. Con la zona acotada, con seguro de responsabilidad civil y todo limpio al terminar."
          garantias={GARANTIAS}
          mensaje="Hola, os escribo de un ayuntamiento o una empresa y quiero pedir presupuesto para un trabajo de poda o tala."
          servicio="poda y tala para ayuntamientos y empresas"
        />
        <Empresas />
        <ServiciosAyuntamientos />
        <Nosotros />
        <FormularioAyuntamientos />
        <Location />
      </div>
      <div className="faq" id="preguntas">
        <div className="masterFaq">
          <PreguntasAyuntamientos />
        </div>
      </div>
      <div className="faq__banner">
        <span>¿Más preguntas? <Link href="tel:+34657170847">657 170 847</Link></span>
      </div>
      <div className="master">
        <ComoTrabajamos />
      </div>
      <BarraContacto />
    </div>
  );
}
