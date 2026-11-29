import "./style.scss";
import Header from './components/header.jsx';
import Footer from "./components/footer.jsx";
import JsonLd from './components/seo/jsonLd';
import Medicion from './components/medicion/medicion';
import AvisoCookies from './components/medicion/avisoCookies';
import { ID_ANALYTICS, CLAVE_COOKIES } from './lib/medicion';
import { SITE_URL, MARCA, IMAGEN_SOCIAL, jsonLdEmpresa } from './lib/seo';


export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Gartalia | Poda y tala en altura en Valencia',
  description: 'Poda y tala en altura de pinos, palmeras y árboles grandes en Valencia y el Camp de Túria. También desbrozamos parcelas.',
  applicationName: MARCA,
  authors: [{ name: MARCA, url: SITE_URL }],
  creator: MARCA,
  publisher: MARCA,
  robots: { index: true, follow: true },
  // Verificación de Search Console (propiedad https://www.gartalia.com/ de la cuenta de Gartalia). No quitar.
  verification: { google: 'it-I9P93NcjQEKe7t1fLLYJSnQ2sqpwRT4lmN8hGRBc' },
  // Iconos: app/favicon.ico, app/icon.png y app/apple-icon.png (Next.js los enlaza solo)
  openGraph: {
    siteName: MARCA,
    locale: 'es_ES',
    type: 'website',
    images: [IMAGEN_SOCIAL],
  },
}

export const viewport = {
  themeColor: '#6BDB8A',
}


export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/usg7enf.css"></link>

        {/* Google Analytics propio (G-BSPSQEJH29, cuenta del usuario, desde el 29/11/2026). Sustituye al Tag Manager de Andrés.
            Modo de consentimiento: hasta que la visita pulsa «Aceptar» en el aviso de cookies no se guarda ninguna cookie,
            y Google solo recibe avisos sin cookies. La elección se guarda en este navegador (components/medicion/avisoCookies).
            En local y en vistas previas no se carga el script de Google, para no mezclar datos de prueba. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var ID='${ID_ANALYTICS}';window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var e=null;try{e=localStorage.getItem('${CLAVE_COOKIES}');}catch(x){}gtag('consent','default',{analytics_storage:e==='si'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});gtag('set','ads_data_redaction',true);gtag('js',new Date());gtag('config',ID);var h=location.hostname;if(h==='www.gartalia.com'||h==='gartalia.com'){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);}})();`,
          }}
        />

        <JsonLd data={jsonLdEmpresa()} />
      </head>
      <body>






        <div className="master__gartalia">
        <Header />
          {children}
        <Footer />
        </div>
        <Medicion />
        <AvisoCookies />
      </body>
    </html>
  );
}
