// Medición con Google Analytics propio (cuenta carloscorreapro.contacto@gmail.com, propiedad «gartalia.com», 29/11/2026).
// La etiqueta se carga en app/layout.jsx con el modo de consentimiento de Google: sin «Aceptar» en el aviso de cookies
// no se guardan cookies, y Google solo recibe avisos sin cookies que no identifican a nadie.
// Aquí están las funciones que usan los botones, los formularios y el aviso de cookies.
import { MUNICIPIOS } from './seo';

export const ID_ANALYTICS = 'G-BSPSQEJH29';

// Lo que eligió la visita en el aviso de cookies: 'si', 'no' o null (aún no ha elegido). Se guarda en este navegador.
export const CLAVE_COOKIES = 'gartalia_cookies';

export function leerEleccionCookies() {
  try {
    return window.localStorage.getItem(CLAVE_COOKIES);
  } catch (e) {
    return null;
  }
}

// Guarda la elección y se la pasa a Google. Al rechazar, borra las cookies de Analytics que hubiera de antes.
export function elegirCookies(acepta) {
  try {
    window.localStorage.setItem(CLAVE_COOKIES, acepta ? 'si' : 'no');
  } catch (e) {
    // Sin almacenamiento (modo privado): vale solo para esta visita.
  }
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: acepta ? 'granted' : 'denied' });
    }
    if (!acepta) {
      const dominios = ['', '; domain=.gartalia.com', '; domain=gartalia.com', '; domain=www.gartalia.com'];
      document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n === '_ga' || n.startsWith('_ga_')).forEach((n) => {
        dominios.forEach((d) => { document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`; });
      });
    }
  } catch (e) {
    // La web funciona igual aunque falle la medición.
  }
  try {
    window.dispatchEvent(new CustomEvent('gartalia-cookies-elegidas', { detail: { acepta } }));
  } catch (e) { /* nada */ }
}

// Abre otra vez el aviso de cookies (botón «Cambiar mi elección» de la política de cookies).
export function abrirAvisoCookies() {
  try {
    window.dispatchEvent(new CustomEvent('gartalia-cookies-abrir'));
  } catch (e) { /* nada */ }
}

// Qué tipo de página es y de qué pueblo, a partir de la dirección.
export function datosDePagina(ruta) {
  const limpia = (ruta || '/').replace(/\/+$/, '') || '/';
  const partes = limpia.split('/').filter(Boolean);
  const nombre = (slug) => (MUNICIPIOS[slug] ? MUNICIPIOS[slug].nombre : slug);
  let tipo = 'otra';
  let pueblo = '';
  if (limpia === '/') tipo = 'portada';
  else if (limpia === '/en') tipo = 'portada-ingles';
  else if (limpia === '/poda-tala') tipo = 'poda-tala';
  else if (limpia === '/ayuntamientos') tipo = 'ayuntamientos';
  else if (partes[0] === 'municipios' && partes[1]) { tipo = 'pueblo'; pueblo = nombre(partes[1]); }
  else if (partes[0] === 'poda-tala' && partes[1] === 'poda' && partes[2]) { tipo = 'poda'; pueblo = nombre(partes[2]); }
  else if (partes[0] === 'poda-tala' && partes[1] === 'tala' && partes[2]) { tipo = 'tala'; pueblo = nombre(partes[2]); }
  else if (partes[0] === 'en' && partes[1]) { tipo = 'pueblo-ingles'; pueblo = nombre(partes[1]); }
  else if (partes[0] === 'legal') tipo = 'legal';
  return {
    pagina: limpia,
    tipo_pagina: tipo,
    pueblo,
    idioma: partes[0] === 'en' ? 'en' : 'es',
  };
}

// Contador propio (desde el 29/11/2026): el panel de Gartalia cuenta cada contacto de todas las visitas, sin cookies
// y sin datos de la persona (servidor/web/clics.js del panel). Se manda con sendBeacon, que no retrasa el WhatsApp
// ni la llamada. Solo desde la web publicada: en local y en vistas previas no se cuenta nada.
const CONTADOR = 'https://panel.gartalia.com/entrada/clic';

function contarEnElPanel(evento, datos) {
  try {
    const h = window.location.hostname;
    if (h !== 'www.gartalia.com' && h !== 'gartalia.com') return;
    const cuerpo = JSON.stringify({ evento, ...datos });
    if (navigator.sendBeacon && navigator.sendBeacon(CONTADOR, new Blob([cuerpo], { type: 'text/plain' }))) return;
    window.fetch(CONTADOR, { method: 'POST', body: cuerpo, keepalive: true, mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
  } catch (e) {
    // La web funciona igual aunque falle el contador.
  }
}

// Manda un evento al contador propio y a Analytics. Nunca se mandan datos de la persona (nombre, teléfono ni lo que escribe).
export function medir(evento, datos = {}) {
  const limpio = {};
  try {
    for (const [k, v] of Object.entries(datos)) {
      if (v === undefined || v === null || v === '') continue;
      limpio[k] = typeof v === 'string' ? v.slice(0, 100) : v;
    }
  } catch (e) { /* nada */ }
  contarEnElPanel(evento, limpio);
  try {
    if (typeof window.gtag === 'function') window.gtag('event', evento, limpio);
  } catch (e) {
    // La web funciona igual aunque falle la medición.
  }
}
