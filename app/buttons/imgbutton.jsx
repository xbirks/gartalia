import React from 'react';
import Image from 'next/image';


// alt: las páginas en inglés pasan el suyo.
function ImgButton({link, title, style, icon, alt}) {
   
    return(

    <div className="imgButton">
        <a href={link}>
            <div className={style}>
                <p className="imgButton__title">{title}</p>
                <div className="imgButton__icon">
                <Image src={icon} alt={alt ?? `icono de ${title} animado`}></Image>
                </div>
            </div>
        </a>
    </div>

);
}

export default ImgButton;