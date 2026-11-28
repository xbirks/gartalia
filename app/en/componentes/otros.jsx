import '../../components/other/other.scss';
import Grid from '../../components/grid/grid';
import { mensajeEn } from '../../lib/whatsapp-en';
import { TEXTO_PRESUPUESTO } from './textos';

import procesionaria from '../../assets/img/podaseo.jpg';
import lena from '../../assets/img/troncos.jpg';
import comunidades from '../../assets/img/podahotel.jpg';

// «También nos encargamos de» (components/other/other.jsx) en inglés. pueblo: nombre en inglés (en la home, «Valencia»).
export default function Otros({ pueblo }) {
  const en = pueblo ? ` in ${pueblo}` : '';
  const msg = (texto) => mensajeEn(texto, pueblo);
  const textos = { textoPresupuesto: TEXTO_PRESUPUESTO, textoDestacado: 'MOST REQUESTED' };

  return (
    <div className="gridmaster other">
      <h2>We also take care of</h2>

      <div className="gridmaster__elements">
        <Grid
          {...textos}
          service={`Processionary caterpillar nests${en}`}
          mensaje={msg("I'd like a quote to remove processionary caterpillar nests from my pine trees")}
          description="We remove processionary caterpillar nests from pine trees, including the ones right at the top, before the caterpillars come down. Important if you have children or dogs at home."
          img={procesionaria}
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Firewood cut for the fireplace${en}`}
          mensaje={msg("I'd like to keep the wood from the tree as firewood for the fireplace")}
          description="If you want to make use of the wood from the tree, we cut it to size for your fireplace and stack it wherever you tell us."
          img={lena}
          top="none"
        ></Grid>

        <Grid
          {...textos}
          service={`Communities, urbanisations and businesses${en}`}
          mensaje={msg("I'd like a quote for the trees of a residents’ community, an urbanisation or a business")}
          description="We prune and fell the trees in communal areas, hotels and clubs, with a written quote and the work organised to cause as little disruption as possible to residents and customers."
          img={comunidades}
          top="none"
        ></Grid>
      </div>
    </div>
  );
}
