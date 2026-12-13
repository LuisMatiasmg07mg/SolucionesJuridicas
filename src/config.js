// Datos de contacto del estudio: reemplazar por los reales antes de publicar.
export const CONTACT = {
  whatsapp: '56912345678', // formato internacional, sin "+" ni espacios
  phoneDisplay: '+56 9 1234 5678',
  email: 'contacto@solucionesjuridicas.cl',
  address: 'Av. Providencia, Santiago',
  instagram: 'https://www.instagram.com/solucionesjuridicascl/',
};

export const whatsappUrl = (text = '') =>
  `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
