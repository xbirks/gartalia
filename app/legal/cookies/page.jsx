import React from 'react';
import Link from 'next/link';
import CambiarEleccion from './cambiarEleccion';

// Política de cookies (29/11/2026), desde que la web usa Google Analytics propio (G-BSPSQEJH29) con aviso de cookies.
export default function PoliticaCookies() {
  return (
    <div className="gartalia">
      <div className="master">

      <h1>Política de cookies de Gartalia</h1>

      <br></br><br></br><br></br><p className="p_pol">Última actualización: 29 de noviembre de 2026.</p>

      <br></br><br></br>

      <h2>1. Qué son las cookies</h2>
      <p className="p_pol">Son pequeños archivos que una web guarda en tu navegador para recordar datos de tu visita.</p>

      <h2>2. Qué cookies usamos</h2>
      <p className="p_pol">Solo cookies de análisis de Google Analytics, y <strong>solo si pulsas «Aceptar»</strong> en el aviso de cookies:<br></br><br></br>
      - <strong>_ga</strong>: distingue una visita de otra para contar cuántas personas entran. Dura 2 años.<br></br>
      - <strong>_ga_BSPSQEJH29</strong>: guarda el estado de tu visita. Dura 2 años.<br></br><br></br>
      Las pone Google Analytics, un servicio de Google Ireland Limited.</p>

      <h2>3. Para qué las usamos</h2>
      <p className="p_pol">Para saber cuántas personas visitan la web, cómo llegan (por ejemplo, desde Google o desde el código QR de nuestra furgoneta) y desde qué páginas nos escriben por WhatsApp, nos llaman o nos envían el formulario. No las usamos para publicidad ni para saber quién eres. Nunca enviamos a Google tu nombre, tu teléfono ni lo que escribes en los formularios.<br></br><br></br>
      Además, en nuestro propio servidor contamos cada clic en WhatsApp o en llamar y cada formulario enviado, para saber desde qué páginas nos contactan. Este recuento no usa cookies, no guarda nada en tu navegador y no guarda ningún dato que te identifique: solo la página, el botón y el pueblo.</p>

      <h2>4. Si no las aceptas</h2>
      <p className="p_pol">No se guarda ninguna cookie de análisis. Usamos el modo de consentimiento de Google: la web solo envía a Google avisos sin cookies, que no te identifican, y que Google usa para estimar el número de visitas.</p>

      <h2>5. Dónde se guarda tu elección</h2>
      <p className="p_pol">En tu propio navegador (en su almacenamiento local, con el nombre «gartalia_cookies»), para no volver a preguntarte en cada visita. No es una cookie y no se envía a nadie.</p>

      <h2>6. Cómo cambiar tu elección</h2>
      <p className="p_pol">Puedes aceptar o rechazar otra vez cuando quieras con este botón. Si rechazas, borramos las cookies de Google Analytics de tu navegador. También puedes borrar las cookies desde los ajustes de privacidad de tu navegador.</p>
      <CambiarEleccion />

      <br></br><br></br>

      <h2>7. Datos fuera de la Unión Europea</h2>
      <p className="p_pol">Google puede tratar estos datos en Estados Unidos. Google está adherida al Marco de Privacidad de Datos entre la Unión Europea y Estados Unidos, que garantiza un nivel de protección equivalente al europeo.</p>

      <h2>8. Más información</h2>
      <p className="p_pol">Sobre los datos que nos envías en los formularios, consulta nuestra <Link href="/legal/privacidad">política de privacidad</Link>. Si tienes cualquier duda, escríbenos a gartaliacontacto@gmail.com o llámanos al 657 170 847.</p>

      <br></br><br></br><br></br><br></br><br></br><br></br><br></br>

      </div>
    </div>
  );
}
