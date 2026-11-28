import Image from 'next/image';
import '../../components/empresas/empresas.scss';

import oasis from '../../assets/img/oasis_logo.svg';
import collao from '../../assets/img/collao_logo.svg';
import eliana from '../../assets/img/eliana_logo.svg';
import liria from '../../assets/img/liria_logo.svg';

// Ayuntamientos y empresas que confían en Gartalia (components/empresas/empresas.jsx), en inglés.
export default function Empresas() {
  return (
    <div className="empresas__master">
      <h3 className="empresas__title">Town halls and companies that already trust us</h3>

      <div className="empresas__img">
        <Image src={oasis} alt="Logo of the El Oasis hotel resort in La Eliana" width={200} height={200} loading="lazy"></Image>
        <Image src={collao} alt="Logo of the El Collao Tennis Club in Manises" width={200} height={200} loading="lazy"></Image>
        <Image src={eliana} alt="Logo of La Eliana Town Hall" width={200} height={200} loading="lazy"></Image>
        <Image src={liria} alt="Logo of Llíria Town Hall" width={200} height={200} loading="lazy"></Image>
      </div>
    </div>
  );
}
