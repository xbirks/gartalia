"use client";

import ContactForm from '../../contactForm';
import '../../components/cabecera/intro.scss';

// El formulario de siempre (components/presupuesto), con un titular para ayuntamientos y empresas.
function FormularioAyuntamientos() {
  return (
    <div id="presupuesto" style={{ paddingBottom: '4vh' }}>
      <ContactForm
        titulo={<>¿Lo vemos <br /> juntos?</>}
        texto="Cuéntanos qué necesita tu ayuntamiento o tu empresa y te llamamos."
      />
    </div>
  );
}

export default FormularioAyuntamientos;
