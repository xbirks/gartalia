import Image from 'next/image';
import '../../components/nosotros&review/nosotros.scss';

import BotonesContacto from '../../components/contacto/botonesContacto';
import Carlos from '../../assets/img/carlos-correa.jpg';
import Equipo from '../../assets/img/equipo-gartalia.jpg';
import { MENSAJE_GENERAL_EN, mensajeEn } from '../../lib/whatsapp-en';
import { TEXTO_WHATSAPP, TEXTO_LLAMAR } from './textos';

// «Quién está detrás de Gartalia» (components/nosotros&review/nosotros.jsx) en inglés: la misma bio de Carlos,
// más que Carlos y el equipo entienden el inglés (sin decir que lo hablan con fluidez).
// El título en español lleva la Q en otra tipografía; en inglés no empieza por Q y no hace falta.
export default function Nosotros({ pueblo }) {
  return (
    <div className="nosotros__master">
      <h2 className="nosotros__title">Who is behind Gartalia</h2>
      <div className="nosotros__tarjeta">
        <Image src={Carlos} alt="Carlos Correa, founder of Gartalia"></Image>
        <div className="nosotros__tarjeta-info">
          <p><strong>Carlos Correa</strong> · founder</p>
        </div>
      </div>
      <p className="nosotros__description">
        <strong>Carlos Correa</strong> has been working with trees at height for more than 20 years and has specialised in what hardly anyone wants to do: <strong>pruning and felling large, difficult trees</strong>. Committed to his work and excellent at what he does, he takes care of every detail so that everything is left spotless. He comes to see the tree, explains step by step how the job will be done without causing any damage and gives you a price there and then, which he sticks to.
        <br></br><br></br>
        His team works to the same standard. Trained by him and with many years of experience, they always take <strong>every safety measure</strong>, work with the best tools and equipment on the market and, when the tree calls for it, use lorries and cherry pickers. And they don’t leave until everything is cleared up.
        <br></br><br></br>
        His price is that of a trade well learned, and not always the lowest. Carlos and his team inspire so much trust that many customers hire them <strong>without asking for other quotes</strong>. They have been chosen by the town halls of La Eliana and Llíria, the El Oasis resort and the El Collao Tennis Club. And they have now done <strong>more than 450 jobs at height</strong>.
        <br></br><br></br>
        Carlos and the team <strong>understand English</strong>: you can write to us on WhatsApp in English and send us photos of the tree.
      </p>

      <h3 className="nosotros__subtitulo">Our team</h3>
      <figure className="nosotros__equipo">
        <Image src={Equipo} alt="The Gartalia team, in helmets and green T-shirts, next to a felled pine" sizes="(max-width: 1100px) 100vw, 1000px" loading="lazy"></Image>
      </figure>

      <BotonesContacto
        ubicacion="nosotros"
        mensaje={pueblo ? mensajeEn("I'd like a quote for a tree", pueblo) : MENSAJE_GENERAL_EN}
        textoWhatsApp={TEXTO_WHATSAPP}
        textoLlamar={TEXTO_LLAMAR}
      />
    </div>
  );
}
