// Textos y enlaces del bloque «zona de trabajo» según la zona del pueblo (campo «zona» de MUNICIPIOS en lib/seo.js).
// Valencia es la de siempre; las otras tres son la ampliación del 28/11/2026 (decisión del usuario).
import { MUNICIPIOS } from './seo';

const pueblosDe = (zona) => Object.keys(MUNICIPIOS).filter((slug) => MUNICIPIOS[slug].zona === zona);

export const ZONAS = {
  'costa-blanca': {
    // «los jardines y parcelas de …» (bloque de poda y tala)
    region: 'la Costa Blanca',
    trabajamos: 'Trabajamos en la Marina Alta y la Marina Baixa',
    lista: 'Jávea, Dénia, Moraira, Calpe, Benissa, Benitachell, Pedreguer, Gata de Gorgos, Jalón, Pego, Altea, l’Alfàs del Pi, La Nucía, Polop, Finestrat, Benidorm y Oliva',
    cierre: ', y en urbanizaciones como Cumbre del Sol, el Tosalet, Les Rotes o Altea Hills.',
    parrafo:
      'Son zonas de chalets con pinos y palmeras que han crecido mucho más de lo previsto, muchas veces en ladera, con accesos difíciles o pegados a la casa, a la piscina o a la valla del vecino. Es justo el trabajo que mejor hacemos.',
    pueblos: pueblosDe('costa-blanca'),
  },
  costera: {
    region: 'La Costera y el Alto Vinalopó',
    trabajamos: 'Trabajamos en La Font de la Figuera y en los pueblos de alrededor de La Costera, la Vall d’Albaida y el Alto Vinalopó',
    lista: 'Moixent, Xàtiva, Ontinyent, Bocairent, Villena, Biar y Banyeres de Mariola, y también en Almansa y Caudete',
    cierre: '.',
    parrafo:
      'Son zonas de casas de campo, chalets y fincas con pinos grandes, muchas veces en el monte o pegados a la casa, donde un árbol mal cuidado preocupa por el viento y por el riesgo de incendio. Es justo el trabajo que mejor hacemos.',
    pueblos: pueblosDe('costera'),
  },
  castellon: {
    region: 'Castellón',
    trabajamos: 'Trabajamos en toda la provincia de Castellón',
    lista: 'Castellón, Benicàssim, Oropesa del Mar, Borriol, Cabanes, Vilafamés, Vila-real, Burriana, La Vall d’Uixó, Onda, Nules, Segorbe, Altura, Navajas, Jérica, Viver, l’Alcora, Vinaròs, Benicarló, Peñíscola y Alcossebre',
    cierre: ', y en el resto de pueblos de la Plana, el Alto Palancia, el Maestrazgo y Els Ports.',
    parrafo:
      'Es una provincia de montaña, con chalets y casas de campo rodeados de pinar, donde un pino grande junto a la casa preocupa por el viento y por el riesgo de incendio. Es justo el trabajo que mejor hacemos.',
    pueblos: pueblosDe('castellon'),
  },
};

// Pueblos nuevos de la zona de Valencia, que se añaden a los enlaces de siempre del bloque de zona.
export const PUEBLOS_NUEVOS_VALENCIA = pueblosDe('valencia');

export const nombreDe = (slug) => MUNICIPIOS[slug].nombre;
