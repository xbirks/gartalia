"use client";

import '../../components/seo-cards/seocards.scss';
import Card from '../../components/seo-cards/card';

import pinoAltura from '../../assets/img/pino-inclinado-trepador-gartalia.jpg'; // DSC04514 (equipo actual)
import palmera from '../../assets/img/grua.jpg';
import parcela from '../../assets/img/desbroce-parcela.jpg';

// Textos largos de la página de ayuntamientos, con las tarjetas de siempre (seo-cards/card.jsx).
function ComoTrabajamos() {
  return (
    <div className="seoCards">
      <Card
        title="Contratos menores y licitaciones"
        info={
          <>
          Trabajamos con <strong>contratos menores</strong>, cuando el ayuntamiento nos pide presupuesto directamente, y también nos presentamos a <strong>licitaciones</strong> de poda, tala, palmeras y desbroce.
          <br /><br />
          Mandamos el presupuesto por escrito, con lo que incluye cada trabajo, para que el técnico pueda compararlo sin dudas. Y el precio que damos es el que se factura.
          </>
        }
        img={pinoAltura}
        alt="Trepador de Gartalia con cuerdas subido a un pino grande e inclinado"
        mensaje="Hola, os escribo de un ayuntamiento y quiero pediros presupuesto para un contrato menor de poda o tala."
      />

      <Card
        title="Documentación lista para el expediente"
        info={
          <>
          Tenemos al día lo que suelen pedir los ayuntamientos: <strong>seguro de responsabilidad civil</strong>, certificados de estar al corriente con Hacienda y la Seguridad Social, y <strong>prevención de riesgos laborales</strong> con formación para trabajos en altura.
          <br /><br />
          Antes de talar preparamos el informe técnico de cada árbol, para que el expediente esté completo desde el primer día.
          </>
        }
        img={palmera}
        alt="Poda de una palmera alta desde una plataforma elevadora"
        mensaje="Hola, os escribo de un ayuntamiento y necesito vuestra documentación para un expediente de poda o tala."
      />

      <Card
        title="Seguridad en la vía pública"
        info={
          <>
          En una calle, un parque o un colegio, la seguridad no es solo la nuestra. <strong>Acotamos la zona</strong>, bajamos cada trozo de forma controlada y no nos vamos hasta que todo está recogido.
          <br /><br />
          Si un árbol ha caído tras un temporal, llámanos al <strong>657 170 847</strong>: las emergencias van antes que el resto de trabajos.
          </>
        }
        img={parcela}
        alt="Operario con equipo de protección desbrozando una parcela de hierba alta"
        mensaje="Hola, os escribo de un ayuntamiento y tenemos una emergencia con un árbol."
      />
    </div>
  );
}

export default ComoTrabajamos;
