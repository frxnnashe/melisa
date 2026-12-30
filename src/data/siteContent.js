export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Servicios', href: '#services' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroImages = [
  '/hero/hero-7.webp',
  '/hero/hero-2.webp',
  '/hero/hero-3.webp',
  '/hero/hero-4.webp',
  '/hero/hero-5.webp',
  '/hero/hero-6.webp',
  '/hero/hero-1.webp',
]

export const portfolioCategories = [
  { id: 'bodas', label: 'Historias de Bodas' },
  { id: 'retratos', label: 'Sesiones y Retratos' },
  { id: 'eventos', label: 'Cobertura de eventos' },
  { id: 'producto', label: 'Arquitectura y Gastronomía' },
  { id: 'drone', label: 'Video & Dron Cinematográfico' },
]

export const weddings = [
  {
    couple: 'William & Milagros',
    location: 'Patagonia Argentina',
    variant: 'art',
    images: Array.from({ length: 7 }, (_, index) => `/bodas/william-milagros-${index + 1}.webp`),
  },
  {
    couple: 'Ailen & Otto',
    location: 'Patagonia Argentina',
    variant: 'art',
    images: [3, 1, 4, 2].map((number) => `/album-2112/ailen-otto-${number}.webp`),
  },
  {
    couple: 'Andrea & Facu',
    location: 'Patagonia Argentina',
    variant: 'art',
    images: [
      '/bodas/andrea-facu-1.webp',
      '/album-2112/fiesta-1.webp',
      '/bodas/andrea-facu-3.webp',
      '/album-2112/fiesta-2.webp',
      '/bodas/andrea-facu-5.webp',
      '/album-2112/fiesta-3.webp',
      '/bodas/andrea-facu-7.webp',
      '/bodas/andrea-facu-8.webp',
    ],
  },
  {
    couple: 'Poli & Jona',
    location: 'Club Suizo, Bariloche',
    images: Array.from({ length: 7 }, (_, index) => `/actualizacion/poli-jona-${index + 1}.webp`),
  },
  {
    couple: 'Belén & Juan',
    location: 'Capilla San Eduardo y Hotel Llao Llao',
    images: Array.from({ length: 6 }, (_, index) => `/actualizacion/belen-juan-${index + 1}.webp`),
  },
  {
    couple: 'Estefi & Javo',
    location: 'Lowtar, Dina Huapi, Bariloche',
    images: Array.from({ length: 5 }, (_, index) => `/actualizacion/estefi-javo-${index + 1}.webp`),
  },
  {
    couple: 'Estefi & Nata',
    location: 'Posada del Sol, Parque Nahuel Huapi',
    images: Array.from({ length: 8 }, (_, index) => `/actualizacion/estefi-nata-${index + 1}.webp`),
  },
  {
    couple: 'Sol & Darko',
    location: 'Patagonia Argentina',
    images: ['/boda-sol-1.webp', '/boda-sol-2.webp', '/boda-sol-3.webp'],
  },
  {
    couple: 'Marcelo & Michelli',
    location: 'Hotel Llao Llao',
    images: [
      '/boda-marcelo-1.webp',
      '/boda-marcelo-2.webp',
      '/boda-marcelo-3.webp',
    ],
  },
  {
    couple: 'Barby & Luis',
    location: 'Villa La Angostura, Patagonia',
    images: ['/boda-barby-1.webp', '/boda-barby-2.webp', '/boda-barby-3.webp'],
  },
  {
    couple: 'Emma & Dante',
    location: 'Club Suizo, Bariloche',
    images: Array.from({ length: 6 }, (_, index) => `/boda-ema-${index + 1}.webp`),
  },
]

export const partyImages = [
  ...Array.from({ length: 4 }, (_, index) => `/album-2112/fiesta-${index + 1}.webp`),
  ...Array.from({ length: 5 }, (_, index) => `/fiesta-${index + 1}.webp`),
  ...Array.from({ length: 6 }, (_, index) => `/album/fiesta-${index + 1}.webp`),
]

