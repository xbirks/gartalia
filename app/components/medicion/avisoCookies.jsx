'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { leerEleccionCookies, elegirCookies } from '../../lib/medicion';
import { esRutaInglesa } from '../../lib/idioma';
import './avisoCookies.scss';

// Aviso de cookies: sale hasta que la visita elige. Texto corto que nombra a Google Analytics (elegido por el usuario el 29/11/2026). «Aceptar» y «Rechazar» van igual de visibles, como pide la AEPD.
// Se puede volver a abrir desde la política de cookies («Cambiar mi elección»).
const TEXTOS = {
  es: {
    etiqueta: 'Aviso de cookies',
    texto: 'Usamos cookies de análisis de Google Analytics. Puedes aceptarlas o rechazarlas.',
    enlace: 'Más información',
    rechazar: 'Rechazar',
    aceptar: 'Aceptar',
  },
  en: {
    etiqueta: 'Cookie notice',
    texto: 'We use Google Analytics cookies. You can accept or reject them.',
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
