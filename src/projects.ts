export type Project = {
  name: string
  description: string
  stack: string[]
  badge?: string
  wide?: boolean
  image?: { src: string; alt: string }
  links: { label: string; url: string }[]
}

export const taller = {
  before: '/proyectos/taller-1.webp',
  after: '/proyectos/taller-2.webp',
  stack: ['Next.js 16', 'React 19', 'Node 24', 'SQLite', 'SSE', 'Vercel', 'VPS'],
  links: [
    { label: 'ver la 2.0', url: 'https://taller.nicogarcia.dev' },
    { label: 'ver la 1.0', url: 'https://taller-v1.nicogarcia.dev' },
    { label: 'la historia', url: '/blog/repetir-el-tfg' },
  ],
  // Portada, Lighthouse móvil, mediana de varias pasadas (dic. 2026)
  metrics: [
    { label: 'Rendimiento', before: '60', after: '93' },
    { label: 'Accesibilidad', before: '73', after: '100' },
    { label: 'Carga (LCP)', before: '10,7 s', after: '1,5 s' },
    { label: 'Peso', before: '2,6 MB', after: '0,9 MB' },
  ],
}

// Los que llevan imagen salen en grande; el resto, en tarjetas pequeñas.
export const projects: Project[] = [
  {
    name: 'abuelo-panel',
    description: 'Panel para que la familia vea cómo va el abuelo: recoge los datos de su reloj cada 15 minutos y los resume en una frase. Lo compara con su día normal y avisa si deja de llegar señal.',
    stack: ['Python', 'Docker', 'VPS'],
    image: { src: '/proyectos/abuelo-panel.webp', alt: 'Panel con datos de ejemplo: horas de sueño, pasos y pulso de las últimas 24 horas' },
    links: [
      { label: 'código', url: 'https://github.com/niicogrc/abuelo-panel' },
      { label: 'la historia', url: '/blog/reloj-del-abuelo' },
    ],
  },
  {
    name: 'brújula',
    description: 'Cuentas lo que te pasa y te dice qué trámite necesitas y cuál viene después. La IA solo elige el trámite: pasos, plazos y enlaces salen de un catálogo con fuentes oficiales.',
    stack: ['Next.js', 'TypeScript', 'IA'],
    badge: 'En equipo · Build night Barraca × SOTI',
    image: { src: '/proyectos/brujula.webp', alt: 'Buscador de Brújula, con un campo para describir tu situación' },
    links: [
      { label: 'demo', url: 'https://build.barraca.house/punto-atencion-ciudadana/brujula-a' },
      { label: 'código', url: 'https://github.com/barracafh/build-brujula-a' },
      { label: 'la historia', url: '/blog/brujula-una-noche' },
    ],
  },
  {
    name: 'ak820-studio',
    description: 'App de Windows para controlar mi teclado sin el programa oficial: luces con vista previa en vivo, perfiles, y fotos o GIF en su pantallita. Habla con él por USB, byte a byte.',
    stack: ['Python', 'JavaScript', 'USB HID'],
    wide: true,
    image: { src: '/proyectos/ak820-studio.webp', alt: 'AK820 Studio con el teclado virtual iluminado en rosa, los efectos y los ajustes de color' },
    links: [{ label: 'la historia', url: '/blog/ak820-studio' }],
  },
  {
    name: 'ticket-matchmaker',
    description: 'Asigna cada ticket de soporte a la persona más adecuada con un LLM, y explica por qué la ha elegido.',
    stack: ['Python', 'LLM'],
    badge: '🏆 Ganador del GigPlus Hackathon 2025',
    links: [{ label: 'código', url: 'https://github.com/niicogrc/gigplus-hackathon' }],
  },
  {
    name: 'worldcup-2026',
    description: 'Porra web del Mundial 2026 entre amigos: fase de grupos y playoffs con sistema 1-X-2, bonus Bota de Oro y ranking automático.',
    stack: ['TypeScript', 'PostgreSQL', 'Vercel'],
    links: [
      { label: 'código', url: 'https://github.com/niicogrc/worldcup-2026' },
      { label: 'web', url: 'https://worldcup.nicogarcia.dev' },
      { label: 'la historia', url: '/blog/porra-mundial' },
    ],
  },
  {
    name: 'telegram-nutricion-bot',
    description: 'Bot de Telegram con IA que manda cada mañana el menú del día y resuelve dudas de intercambios de comida. Corre 24/7 en producción.',
    stack: ['Python', 'Claude API', 'Railway'],
    links: [
      { label: 'código', url: 'https://github.com/niicogrc/telegram-nutricion-bot' },
      { label: 'la historia', url: '/blog/bot-nutricion' },
    ],
  },
  {
    name: 'CompressedBlocksPlugin',
    description: 'Plugin de Paper para Minecraft que comprime bloques 9:1 por niveles y los descomprime con el crafteo vanilla.',
    stack: ['Java', 'Paper'],
    links: [
      { label: 'código', url: 'https://github.com/niicogrc/CompressedBlocksPlugin' },
      { label: 'la historia', url: '/blog/bloques-comprimidos' },
    ],
  },
]
