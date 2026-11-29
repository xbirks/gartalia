import React, { useState } from 'react';
import Link from 'next/link';
import { medir, datosDePagina } from './lib/medicion';

// Textos del formulario del pie. Las páginas en inglés pasan los suyos en «textos» (lo que no pasen sale en español).
const TEXTOS = {
    telefono: 'Tu teléfono',
    enviar: 'Enviar',
    legal: <>Al pulsar «Enviar» aceptas nuestra <Link href="/legal/privacidad">política de privacidad</Link>.</>,
    exito: '¡Qué bien! Hemos recibido tu mensaje.',
    error: '¡Oh no! Algo ha fallado. Llámanos al 657 170 847.',
    faltanCifras: 'Revisa el teléfono: faltan cifras.',
};

function FooterForm({ textos }) {
    const t = { ...TEXTOS, ...textos };
    const [tel, setTel] = useState('');
    const [status, setStatus] = useState(''); // Añadido para manejar los estados de éxito o error

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus(''); // Resetear el estado antes de enviar
        // Se aceptan espacios y +34; lo que cuenta es que haya al menos 9 cifras.
        if (tel.replace(/\D/g, '').length < 9) {
            setStatus('telefono');
            return;
        }

        const response = await fetch('/api/footerEmail', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ tel })
        });

        if (response.ok) {
            setStatus('success');
        medir('telefono_enviado', { ...datosDePagina(window.location.pathname), formulario: 'telefono-pie' });
        } else {
            setStatus('error');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="tel"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                placeholder={t.telefono}
                required
                inputMode="tel"
                autoComplete="tel"
            />
            <button type="submit" className="form__send-button">
                <p>{t.enviar}</p>
            </button>
            <p className="footer__legal">{t.legal}</p>
            {status === 'success' && <p className="success-message">{t.exito}</p>}
            {status === 'error' && <p className="error-message">{t.error}</p>}
            {status === 'telefono' && <p className="error-message">{t.faltanCifras}</p>}
        </form>
    );
}

export default FooterForm;
