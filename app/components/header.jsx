"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import HeaderLogo from '../assets/icon/gartalia_header_logo.svg';
import HeaderName from '../assets/icon/gartalia_name_logo.svg';
import HeaderTree from '../assets/icon/gartalia_tree_logo.svg';
import ImgButton from '../buttons/imgbutton';
import WhatsAppCabecera from './contacto/whatsappCabecera';
import IconServicios from '../assets/img/icon_servicios.svg';
import IconInstalaciones from '../assets/img/icon_instalaciones.svg';
import IconMantenimiento from '../assets/img/icon_mantenimiento.svg';
import { esRutaInglesa } from '../lib/idioma';
import { MENSAJE_GENERAL_EN } from '../lib/whatsapp-en';

// Textos de la cabecera en cada idioma. Es un componente de cliente para saber la dirección (usePathname),
// que también funciona al generar las páginas en el servidor: el HTML de /en… ya sale en inglés.
const TEXTOS = {
    es: {
        inicio: '/',
        logo: 'Gartalia, poda y tala en altura en Valencia',
        servicios: ['/#servicios', 'Poda y tala'],
        parcelas: ['/#parcelas', 'Parcelas'],
        preguntas: ['/#preguntas', 'Preguntas'],
    },
    en: {
        inicio: '/en',
        logo: 'Gartalia, tree pruning and felling in Valencia',
        servicios: ['/en#servicios', 'Tree work'],
        parcelas: ['/en#parcelas', 'Land clearing'],
        preguntas: ['/en#preguntas', 'FAQ'],
        mensaje: MENSAJE_GENERAL_EN,
    },
};

function Header() {
    const ingles = esRutaInglesa(usePathname());
    const t = ingles ? TEXTOS.en : TEXTOS.es;
    // En español, los textos alternativos de los iconos son los de siempre (los pone ImgButton)
    const alt = (titulo) => (ingles ? `${titulo} icon` : undefined);

    return (
        <div className="header__master" lang={ingles ? 'en' : undefined}>
            <div>
                {/* Los logos se cargan al momento (priority): están arriba del todo y, en diferido, tardaban en aparecer en el móvil.
                    Son tres versiones según el ancho (style.scss) y pesan unos 15 KB entre todas. */}
                <Link href={t.inicio} className="header__logo">
                    <Image className="header__var-logo1" src={HeaderLogo} alt={t.logo} height={50} width={217} priority />
                    <Image className="header__var-logo2" src={HeaderName} alt="Gartalia" height={50} width={150} priority />
                    <Image className="header__var-logo3" src={HeaderTree} alt="Gartalia" height={50} width={53} priority />
                </Link>
            </div>

            <div className="header__nav">
                <ImgButton
                    link={t.servicios[0]}
                    title={t.servicios[1]}
                    alt={alt(t.servicios[1])}
                    style="imgButton__white imgb1"
                    icon={IconServicios}
                />
                <ImgButton
                    link={t.parcelas[0]}
                    title={t.parcelas[1]}
                    alt={alt(t.parcelas[1])}
                    style="imgButton__white imgb2"
                    icon={IconMantenimiento}
                />
                <ImgButton
                    link={t.preguntas[0]}
                    title={t.preguntas[1]}
                    alt={alt(t.preguntas[1])}
                    style="imgButton__white imgb3"
                    icon={IconInstalaciones}
                />
            </div>

            <WhatsAppCabecera mensaje={t.mensaje} />
        </div>
    );
}

export default Header;
