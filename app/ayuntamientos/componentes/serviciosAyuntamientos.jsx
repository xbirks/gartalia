"use client";

import '../../components/grid/grid.scss';
import Grid from '../../components/grid/grid';

// Mismas fotos que las tarjetas de servicios de la home (equipo actual, fotos-2) y las de «Otros servicios».
import talapino from '../../assets/img/tala-pino-por-partes-gartalia.jpg';
import podaaltura from '../../assets/img/poda-pino-altura-gartalia.jpg';
import palmeras from '../../assets/img/palmeras-altas-gartalia.jpg';
import arbolcaido from '../../assets/img/pino-peligroso-gartalia.jpg';
import ayuntamiento from '../../assets/img/ayuntamiento.jpg';
import parcelas from '../../assets/img/desbroce-parcela.jpg';
import comunidades from '../../assets/img/podahotel.jpg';
import abandonadas from '../../assets/img/recogida-residuos.jpg';

const msg = (texto) => `Hola, ${texto}.`;

// Servicios de la página de ayuntamientos y empresas, con las tarjetas de siempre (grid/grid.jsx).
function ServiciosAyuntamientos() {
  return (
    <div className="gridmaster" id="servicios">

      <h2>Para ayuntamientos</h2>

      <div className="gridmaster__elements">

        <Grid
          service="Arbolado de calles, parques y colegios"
          mensaje={msg('os escribo de un ayuntamiento y quiero pedir presupuesto para podar o talar arbolado de calles o parques')}
          description="Poda en altura y tala de los árboles de calles, plazas, parques y colegios. Acotamos la zona, bajamos cada rama de forma controlada y dejamos el espacio limpio y abierto lo antes posible."
          img={podaaltura}
          alt="Trepador de Gartalia con casco trabajando en la horquilla de un pino alto"
          top="block"
        />

        <Grid
          service="Palmeras municipales"
          mensaje={msg('os escribo de un ayuntamiento y quiero pedir presupuesto para podar o talar palmeras')}
          description="Limpiamos hojas secas y racimos de palmeras de cualquier altura. Si una palmera está seca o tocada por el picudo rojo, la talamos y la retiramos antes de que sea un peligro para nadie."
          img={palmeras}
          alt="Copas de palmeras altas vistas desde abajo"
          top="none"
        />

        <Grid
          service="Árboles peligrosos y emergencias"
          mensaje={msg('os escribo de un ayuntamiento y tenemos un árbol peligroso que necesitamos que veáis cuanto antes')}
          description="Pinos inclinados, ramas a punto de partirse o árboles caídos tras un temporal sobre una calle, un camino o un edificio público. Estos avisos los atendemos los primeros."
          img={arbolcaido}
          alt="Trepador de Gartalia colgado de cuerdas junto a un pino grande de tronco curvado"
          top="none"
        />

        <Grid
          service="Tala de pinos y árboles grandes"
          mensaje={msg('os escribo de un ayuntamiento y quiero pedir presupuesto para talar un pino o un árbol grande')}
          description="Árboles de gran porte en espacios públicos o pegados a edificios. Los bajamos por partes, controlando dónde cae cada trozo, y al terminar no queda ni una rama en el suelo."
          img={talapino}
          alt="Tres operarios de Gartalia con casco guiando un trozo de tronco de pino mientras lo bajan"
          top="none"
        />

        <Grid
          service="Desbroce de parcelas y caminos"
          mensaje={msg('os escribo de un ayuntamiento y quiero pedir presupuesto para desbrozar parcelas o caminos')}
          description="Desbrozamos parcelas municipales, solares, caminos y zonas de urbanizaciones junto al monte antes del verano, quitamos árboles secos y nos llevamos todo lo cortado."
          img={parcelas}
          alt="Operario desbrozando hierba alta en una parcela con una desbrozadora"
          top="none"
        />

        <Grid
          service="Informe técnico del arbolado"
          mensaje={msg('os escribo de un ayuntamiento y necesitamos el informe técnico de unos árboles')}
          description="Antes de talar, preparamos el informe técnico de cada árbol: especie, tamaño, estado y motivo de la tala. Así el expediente tiene desde el primer día todo lo que hace falta."
          img={ayuntamiento}
          top="none"
        />

      </div>

      <h2 id="empresas">Para empresas, urbanizaciones y comunidades</h2>

      <div className="gridmaster__elements">

        <Grid
          service="Hoteles, clubes y empresas"
          mensaje={msg('quiero pedir presupuesto para el arbolado de un hotel, un club o una empresa')}
          description="Podamos y talamos el arbolado de hoteles, clubes deportivos, campings y empresas, con presupuesto por escrito y el trabajo organizado para molestar lo mínimo a clientes y trabajadores."
          img={comunidades}
          top="none"
        />

        <Grid
          service="Urbanizaciones y comunidades de vecinos"
          mensaje={msg('quiero pedir presupuesto para el arbolado de una urbanización o una comunidad de vecinos')}
          description="Pinos y palmeras de zonas comunes, viales y parcelas sin edificar. Un presupuesto claro para toda la comunidad y el trabajo organizado para que los vecinos sepan qué día se hace cada cosa."
          img={abandonadas}
          top="none"
        />

      </div>

    </div>
  );
}

export default ServiciosAyuntamientos;
