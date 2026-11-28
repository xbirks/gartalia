'use client';

import { usePathname } from 'next/navigation';
import BotonesContacto from './contacto/botonesContacto';
import StandardButton from '../buttons/standardButton';
import { esRutaInglesa } from '../lib/idioma';
import { TELEFONO_EN, MENSAJE_GENERAL_EN } from '../lib/whatsapp-en';
import { TEXTO_WHATSAPP, TEXTO_LLAMAR } from '../en/componentes/textos';

// Contenido de la 404: en inglés si la dirección empieza por /en, como la cabecera y el pie.
export default function NoEncontrada() {
  const ingles = esRutaInglesa(usePathname());

  if (ingles) {
    return (
      <div className="intro__master" lang="en">
        <h1><span className="intro__h1-high">This page</span> doesn’t exist</h1>
        <p className="intro__entradilla">
          The link may be mistyped or the page may no longer exist. If you have a tree that worries you, message us or call us on {TELEFONO_EN} and we’ll help.
        </p>
        <BotonesContacto ubicacion="404" mensaje={MENSAJE_GENERAL_EN} textoWhatsApp={TEXTO_WHATSAPP} textoLlamar={TEXTO_LLAMAR} />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', margin: '32px 0 8vh 0' }}>
          <StandardButton link="/en" title="Go to the home page" style="emptyStandardButton" />
        </div>
      </div>
    );
  }

  return (
    <div className="intro__master">
      <h1><span className="intro__h1-high">Esta página</span> no existe</h1>
      <p className="intro__entradilla">
        Puede que el enlace esté mal escrito o que la página ya no exista. Si tienes un árbol que te preocupa, escríbenos o llámanos y te ayudamos.
      </p>

      <BotonesContacto ubicacion="404" />

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', margin: '32px 0 8vh 0' }}>
        <StandardButton link="/" title="Ir a la página principal" style="emptyStandardButton" />
        <StandardButton link="/poda-tala" title="Poda y tala en altura" style="emptyStandardButton" />
      </div>
    </div>
  );
}
