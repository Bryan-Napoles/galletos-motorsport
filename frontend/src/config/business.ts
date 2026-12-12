export const business = {
  name: "Galleto's Motorsport",

  established: 2006,

  slogan: 'Nacidos para rodar, hechos para destacar',

  commercialPhrase: 'Equipamos máquinas, creamos estilos',

  description:
    'Refacciones, rines, spoilers, defensas y accesorios automotrices para Combis, Urvans, Vochos y otros vehículos.',

  contact: {
    whatsapp: '',
    phone: '',
    email: '',
    address: '',
  },

  businessHours: {
    days: 'Lunes a viernes',
    opening: '09:00',
    closing: '18:00',
    display: 'Lunes a viernes de 9:00 a 18:00 h',
  },

  shipping: {
    local: true,
    description: 'Envíos locales',
  },

  pricing: {
    configurable: true,
    currency: 'MXN',
  },

  social: {
    facebook:
      'https://www.facebook.com/profile.php?id=61597024092646',

    instagram:
      'https://www.instagram.com/galletosmotorsport/',

    tiktok:
      'https://www.tiktok.com/@galletosmotorsport',
  },
} as const;
