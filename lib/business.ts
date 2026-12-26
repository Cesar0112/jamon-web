// Todos los datos del negocio se editan en este archivo.
// Los valores marcados con "EJEMPLO" se cambian con las respuestas del cliente.
// El nombre del negocio se configura con la variable de entorno NEXT_PUBLIC_BUSINESS_NAME.

export type Product = {
  name: string;
  description: string;
  price: string;
};

export const business = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || "Jamón Cubano",
  tagline: "Jamón curado con tiempo y cuidado",
  intro:
    "Elaboramos jamón de forma artesanal, pieza por pieza. Escríbenos y te contamos cómo hacer tu pedido.",
  story:
    "Somos un pequeño negocio de elaboración de jamón. Trabajamos con calma, cuidando cada pieza para que llegue a tu mesa con buen sabor y buena textura. Cada pedido lo atendemos directamente contigo.",
  location: "Cuba", // EJEMPLO: provincia o ciudad si el cliente lo autoriza
  whatsapp: "5350000000", // EJEMPLO: número real con código de país, sin + ni espacios
  phone: "", // EJEMPLO: teléfono si el cliente lo quiere mostrar
  facebook: "", // EJEMPLO: enlace a la página de Facebook
  hours: "", // EJEMPLO: horario de atención
  delivery: "", // EJEMPLO: zona de entrega
  products: [
    {
      name: "Jamón entero",
      description: "Pieza completa curada, ideal para compartir en familia o para negocios.",
      price: "A consultar",
    },
    {
      name: "Jamón en porciones",
      description: "Porciones listas para llevar, en el peso que necesites.",
      price: "A consultar",
    },
    {
      name: "Otros productos",
      description: "Pregúntanos por otros embutidos y combinaciones disponibles.",
      price: "A consultar",
    },
  ] as Product[],
  steps: [
    {
      title: "Escríbenos",
      text: "Mándanos un mensaje por WhatsApp con lo que quieres pedir.",
    },
    {
      title: "Confirmamos",
      text: "Te decimos precio, disponibilidad y forma de entrega.",
    },
    {
      title: "Recibes tu pedido",
      text: "Acordamos día y lugar de entrega.",
    },
  ],
  faq: [
    {
      question: "¿Cómo hago un pedido?",
      answer:
        "Escríbenos por WhatsApp. Te respondemos con precio, disponibilidad y forma de entrega.",
    },
    {
      question: "¿Cuál es el precio?",
      answer:
        "El precio depende del producto y del peso. Escríbenos y te lo decimos sin compromiso.",
    },
    {
      question: "¿Hacen entregas?",
      answer: "Escríbenos para confirmar la zona y la forma de entrega.",
    },
  ],
};

export const WA_DEFAULT_MESSAGE = `Hola, vi su página web y quiero información sobre ${business.name}.`;

export function waLink(message: string = WA_DEFAULT_MESSAGE): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
