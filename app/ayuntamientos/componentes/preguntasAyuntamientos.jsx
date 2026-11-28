"use client";

import '../../components/faq/faq.scss';
import FaqItem from '../../components/faq/faq';

// Preguntas de los técnicos municipales y de las empresas, con el mismo bloque de preguntas de siempre.
function PreguntasAyuntamientos() {
  return (
    <div className="faqMaster">

      <h2>¿Tienes preguntas?</h2>

      <p className="faq__comment">Estas son las dudas que más nos plantean los ayuntamientos y las empresas:</p>

      <FaqItem
        titulo="¿Trabajáis con contratos menores?"
        explicacion="Sí. Si el ayuntamiento nos pide presupuesto, vamos a ver el trabajo y lo mandamos por escrito, con lo que incluye cada partida, normalmente el mismo día o al siguiente."
      />

      <FaqItem
        titulo="¿Os presentáis a licitaciones?"
        explicacion="Sí, a las de poda, tala, palmeras y desbroce de nuestra zona de trabajo: Valencia, Castellón, la Costa Blanca y alrededores."
      />

      <FaqItem
        titulo="¿Qué documentación tenéis?"
        explicacion="La que suelen pedir los ayuntamientos: seguro de responsabilidad civil, certificados de estar al corriente con Hacienda y la Seguridad Social, y prevención de riesgos laborales con formación para trabajos en altura. Si el expediente pide algo más, dínoslo y lo preparamos."
      />

      <FaqItem
        titulo="¿Atendéis emergencias tras un temporal?"
        explicacion="Sí. Si un árbol ha caído o amenaza con caer sobre una calle, un colegio o un edificio público, llámanos al 657 170 847 y lo atendemos antes que el resto de trabajos."
      />

      <FaqItem
        titulo="¿Hace falta cortar la calle?"
        explicacion="Depende del árbol y del sitio. Cuando vamos a verlo te decimos qué zona hay que dejar libre y durante cuánto tiempo, para que se pueda organizar con antelación."
      />

      <FaqItem
        titulo="¿Qué hacéis con los restos?"
        explicacion="Nos lo llevamos todo: ramas, hojas y troncos. Trituramos las ramas en el mismo sitio o las cargamos en el camión y las llevamos a un gestor autorizado."
      />

      <FaqItem
        titulo="¿Con quién habéis trabajado?"
        explicacion="Con los ayuntamientos de La Eliana y Llíria, con el resort El Oasis de La Eliana y con el Club de Tenis El Collao. Y ya sumamos más de 450 trabajos en altura."
      />

    </div>
  );
}

export default PreguntasAyuntamientos;
