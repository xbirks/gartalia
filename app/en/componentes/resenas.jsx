import '../../components/nosotros&review/nosotros.scss';
import StandardButton from '../../buttons/standardButton.jsx';
import Review from '../../components/nosotros&review/review.jsx';
import { FICHA_GOOGLE } from '../../lib/seo';
import { TOTAL_OPINIONES, resenasDe } from '../../lib/resenas';

// Las mismas 6 reseñas de la home en español (lib/resenas.js), traducidas con fidelidad: sin añadir nada
// y con los mismos cortes […]. Cada una dice que está traducida del español.
const TRADUCCION = {
  Alejandro: {
    servicio: 'Difficult felling',
    mes: 'July 2026',
    texto:
      '[…] After several companies had come and told us “it couldn’t be done”… too big and too dangerous… this company felled the tree in a single day. Worth highlighting that they left everything perfect (despite the difficulty) and, above all, they were very concerned about the safety of the workers and the people around… wonderful.',
  },
  Raquel: {
    servicio: 'Pine felling',
    mes: 'July 2026',
    texto:
      'I didn’t expect such efficiency, speed and perfection, or that there were still people so hard-working, responsible and professional, to fell this huge pine in La Cañada… My children were “amazed” from the second floor as they watched them work… Worth highlighting all the safety protocols they follow, for themselves and towards others. […]',
  },
  David: {
    servicio: 'Pine in poor condition',
    mes: 'June 2026',
    texto:
      'I called Carlos urgently because I had a 70-year-old pine in very poor condition. He came super quickly to give me a quote and explain how they work at Gartalia… And not a single slip-up! […] And José is a machine when it comes to cutting at height. […] And to top it off, they left my villa cleaner than they found it. […]',
  },
  Beatriz: {
    servicio: 'Emergency',
    mes: 'March 2026',
    texto:
      'Great professionals. They came straight away in an emergency, a pine that had fallen onto a roof, and did the job efficiently, quickly and neatly. Carlos was always attentive, helpful and excellent to deal with. […]',
  },
  Alberto: {
    servicio: 'Processionary nests and branches at 15 m',
    mes: 'January 2026',
    texto:
      'Excellent professionals, quick and reliable. They came straight away to give a quote and within 24 hours they were doing the job. They removed more than 20 processionary caterpillar nests, and cut down and chopped up some branches that were more than 15 metres up. They have public liability insurance for anything that might come up. […]',
  },
  Rosa: {
    servicio: 'Pine felling',
    mes: 'September 2026',
    texto:
      'An exceptional job: felling a pine of tremendous size and difficulty, because of its location and condition, which left us amazed. Very happy with the final result; it was left completely clean.',
  },
};

// Mismo orden que en español. El lugar (p. ej. La Cañada) no se traduce.
const RESENAS_EN = resenasDe('Alejandro', 'Raquel', 'David', 'Beatriz', 'Alberto', 'Rosa').map((r) => ({
  ...r,
  ...TRADUCCION[r.nombre],
  mes: `${TRADUCCION[r.nombre].mes} · translated from Spanish`,
}));

export default function Resenas() {
  return (
    <div className="nosotros__master" id="opiniones">
      <h2 className="review__title">What our customers say</h2>

      <div className="review__list">
        {RESENAS_EN.map((r) => (
          <Review key={r.id} resena={r} altEstrellas="5 stars" altGoogle="Google review" />
        ))}
      </div>

      <div className="review__buttons">
        <StandardButton link={FICHA_GOOGLE} title={`Read all ${TOTAL_OPINIONES} reviews on Google`} style="emptyStandardButton"></StandardButton>
      </div>
    </div>
  );
}