export const momentImages = Array.from(
  { length: 6 },
  (_, index) => `/instante-${index + 1}.webp`,
)

export const postWeddingImages = [
  ...Array.from({ length: 3 }, (_, index) => `/postboda-${index + 1}.webp`),
  ...Array.from({ length: 4 }, (_, index) => `/album/postboda-${index + 1}.webp`),
]

export const portraitGroups = [
  {
    title: 'Willi & Mili',
    description: 'Circuito Chico, Bariloche',
    images: Array.from({ length: 6 }, (_, index) => `/album-2112/willi-mili-${index + 1}.webp`),
  },
  {
    title: 'Parejas, familias y retratos',
    description: 'Una mirada personal para cada historia.',
    images: Array.from({ length: 4 }, (_, index) => `/actualizacion/retratos/personales-${index + 1}.webp`),
  },
  {
    title: 'Pedida de mano sorpresa en Bariloche',
    description: 'Una experiencia íntima en los paisajes de la Patagonia.',
    images: Array.from({ length: 4 }, (_, index) => `/actualizacion/retratos/propuesta-${index + 1}.webp`),
  },
  {
    title: 'Primavera',
    description: 'Flores y colores vibrantes.',
    images: Array.from({ length: 3 }, (_, index) => `/actualizacion/retratos/primavera-${index + 1}.webp`),
  },
  {
    title: 'Verano',
    description: 'Lagos turquesas y atardeceres tardíos.',
    images: Array.from({ length: 8 }, (_, index) => `/actualizacion/retratos/verano-${index + 1}.webp`),
  },
  {
    title: 'Otoño',
    description: 'Tonos ocres y dorados.',
    images: Array.from({ length: 8 }, (_, index) => `/actualizacion/retratos/otono-${index + 1}.webp`),
  },
  {
    title: 'Invierno Patagónico',
    description: 'Magia bajo la nieve y paisajes blancos.',
    images: Array.from({ length: 6 }, (_, index) => `/actualizacion/retratos/invierno-${index + 1}.webp`),
  },
]

export const landscapeImages = Array.from({ length: 20 }, (_, index) => `/actualizacion/retratos/paisajes-${index + 1}.webp`)

export const portraitLocations = [
  {
    title: 'Lagos y montañas',
    description: 'Vistas panorámicas desde la costa y los miradores.',
    images: Array.from({ length: 3 }, (_, index) => `/album-2112/locaciones-${index + 1}.webp`),
  },
  {
    title: 'Circuito Chico',
    description: 'Bahía López, Punto Panorámico y Golf de Llao Llao.',
    images: Array.from({ length: 3 }, (_, index) => `/circuito-${index + 1}.webp`),
  },
  {
    title: 'Estepa y Mirador del Valle Encantado',
    description: 'Paisajes inmensos y formaciones rocosas.',
    images: Array.from({ length: 5 }, (_, index) => `/estepa-${index + 1}.webp`),
  },
  {
    title: 'Villa La Angostura y Camino de los 7 Lagos',
    description: 'Bosques, lagos y caminos de montaña.',
    images: Array.from({ length: 4 }, (_, index) => `/locaciones-${index + 1}.webp`),
  },
  {
    title: 'San Martín de los Andes',
    description: 'Sesiones a destino con locación coordinada.',
    images: [],
  },
]

export const eventImages = Array.from(
  { length: 14 },
  (_, index) => `/evento-${index + 1}.webp`,
)

export const eventGroups = [
  { title: 'Espectáculos y artes escénicas', images: Array.from({ length: 5 }, (_, index) => `/actualizacion/arte-eventos/espectaculos-${index + 1}.webp`) },
  { title: 'Fiesta de la Nieve', images: Array.from({ length: 5 }, (_, index) => `/actualizacion/arte-eventos/nieve-${index + 1}.webp`) },
  { title: 'Encuentros y celebraciones', images: Array.from({ length: 4 }, (_, index) => `/actualizacion/arte-eventos/encuentros-${index + 1}.webp`) },
  { title: 'Marcas y experiencias', images: Array.from({ length: 3 }, (_, index) => `/actualizacion/arte-eventos/marcas-${index + 1}.webp`) },
]

