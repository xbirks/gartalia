import React from 'react';
import Link from 'next/link';
import "../../../style.scss";
import Intro from '../../components-poda-tala/cabecera/introTala';
import Nosotros, { Resenas } from '../../../components/nosotros&review/nosotros';
import GridMaster from '../../components-poda-tala/grid/gridMasterTala';
import Empresas from '../../../components/empresas/empresas';
import Presupuesto from '../../../components/presupuesto/presupuesto';
import Location from '../../components-poda-tala/location/location';
import Other from '../../../components/other/other';
import FaqMaster from '../../components-poda-tala/faq/faqmasterTala';
import SeoCards from '../../components-poda-tala/seo-cards/seocardsTala';
import { BarraContacto } from '../../../components/contacto/botonesContacto';
import JsonLd from '../../../components/seo/jsonLd';
import { MUNICIPIOS, PUEBLOS_NUEVOS, metadataTala, jsonLdTala } from '../../../lib/seo';

// Pueblos de la ampliación del 28/11/2026: la misma página de tala que los de siempre (p. ej. poda-tala/tala/eliana),
// generada para cada pueblo de PUEBLOS_NUEVOS. Los pueblos con carpeta propia no pasan por aquí.
export const dynamicParams = false;

export function generateStaticParams() {
  return PUEBLOS_NUEVOS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  return metadataTala(params.slug);
}

export default function PaginaTala({ params }) {
  const { slug } = params;
  const { nombre, zona } = MUNICIPIOS[slug];
  const municipio = nombre;
  const enmunicipio = `en ${nombre}`;

  return (
    <div className="master__gartalia">
      <JsonLd data={jsonLdTala(slug)} />
      <div className="gartalia">
        <div className="master">
          <Intro municipio={municipio} />
          <Resenas pueblo={slug} />
          <GridMaster municipio={enmunicipio} />
          <Empresas />
          <Nosotros />
          <Presupuesto />
          <Location municipio={enmunicipio} zona={zona} />
        </div>
        <div className="other">
          <div className="masterOther">
            <Other municipio={enmunicipio} />
          </div>
        </div>
        <div className="faq" id="preguntas">
          <div className="masterFaq">
            <FaqMaster />
          </div>
        </div>
        <div className="faq__banner">
          <span>¿Más preguntas? <Link href="tel:+34657170847">657 170 847</Link></span>
        </div>
        <div className="master">
          <SeoCards municipio={enmunicipio} />
        </div>
        <BarraContacto />
      </div>
    </div>
  );
}
