'use client';

import StandardButton from '../../buttons/standardButton';
import { abrirAvisoCookies } from '../../lib/medicion';

// Botón que vuelve a abrir el aviso de cookies para aceptar o rechazar otra vez.
export default function CambiarEleccion() {
  return (
    <div onClick={(e) => { e.preventDefault(); abrirAvisoCookies(); }} style={{ display: 'inline-block', marginTop: '16px' }}>
      <StandardButton link="#cambiar-cookies" title="Cambiar mi elección" style="standardButton" />
    </div>
  );
}
