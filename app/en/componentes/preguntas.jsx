import Link from 'next/link';
import '../../components/faq/faq.scss';
import FaqItem from '../../components/faq/faq';
import { TELEFONO_EN } from '../../lib/whatsapp-en';

// Preguntas frecuentes (components/faq/faqmaster.jsx) en inglés, en el mismo orden.
// Se añade una sobre el inglés, justo después de las de seguridad y seguro.
export function Preguntas() {
  return (
    <div className="faqMaster">
      <h2>Any questions?</h2>

      <p className="faq__comment">These are the questions we are asked most often before a job:</p>

      <FaqItem
        titulo="How do you make sure there is no risk to my home?"
        explicacion="Before we start, Carlos comes to see the tree and explains step by step how we are going to do it: where it will be cut, how each piece will be lowered and which area needs to be kept clear. If the tree is right next to the house or over the roof, we don’t bring it down in one piece: we take it apart in sections from the top and lower each piece in a controlled way, with the area cordoned off."
      ></FaqItem>

      <FaqItem
        titulo="Do you have public liability insurance?"
        explicacion="Yes. It’s the first thing you should ask any company that is going to climb a tree next to your home: if something goes wrong and they have no insurance, the problem is yours. With us, every job is covered."
      ></FaqItem>

      <FaqItem
        titulo="Can I contact you in English?"
        explicacion="Yes. Carlos and the team understand English, so you can write to us on WhatsApp in English and send us photos of the tree."
      ></FaqItem>

      <FaqItem
        titulo="How much does it cost to fell a pine or prune a palm tree?"
        explicacion="There is no fixed price, because every tree is different. It depends on how dangerous it is, how tall it is, where it stands (right next to the house, over cables or in an enclosed patio) and how easy it is to reach. Carlos comes to see it, explains how we will do the job and gives you the price there and then, free and with no obligation. A few photos on WhatsApp are often enough for a first idea."
      ></FaqItem>

      <FaqItem
        titulo="Do I need town hall permission to fell a tree?"
        explicacion="In many towns, yes, especially on urban land. In Valencia, for example, you apply through procedure MA.LC.15 and have to justify the reason for felling. If the application is incomplete, it gets held up or they ask you for more documents. That’s why, when we come to see the tree, we tell you whether you need a permit and prepare the technical report for you: species, size, condition and reason for felling. That way the process goes much faster."
      ></FaqItem>

      <FaqItem
        titulo="What do you do with the waste and the wood?"
        explicacion="We take everything away: branches, leaves and trunks. If you would like the firewood, we leave it cut for the fireplace and stacked wherever you tell us. When we finish, we sweep the garden and, if anything has fallen outside, the street too."
      ></FaqItem>

      <FaqItem
        titulo="When is the best time to prune pines and palms?"
        explicacion="Pines, in the cold months, from late autumn to late winter, when the tree is dormant. Palms, also in winter: in the cold the red palm weevil is less active and pruning cuts attract it less. If a branch or a palm is dangerous, there is no need to wait for the right time of year: it is removed whenever necessary."
      ></FaqItem>

      <FaqItem
        titulo="Do you deal with emergencies?"
        explicacion={`Yes. If a tree has fallen or is threatening to fall onto the house, the street or a car, call us on ${TELEFONO_EN} and we will deal with it before other jobs.`}
      ></FaqItem>

      <FaqItem
        titulo="Do you also clear plots?"
        explicacion="Yes. We clear plots and land of any size, remove dead trees and take away all the waste. Many town halls require plots to be kept clear before summer because of the fire risk, and some already fine owners who don’t."
      ></FaqItem>

      <FaqItem
        titulo="How much does a quote cost?"
        explicacion="Nothing. Send us photos on WhatsApp or fill in the form above telling us what you need. If necessary, we come and see it and give you a price with no obligation."
      ></FaqItem>
    </div>
  );
}

// Franja de debajo de las preguntas («¿Más preguntas? 657 170 847»)
export function BannerPreguntas() {
  return (
    <div className="faq__banner">
      <span>More questions? <Link href="tel:+34657170847">{TELEFONO_EN}</Link></span>
    </div>
  );
}
