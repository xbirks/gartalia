import '../../components/seo-cards/seocards.scss';
import Card from '../../components/seo-cards/card';
import { mensajeEn } from '../../lib/whatsapp-en';
import { TEXTO_PRESUPUESTO } from './textos';

import pinoAltura from '../../assets/img/pino-inclinado-trepador-gartalia.jpg';
import palmera from '../../assets/img/grua.jpg';
import parcela from '../../assets/img/desbroce-parcela.jpg';

// Textos largos del final (components/seo-cards/seocards.jsx) en inglés. pueblo: nombre en inglés; en la home no llega.
export default function TextosLargos({ pueblo }) {
  const en = pueblo ? ` in ${pueblo}` : '';

  return (
    <div className="seoCards">
      <Card
        textoPresupuesto={TEXTO_PRESUPUESTO}
        title={`A pine that’s too big or leaning${en}?`}
        info={
          <>
            It’s the enquiry we get most often: pines that were small twenty years ago and are now over 15 metres tall, leaning towards the house or with dead branches over the roof. The first thing is to see it up close and decide whether <strong>pruning</strong> it is enough or whether it needs <strong>felling</strong>.
            <br /><br />
            If it has to be felled, we do it in sections with the area cordoned off, even if the tree is a metre from the front of the house. We have public liability insurance and, when we finish, there isn’t a single branch left on the ground.
          </>
        }
        img={pinoAltura}
        alt="Gartalia climber on ropes up a large leaning pine"
        mensaje={mensajeEn('I have a very large or leaning pine{en} and would like you to take a look at it', pueblo)}
      ></Card>

      <Card
        textoPresupuesto={TEXTO_PRESUPUESTO}
        title={`Palm tree pruning and felling${en}`}
        info={
          <>
            Palms need their dead fronds and fruit clusters cleared every one or two years, and in the Valencia region you have to keep an eye on them because of the <strong>red palm weevil</strong>. A dead palm, or one with a drooping crown, can come down, so it’s best not to leave it.
            <br /><br />
            We go up with a harness or a platform, depending on the height and the access, clean or fell the palm and take away all the fronds, which are bulkier and heavier than they look.
          </>
        }
        img={palmera}
        alt="Pruning a tall palm tree from an elevating platform"
        mensaje={mensajeEn("I'd like a quote to prune or fell a palm tree", pueblo)}
      ></Card>

      <Card
        textoPresupuesto={TEXTO_PRESUPUESTO}
        title={`Plots cleared before summer${en}`}
        info={
          <>
            Every year town halls remind owners that plots must be cleared before summer because of the fire risk. In Llíria, for example, the town hall opened hundreds of case files over plots that had not been cleared.
            <br /><br />
            We clear the undergrowth, remove dead trees and take away everything we cut. We have cleared plots of <strong>3,000 m² in three days</strong>.
          </>
        }
        img={parcela}
        alt="Worker in protective gear clearing a plot of tall grass"
        mensaje={mensajeEn("I'd like a quote to clear a plot", pueblo)}
      ></Card>
    </div>
  );
}
