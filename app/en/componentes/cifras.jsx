import Image from 'next/image';
import '../../components/cabecera/intro.scss';
import certificados from '../../assets/img/icon_certificados.svg';
import { NOTA, TOTAL_OPINIONES } from '../../lib/resenas';

// Barra de cifras de la portada en inglés: la misma que components/cabecera/heroBanner.jsx, con los textos traducidos.
// La nota va con punto decimal, como se escribe en inglés (4.9).
export default function Cifras() {
  return (
    <div className="hero__master">
      <div className="hero__element hero__1">
        <p>+20</p>
        <p>years of<br></br>experience</p>
      </div>
      <div className="hero__element hero__2">
        <Image src={certificados} alt="Certified professionals icon"></Image>
        <p>Certified<br></br>professionals</p>
      </div>
      <div className="hero__element hero__3">
        <p>{NOTA.replace(',', '.')}</p>
        <p>stars on<br></br>Google, with<br></br>{TOTAL_OPINIONES} reviews</p>
      </div>
      <div className="hero__element hero__4">
        <p>100%</p>
        <p>clean when<br></br>we finish</p>
      </div>
      <div className="hero__element hero__5">
        <p>ECO</p>
        <p>committed to<br></br>the<br></br>environment</p>
      </div>
    </div>
  );
}
