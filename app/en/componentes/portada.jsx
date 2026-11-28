import Intro from '../../components/cabecera/intro';
import Cifras from './cifras';
import { MENSAJE_GENERAL_EN, mensajeEn } from '../../lib/whatsapp-en';
import { TEXTO_WHATSAPP, TEXTO_LLAMAR } from './textos';

// Portada en inglés: la misma de las páginas en español (components/cabecera/intro.jsx) con los textos traducidos.
const GARANTIAS = ['We explain every step', 'Public liability insurance', 'Technical report for the felling permit'];
const ENTRADILLA =
  'Pines, palms and large trees right next to houses. We take them down in sections, prepare the technical report for the felling permit and leave everything clean. Carlos and the team understand English, so you can WhatsApp us in English.';

// pueblo: nombre en inglés del pueblo; en la home, «Valencia».
export default function Portada({ pueblo, enHome = false }) {
  return (
    <Intro
      titulo={<><span className="intro__h1-high">Tree pruning and felling</span> in {pueblo}, with no risk to your home</>}
      entradilla={ENTRADILLA}
      garantias={GARANTIAS}
      mensaje={enHome ? MENSAJE_GENERAL_EN : mensajeEn("I'd like a quote for a tree", pueblo)}
      banner={<Cifras />}
      textoWhatsApp={TEXTO_WHATSAPP}
      textoLlamar={TEXTO_LLAMAR}
    />
  );
}
