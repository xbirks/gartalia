"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import '../style.scss';

import ImgButton from '../buttons/imgbutton';
import StandardButton from '../buttons/standardButton';
import FooterForm from '../contactFormFooter';
import SeoAnchor from './footer/seoAnchor';
import { MUNICIPIOS, PUEBLOS_EN } from '../lib/seo';
import { esRutaInglesa, otraVersion } from '../lib/idioma';
import { TELEFONO_EN } from '../lib/whatsapp-en';
//IMG
import HeaderLogoFooter from '../assets/icon/gartalia_header_logo-footer.svg';
import IconServicios from '../assets/img/icon_servicios-dark.svg'
import IconInstalaciones from '../assets/img/icon_instalaciones-dark.svg'
import IconMantenimiento from '../assets/img/icon_mantenimiento-dark.svg'



// Textos del pie en inglés (en las páginas /en…). En español, los de siempre, escritos abajo.
const EN = {
    servicios: ['/en#servicios', 'Tree work'],
    parcelas: ['/en#parcelas', 'Land clearing'],
    preguntas: ['/en#preguntas', 'FAQ'],
    formulario: {
        telefono: 'Your phone number',
        enviar: 'Send',
        legal: <>By pressing ‘Send’ you accept our <Link href="/legal/privacidad">privacy policy</Link> (in Spanish).</>,
        exito: 'Great! We have received your message.',
        error: `Oh no! Something went wrong. Call us on ${TELEFONO_EN}.`,
        faltanCifras: 'Please check the phone number: some digits are missing.',
    },
};

