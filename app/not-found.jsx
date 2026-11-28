import './components/cabecera/intro.scss';
import NoEncontrada from './components/noEncontrada';

// Página de error 404 (antes salía la de Next.js, en inglés). Usa la portada y los botones de la web.
// En las direcciones /en… sale en inglés, como la cabecera y el pie (components/noEncontrada.jsx).
export const metadata = {
  title: 'Página no encontrada | Gartalia',
  robots: { index: false, follow: true },
};

export default function PaginaNoEncontrada() {
  return (
    <div className="Gartalia">
      <div className="master">
        <NoEncontrada />
      </div>
    </div>
  );
}
