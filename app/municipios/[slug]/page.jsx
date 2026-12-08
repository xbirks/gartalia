import React from 'react';
import Link from 'next/link';
import "../../style.scss";
import Intro from '../../components/cabecera/intro';
import Nosotros, { Resenas } from '../../components/nosotros&review/nosotros';
import GridMaster from '../../components/grid/gridMaster';
import Empresas from '../../components/empresas/empresas';
import Presupuesto from '../../components/presupuesto/presupuesto';
import Location from '../../components/location/location';
import Other from '../../components/other/other';
import FaqMaster from '../../components/faq/faqmaster';
import SeoCards from '../../components/seo-cards/seocards';
import { BarraContacto } from '../../components/contacto/botonesContacto';
import JsonLd from '../../components/seo/jsonLd';
import { MUNICIPIOS, PUEBLOS_NUEVOS, metadataMunicipio, jsonLdMunicipio } from '../../lib/seo';

// Pueblos de la ampliación del 28/11/2026: la misma página que los de siempre (p. ej. municipios/eliana),
// generada para cada pueblo de PUEBLOS_NUEVOS. Los pueblos con carpeta propia no pasan por aquí.
export const dynamicParams = false;

export function generateStaticParams() {
  return PUEBLOS_NUEVOS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  return metadataMunicipio(params.slug);
}

export default function PaginaMunicipio({ params }) {
  const { slug } = params;
  const { nombre, zona } = MUNICIPIOS[slug];
  const municipio = nombre;
  const enmunicipio = `en ${nombre}`;

  return (
    <div className="master__gartalia">
      <JsonLd data={jsonLdMunicipio(slug)} />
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