function Footer(){

    const ruta = usePathname();
    const ingles = esRutaInglesa(ruta);
    // Enlace discreto a la misma página en el otro idioma, solo si la tiene (lib/idioma.js)
    const otra = otraVersion(ruta);
    const inicio = ingles ? '/en' : '/';

    // «Presupuesto» baja al formulario de la página; en las que no lo tienen (privacidad, 404) lleva al de la home
    const [presupuesto, setPresupuesto] = useState(ruta?.startsWith('/legal') ? '/#presupuesto' : '#presupuesto');
    useEffect(() => {
        setPresupuesto(document.getElementById('presupuesto') ? '#presupuesto' : `${inicio}#presupuesto`);
    }, [ruta, inicio]);

    return(
        <div className="footer__master" lang={ingles ? 'en' : undefined}>
            <div className="footer__resume">
                <div className="footer__logo">
                    <Image src={HeaderLogoFooter} alt="Gartalia" width={217} height={50} loading='lazy'></Image>
                </div>
                <div className="header__nav">
                <ImgButton
                    link={ingles ? EN.servicios[0] : '/#servicios'}
                    title={ingles ? EN.servicios[1] : 'Poda y tala'}
                    alt={ingles ? `${EN.servicios[1]} icon` : undefined}
                    style="imgButton__white imgb1"
                    icon={IconServicios}
                ></ImgButton>

                <ImgButton
                    link={ingles ? EN.parcelas[0] : '/#parcelas'}
                    title={ingles ? EN.parcelas[1] : 'Parcelas'}
                    alt={ingles ? `${EN.parcelas[1]} icon` : undefined}
                    style="imgButton__white imgb2"
                    icon={IconMantenimiento}
                ></ImgButton>

                <ImgButton
                    link={ingles ? EN.preguntas[0] : '/#preguntas'}
                    title={ingles ? EN.preguntas[1] : 'Preguntas'}
                    alt={ingles ? `${EN.preguntas[1]} icon` : undefined}
                    style="imgButton__white imgb3"
                    icon={IconInstalaciones}
                ></ImgButton>
                </div>
            </div>
            <div className="footer__contacto">
                {ingles
                    ? <h4 className="footer__contacto-title">Worried about a tree? <span>We can help</span></h4>
                    : <h4 className="footer__contacto-title">¿Un árbol que te preocupa? <span>Te ayudamos</span></h4>}
                <StandardButton
                link="tel:+34657170847"
                title={ingles ? 'Call' : 'Llamar'}
                style="standardButton">
                </StandardButton>

                <StandardButton
                link={presupuesto}
                title={ingles ? 'Get a quote' : 'Presupuesto'}
                style="emptyStandardButton">
                </StandardButton>

                <FooterForm textos={ingles ? EN.formulario : undefined}></FooterForm>
            </div>

            {ingles ? (
            <div className="footer__seo-anchor">
            {/* En inglés, solo las páginas en inglés: la home (Valencia) y los pueblos con «en» en lib/seo.js */}
            <SeoAnchor link="/en" texto="Tree surgeon in Valencia"></SeoAnchor>
            {PUEBLOS_EN.map((slug) => (
                <SeoAnchor key={slug} link={`/en/${slug}`} texto={`Tree surgeon in ${MUNICIPIOS[slug].en}`}></SeoAnchor>
            ))}
            </div>
            ) : (
            <div className="footer__seo-anchor">
            <SeoAnchor link="/municipios/eliana" pueblo="La Eliana"></SeoAnchor>
            <SeoAnchor link="/municipios/cullera" pueblo="Cullera"></SeoAnchor>
            <SeoAnchor link="/municipios/cheste" pueblo="Cheste"></SeoAnchor>
            <SeoAnchor link="/municipios/benifaio" pueblo="Benifaió"></SeoAnchor>
            <SeoAnchor link="/municipios/alboraya" pueblo="Alboraya"></SeoAnchor>
            <SeoAnchor link="/municipios/rocafort" pueblo="Rocafort"></SeoAnchor>
            <SeoAnchor link="/municipios/gandia" pueblo="Gandia"></SeoAnchor>
            <SeoAnchor link="/municipios/godella" pueblo="Godella"></SeoAnchor>
            <SeoAnchor link="/municipios/alzira" pueblo="Alzira"></SeoAnchor>
            <SeoAnchor link="/municipios/chiva" pueblo="Chiva"></SeoAnchor>
            <SeoAnchor link="/municipios/pobla-de-vallbona" pueblo="La Pobla de Vallbona"></SeoAnchor>
            <SeoAnchor link="/municipios/moncada" pueblo="Moncada"></SeoAnchor>
            <SeoAnchor link="/municipios/paterna" pueblo="Paterna"></SeoAnchor>
            <SeoAnchor link="/municipios/ribarroja" pueblo="Riba-roja de Túria"></SeoAnchor>
            <SeoAnchor link="/municipios/pucol" pueblo="Puçol"></SeoAnchor>
            <SeoAnchor link="/municipios/montserrat" pueblo="Montserrat"></SeoAnchor>
            <SeoAnchor link="/municipios/alfafar" pueblo="Alfafar"></SeoAnchor>
            <SeoAnchor link="/municipios/mascamarena" pueblo="Mas Camarena"></SeoAnchor>
            <SeoAnchor link="/municipios/vilamarxant" pueblo="Vilamarxant"></SeoAnchor>
            <SeoAnchor link="/municipios/naquera" pueblo="Náquera"></SeoAnchor>
            <SeoAnchor link="/municipios/burjassot" pueblo="Burjassot"></SeoAnchor>
            <SeoAnchor link="/municipios/manises" pueblo="Manises"></SeoAnchor>
            <SeoAnchor link="/municipios/silla" pueblo="Silla"></SeoAnchor>
            <SeoAnchor link="/municipios/benaguasil" pueblo="Benaguasil"></SeoAnchor>
            <SeoAnchor link="/municipios/picassent" pueblo="Picassent"></SeoAnchor>
            <SeoAnchor link="/municipios/alginet" pueblo="Alginet"></SeoAnchor>
            <SeoAnchor link="/municipios/liria" pueblo="Llíria"></SeoAnchor>
            <SeoAnchor link="/municipios/torrent" pueblo="Torrent"></SeoAnchor>
            <SeoAnchor link="/municipios/mislata" pueblo="Mislata"></SeoAnchor>
            <SeoAnchor link="/municipios/albal" pueblo="Albal"></SeoAnchor>
            <SeoAnchor link="/municipios/sedavi" pueblo="Sedaví"></SeoAnchor>
            {/* Zonas nuevas del 28/11/2026: Costa Blanca, La Font de la Figuera y alrededores, Castellón y Sagunto */}
            <SeoAnchor link="/municipios/javea" pueblo="Jávea"></SeoAnchor>
            <SeoAnchor link="/municipios/denia" pueblo="Dénia"></SeoAnchor>
            <SeoAnchor link="/municipios/calpe" pueblo="Calpe"></SeoAnchor>
            <SeoAnchor link="/municipios/moraira" pueblo="Moraira"></SeoAnchor>
            <SeoAnchor link="/municipios/altea" pueblo="Altea"></SeoAnchor>
            <SeoAnchor link="/municipios/benidorm" pueblo="Benidorm"></SeoAnchor>
            <SeoAnchor link="/municipios/font-de-la-figuera" pueblo="La Font de la Figuera"></SeoAnchor>
            <SeoAnchor link="/municipios/xativa" pueblo="Xàtiva"></SeoAnchor>
            <SeoAnchor link="/municipios/ontinyent" pueblo="Ontinyent"></SeoAnchor>
            <SeoAnchor link="/municipios/castellon" pueblo="Castellón"></SeoAnchor>
            <SeoAnchor link="/municipios/benicassim" pueblo="Benicàssim"></SeoAnchor>
            <SeoAnchor link="/municipios/oropesa" pueblo="Oropesa del Mar"></SeoAnchor>
            <SeoAnchor link="/municipios/segorbe" pueblo="Segorbe"></SeoAnchor>
            <SeoAnchor link="/municipios/sagunto" pueblo="Sagunto"></SeoAnchor>
            <SeoAnchor link="/ayuntamientos" texto="Ayuntamientos y empresas"></SeoAnchor>

            </div>
            )}

            <div className="footer__politicas">
                {/* Aviso legal: pendiente de los datos fiscales */}
                <StandardButton
                link="/legal/privacidad"
                title={ingles ? 'Privacy policy (in Spanish)' : 'Política de privacidad'}
                style="emptyStandardButton">
                </StandardButton>

                {/* Política de cookies (29/11/2026), desde que la web usa Google Analytics propio con aviso de cookies */}
                <StandardButton
                link="/legal/cookies"
                title={ingles ? 'Cookie policy (in Spanish)' : 'Política de cookies'}
                style="emptyStandardButton">
                </StandardButton>

                {/* La misma página en el otro idioma, con el mismo estilo discreto */}
                {otra && (
                <StandardButton
                link={otra}
                title={ingles ? 'Versión en español' : 'English version'}
                style="emptyStandardButton">
                </StandardButton>
                )}

            </div>


            {/* Crédito discreto a ermo (Andrés Ortega), autor de la web */}
            <div style={{ backgroundColor: 'transparent', textAlign: 'center', padding: '5px 0', marginTop: '50px' }}>
            <p style={{ color: '#90A495', fontFamily: 'neue-haas-unica, Arial, Helvetica, sans-serif', fontSize: '11px' }}>{ingles ? 'Web design: ' : 'Diseño web: '}<a style={{ color: '#90A495' }} href="https://www.ermo.es/hacer-web-jardinero" title={ingles ? 'Web design for gardeners' : 'Diseño web para jardineros'} target="_blank" rel="noopener">ermo</a></p></div>

    </div>


    )

};

export default Footer;