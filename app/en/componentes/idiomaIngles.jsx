'use client';

import { useEffect } from 'react';

// El layout raíz pone <html lang="es">. En las páginas en inglés se cambia a «en» al montarse y se devuelve a «es» al salir.
// El contenido ya va dentro de elementos con lang="en" (página, cabecera y pie), que es lo que ve el HTML del servidor.
export default function IdiomaIngles() {
  useEffect(() => {
    document.documentElement.lang = 'en';
    return () => {
      document.documentElement.lang = 'es';
    };
  }, []);
  return null;
}
