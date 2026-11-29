'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { leerEleccionCookies, elegirCookies } from '../../lib/medicion';
import { esRutaInglesa } from '../../lib/idioma';
import './avisoCookies.scss';

// Aviso de cookies: sale hasta que la visita elige. «Aceptar» y «Rechazar» van igual de visibles, como pide la AEPD.
// Se puede volver a abrir desde la política de cookies («Cambiar mi elección»).
const TEXTOS = {
  es: {
    etiqueta: 'Aviso de cookies',
    texto: 'Usamos cookies de Google Analytics para saber cuántas personas visitan la web y desde qué páginas nos contactan. Solo se activan si las aceptas.',
    enlace: 'Más información',
    rechazar: 'Rechazar',
    aceptar: 'Aceptar',
  },
  en: {
    etiqueta: 'Cookie notice',
    texto: 'We use Google Analytics cookies to count visits and see which pages people contact us from. They are only used if you accept.',
    enlace: 'More information (in Spanish)',
    rechazar: 'Reject',
    aceptar: 'Accept',
  },
};

export default function AvisoCookies() {
  const ruta = usePathname();
  const t = TEXTOS[esRutaInglesa(ruta) ? 'en' : 'es'];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Hasta que se carga en el navegador no se sabe si ya eligió: el aviso no sale en el HTML del servidor.
    setVisible(leerEleccionCookies() === null);
    const abrir = () => setVisible(true);
    window.addEventListener('gartalia-cookies-abrir', abrir);
    return () => window.removeEventListener('gartalia-cookies-abrir', abrir);
  }, []);

  if (!visible) return null;

  const elegir = (acepta) => {
    elegirCookies(acepta);
    setVisible(false);
  };

  return (
    <div className="cookies__aviso" role="region" aria-label={t.etiqueta} lang={esRutaInglesa(ruta) ? 'en' : 'es'}>
      <p className="cookies__texto">
        {t.texto} <a href="/legal/cookies">{t.enlace}</a>
      </p>
      <div className="cookies__botones">
        <button type="button" className="cookies__boton" onClick={() => elegir(false)}>{t.rechazar}</button>
        <button type="button" className="cookies__boton" onClick={() => elegir(true)}>{t.aceptar}</button>
      </div>
    </div>
  );
}
