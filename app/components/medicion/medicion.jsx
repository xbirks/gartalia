'use client';

import { useEffect } from 'react';
import { datosDePagina, medir } from '../../lib/medicion';
import { deLaFurgoneta } from '../contacto/origen';

// Cuenta cada clic en un botón de WhatsApp o de llamar, en cualquier página y en cualquier parte de ella,
// sin tener que tocar cada botón: escucha los clics de toda la página y mira a qué enlace iban.
// Manda a Analytics: clic_whatsapp o clic_llamar, con la página, el pueblo, el botón, el servicio, el idioma y el origen.

// Qué botón es, según la parte de la página donde está. El primero que encaje gana.
const ZONAS_DE_BOTON = [
  ['.contacto__barra', 'barra-movil'],
  ['.header__master', 'cabecera'],
  ['.footer__master', 'pie'],
  ['.intro__master', 'portada'],
  ['.grid__master', 'tarjeta-servicio'],
  ['.card', 'texto-largo'],
  ['.location__master', 'zona-de-trabajo'],
  ['.nosotros__master', 'quien-esta-detras'],
  ['.faq__banner', 'preguntas'],
  ['.faq', 'preguntas'],
];

// Nombres que los botones grandes traen en data-ubicacion, pasados a los de esta lista.
const NOMBRES_UBICACION = { nosotros: 'quien-esta-detras', 'barra-fija': 'barra-movil' };

function botonDe(enlace) {
  const ubicacion = enlace.dataset.ubicacion;
  if (ubicacion) return NOMBRES_UBICACION[ubicacion] || ubicacion;
  for (const [selector, nombre] of ZONAS_DE_BOTON) {
    if (enlace.closest(selector)) return nombre;
  }
  return 'otro';
}

// El servicio: el título de la tarjeta si el botón está en una, o el mensaje de WhatsApp ya escrito.
function servicioDe(enlace, href) {
  const tarjeta = enlace.closest('.grid__master, .card');
  const titulo = tarjeta && tarjeta.querySelector('.grid__service, .card__title');
  if (titulo && titulo.textContent) return titulo.textContent.trim();
  try {
    const texto = new URL(href).searchParams.get('text');
    if (texto) return texto.trim();
  } catch (e) { /* enlace sin mensaje */ }
  return '';
}

export default function Medicion() {
  useEffect(() => {
    function alHacerClic(evento) {
      const enlace = evento.target && evento.target.closest ? evento.target.closest('a[href]') : null;
      if (!enlace) return;
      const href = enlace.getAttribute('href') || '';
      let nombre = null;
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) nombre = 'clic_whatsapp';
      else if (/^tel:/i.test(href)) nombre = 'clic_llamar';
      if (!nombre) return;
      medir(nombre, {
        ...datosDePagina(window.location.pathname),
        boton: botonDe(enlace),
        servicio: nombre === 'clic_whatsapp' ? servicioDe(enlace, href) : '',
        origen: deLaFurgoneta() ? 'furgoneta' : 'web',
      });
    }
    document.addEventListener('click', alHacerClic, true);
    return () => document.removeEventListener('click', alHacerClic, true);
  }, []);
  return null;
}