export const brandGroups = [
  { title: 'Espacios y ambientación', images: Array.from({ length: 2 }, (_, index) => `/actualizacion/arte-eventos/espacios-${index + 1}.webp`) },
  { title: 'Gastronomía y producto', images: Array.from({ length: 3 }, (_, index) => `/actualizacion/arte-eventos/gastronomia-${index + 1}.webp`) },
]

export const services = [
  {
    id: 'bodas',
    title: 'Fotografía de Boda',
    description: 'Bodas en Bariloche y a destino.',
    price: 'Desde USD 450',
    quote: true,
    features: [
      'Cobertura completa del evento.',
      'Sesiones preboda y postboda.',
      'Video documental y dron.',
      'Bodas íntimas o elopements.',
      'Asesoramiento integral para planificar tu boda.',
    ],
  },
  {
    id: 'retratos',
    title: 'Retratos y Tour Fotográfico',
    description: 'Tour fotográfico.',
    price: 'Desde USD 200',
    features: [
      'Sesiones personalizadas para parejas, familias y ensayos fotográficos.',
      'Pedidas de mano sorpresa.',
      'Servicio de video documental y video con dron.',
      'Locaciones en Bariloche, Villa La Angostura y San Martín de los Andes.',
    ],
  },
  {
    id: 'eventos',
    title: 'Fotografía de Eventos y Marcas',
    description: 'Cobertura integral audiovisual.',
    price: 'Desde USD 250',
    quote: true,
    features: [
      'Cobertura de eventos corporativos e institucionales.',
      'Eventos privados, aniversarios, cumpleaños y fiestas de 15 años.',
      'Video en vivo del momento.',
      'Video documental y clips de video.',
      'Proyectos audiovisuales y contenido para marcas. Consultar cotización.',
    ],
  },
]

export const reviews = [
  {
    id: 5,
    name: 'Belén',
    title: 'La mejor fotógrafa para tu boda',
    text: 'El día de nuestra boda fue único y en gran parte se debe a Melisa, ya que nos acompañó desde el comienzo y nos ayudó con ideas creativas y compartiendo su experiencia.',
    date: '20/10/2025',
    sourceImage: '/actualizacion/resena-belen.webp',
  },
  {
    id: 1,
    name: 'Natalia',
    title: 'Gracias Melisa',
    text: 'Desde la primera entrevista nos generó confianza. Retrató los momentos más importantes de forma espontánea y nos dejó recuerdos para toda la vida.',
    date: '20/02/2025',
  },
  {
    id: 2,
    name: 'Sol & Darko',
    title: 'Boda Darko & Sol',
    text: 'Estamos muy felices de haber compartido este momento con Meli. Es una excelente profesional y una persona que contagia su buena onda.',
    date: '19/01/2023',
  },
  {
    id: 3,
    name: 'Maximiliano',
    title: 'Casamiento',
    text: 'Melisa estuvo siempre a disposición y nos quedaron fotos hermosas de uno de los mejores días de nuestras vidas.',
    date: '24/10/2024',
  },
  {
    id: 4,
    name: 'Nahir',
    title: 'Todo muy lindo',
    text: 'Nos encantaron las fotos y los clips de la preboda y la boda. Nos hizo sentir muy cómodos durante toda la cobertura.',
    date: '11/04/2025',
  },
]

export const awards = [
  { name: 'Wedding Awards 2025', src: '/actualizacion/premio-2025.webp' },
  { name: 'Wedding Awards 2024', src: '/actualizacion/premio-2024.webp' },
  { name: 'Casamientos.com', src: '/premio-1.webp' },
]

export const instagramUrl = 'https://www.instagram.com/fotosmelisasantacruz/'
export const contactEmail = 'fotografiamsc@gmail.com'
export const photoTourUrl = 'https://www.barilochefototour.com.ar/'
export const googleReviewsUrl =
  'https://www.google.com/search?q=Fotografia+Melisa+Santa+Cruz+Bariloche+rese%C3%B1as'
