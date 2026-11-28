import '../../components/grid/grid.scss';
import Grid from '../../components/grid/grid';
import { mensajeEn } from '../../lib/whatsapp-en';
import { TEXTO_PRESUPUESTO } from './textos';

// Las mismas fotos que el bloque en español (components/grid/gridMaster.jsx)
import talapino from '../../assets/img/tala-pino-por-partes-gartalia.jpg';
import podaaltura from '../../assets/img/poda-pino-altura-gartalia.jpg';
import palmeras from '../../assets/img/palmeras-altas-gartalia.jpg';
import arbolcaido from '../../assets/img/pino-peligroso-gartalia.jpg';
import tocones from '../../assets/img/tocones.jpg';
import ayuntamiento from '../../assets/img/ayuntamiento.jpg';
import parcelas from '../../assets/img/desbroce-parcela.jpg';
import abandonadas from '../../assets/img/recogida-residuos.jpg';
import triturado from '../../assets/img/desbrozado.jpg';

// Servicios en inglés. pueblo: nombre en inglés («Jávea»); en la home no llega y las tarjetas van sin pueblo, como en español.
// No hay página de poda y tala en inglés, así que los títulos no llevan enlace.
export default function Servicios({ pueblo }) {
  const en = pueblo ? ` in ${pueblo}` : '';
  const msg = (texto) => mensajeEn(texto, pueblo);
  const textos = { textoPresupuesto: TEXTO_PRESUPUESTO, textoDestacado: 'MOST REQUESTED' };

  return (
    <div className="gridmaster" id="servicios">
      <h2>Tree pruning and felling</h2>

      <div className="gridmaster__elements">
        <Grid
          {...textos}
          service={`Pine and large tree felling${en}`}
          mensaje={msg("I'd like a quote to fell a pine or a large tree")}
          description="Pines 15 or 20 metres tall, leaning or at risk of falling. If the tree is right next to the house, we take it down in sections, controlling where each piece lands, and when we finish there isn’t a single branch left on the ground."
          img={talapino}
          alt="Three Gartalia workers in helmets guiding a section of pine trunk as they lower it"
          top="block"
        ></Grid>

        <Grid
          {...textos}
          service={`Tree pruning at height${en}`}
          mensaje={msg("I'd like a quote to prune a tall tree")}
          description="We climb up into the crown to remove dead branches, reduce weight and leave the tree balanced and healthy. That way you avoid a branch ending up on the roof, the pool or your neighbour’s car."
          img={podaaltura}
          alt="Gartalia climber in a helmet working in the fork of a tall pine"
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Palm tree pruning and felling${en}`}
          mensaje={msg("I'd like a quote to prune or fell a palm tree")}
          description="We clear dead fronds and fruit clusters from palms of any height. If a palm is dead or affected by the red palm weevil, we fell it and take it away before it becomes a danger."
          img={palmeras}
          alt="Tops of tall palm trees seen from below"
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Dangerous trees and emergencies${en}`}
          mensaje={msg('I have a dangerous tree{en} and need you to look at it as soon as possible')}
          description="Trees brought down by a storm, pines leaning on another tree or branches about to snap over the house. We deal with these calls first."
          img={arbolcaido}
          alt="Gartalia climber hanging from ropes next to a large pine with a curved trunk"
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Stump removal${en}`}
          mensaje={msg("I'd like a quote to remove a tree stump")}
          description="We remove the stump so that it doesn’t grow back and you can plant, lay a lawn or build in that same spot."
          img={tocones}
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Town hall felling permit${en}`}
          mensaje={msg("I'd like you to prepare the technical report to apply for a felling permit")}
          description="To fell a tree, many town halls require a permit. If the application is incomplete, it gets held up or they ask you for more documents. That’s why we prepare the technical report on the tree for you: species, size, condition and reason for felling. That way the town hall has everything it needs from day one and the process goes much faster."
          img={ayuntamiento}
          top="none"
        ></Grid>
      </div>

      <h2 id="parcelas">Land clearing</h2>

      <div className="gridmaster__elements">
        <Grid
          {...textos}
          service={`Plot clearing${en}`}
          mensaje={msg("I'd like a quote to clear a plot")}
          description="We clear weeds, cane and scrub from plots of any size and take away everything we cut. Best done before summer, which is when town halls require plots to be kept clear."
          img={parcelas}
          alt="Worker clearing tall grass on a plot with a brushcutter"
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Neglected plots and gardens${en}`}
          mensaje={msg("I'd like a quote to clear a neglected plot or garden")}
          description="Land that hasn’t been touched for years, with dead trees, brambles and debris. We leave it clear and ready to sell, build on or enjoy again."
          img={abandonadas}
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Chipping and removal of cuttings${en}`}
          mensaje={msg("I'd like a quote to chip and remove pruning waste")}
          description="We chip the branches on the plot itself or load them onto the lorry and take them to an authorised waste facility. We don’t leave piles waiting for someone to collect them."
          img={triturado}
          top="none"
        ></Grid>
      </div>
    </div>
  );
}
