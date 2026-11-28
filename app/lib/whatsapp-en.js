// Mensajes de WhatsApp de las páginas en inglés: así Carlos sabe desde el primer mensaje que ha de contestar en inglés.
// En inglés no hay mensaje de la furgoneta (components/contacto/origen.js).
export const MENSAJE_GENERAL_EN = "Hello, I'd like a quote for a tree.";

// Mensaje con el pueblo al final («… in Jávea.») o donde diga {en} si la frase lo pide; en la home en inglés, sin pueblo.
export const mensajeEn = (texto, pueblo) => {
  const en = pueblo ? ` in ${pueblo}` : '';
  return texto.includes('{en}') ? `Hello, ${texto.replace('{en}', en)}.` : `Hello, ${texto}${en}.`;
};

// Teléfono escrito para quien llama desde un móvil extranjero
export const TELEFONO_EN = '+34 657 170 847';
