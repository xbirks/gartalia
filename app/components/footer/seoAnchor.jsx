"use client";

import Link from 'next/link';
import '../../style.scss';

// texto: para enlaces que no son «Poda y tala en …» (p. ej. «Ayuntamientos y empresas» o los de las páginas en inglés).
function SeoAnchor({pueblo, link, texto}){
    
    return(<div>
        <Link href={link}>{texto ?? <>Poda y tala en {pueblo}</>}</Link>
    </div>)
};

export default SeoAnchor;