import IdiomaIngles from './componentes/idiomaIngles';

// Páginas en inglés (/en y /en/slug). Sin envoltorio propio: cada página ya lleva su lang="en".
// IdiomaIngles cambia <html lang> a «en» mientras se está en estas páginas (el layout raíz no se toca).
export default function LayoutIngles({ children }) {
  return (
    <>
      <IdiomaIngles />
      {children}
    </>
  );
}
