'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '../../style.scss';
import '../../components/cabecera/intro.scss';
import IconPresupuesto from '../../assets/img/icon_presupuesto.svg';
import Compressor from 'compressorjs';
import { TELEFONO_EN } from '../../lib/whatsapp-en';
import { medir, datosDePagina } from '../../lib/medicion';

// Formulario «¿Prefieres que te llamemos?» en inglés: el mismo de las páginas en español (app/contactForm.jsx
// y components/presupuesto), con los textos traducidos. Va al mismo sitio (/api/sentEmail) con los mismos campos.
// El servicio llega con «[EN] » delante para que Carlos sepa que ha de contestar en inglés.
const PREFIJO = '[EN] ';

function Formulario() {
  const [formData, setFormData] = useState({ name: '', tel: '', email: '', service: '', location: '', images: [] });
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [status, setStatus] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      new Compressor(file, {
        quality: 0.6,
        maxWidth: 1920,
        maxHeight: 1080,
        success(result) {
          const reader = new FileReader();
          reader.readAsDataURL(result);
          reader.onloadend = () => {
            setFormData((prev) => ({ ...prev, images: [...prev.images, reader.result] }));
            setSelectedFiles((prev) => [...prev, result.name]);
          };
        },
        error(err) {
          console.error('Error during image compression:', err.message);
        },
      });
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Se aceptan espacios y prefijos (+34, +44); lo que cuenta es que haya al menos 9 cifras.
    if (formData.tel.replace(/\D/g, '').length < 9) {
      setStatus('telefono');
      return;
    }
    if (!acceptedPolicy) {
      setStatus('error');
      alert('Please accept the privacy policy.');
      return;
    }

    try {
      const response = await fetch('/api/sentEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: `${PREFIJO}${formData.service}` }),
      });

      if (response.ok) {
        setStatus('success');
        medir('formulario_enviado', { ...datosDePagina(window.location.pathname), formulario: 'presupuesto' });
        setFormData({ name: '', tel: '', email: '', service: '', location: '', images: [] });
        setSelectedFiles([]);
        setAcceptedPolicy(false);
      } else {
        const error = await response.text();
        throw new Error(error);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus('error');
    }
  };

  return (
    <div className="form__master">
      <div className="form__header">
        <div className="form__header-text">
          <h2>Would you rather <br /> we called you?</h2>
          <p className="tel_anchor">Tell us about the tree and upload a few photos.</p>
        </div>
        <Image id="iconpresu" src={IconPresupuesto} alt="Quote icon" />
      </div>

      <form onSubmit={handleSubmit} className="form__inputs" encType="multipart/form-data">
        <input type="text" name="name" placeholder="What’s your name?" value={formData.name} onChange={handleChange} required />

        <input
          type="tel"
          name="tel"
          placeholder="What’s your phone number?"
          value={formData.tel}
          onChange={handleChange}
          required
          inputMode="tel"
          autoComplete="tel"
        />

        <input
          type="text"
          name="service"
          placeholder="What do you need? E.g. fell a pine"
          value={formData.service}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Which town are you in?"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input type="file" id="file-upload" name="image" multiple onChange={handleFileChange} style={{ display: 'none' }} />
        <label htmlFor="file-upload" className="custom-file-upload">Upload photos of the tree or the plot (optional)</label>
        <div className="file-selected">{selectedFiles.length > 0 ? selectedFiles.join(', ') : 'No photos selected'}</div>

        <label className="label__checkbox">
          <input type="checkbox" checked={acceptedPolicy} onChange={() => setAcceptedPolicy(!acceptedPolicy)} />
          <p>I have read and accept the <Link href="/legal/privacidad">privacy policy</Link> (in Spanish).</p>
        </label>

        <button type="submit" disabled={!acceptedPolicy} className="form__send-button">
          <p>Send</p>
        </button>
      </form>

      {status === 'success' && <p className="success-message">Great! We have received your message.</p>}
      {status === 'error' && <p className="error-message">Oh no! Something went wrong. Call us on {TELEFONO_EN}.</p>}
      {status === 'telefono' && <p className="error-message">Please check the phone number: some digits are missing.</p>}
    </div>
  );
}

// Envoltorio con el ancla #presupuesto y el hueco de abajo, como components/presupuesto/presupuesto.jsx
export default function Presupuesto() {
  return (
    <div id="presupuesto" style={{ paddingBottom: '4vh' }}>
      <Formulario />
    </div>
  );
}
