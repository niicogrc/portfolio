# nicogarcia.dev

Mi portfolio, con estética de terminal: experiencia, proyectos y contacto.

**[nicogarcia.dev](https://nicogarcia.dev)**

Hecho con React 19, TypeScript y Vite. Modo oscuro y claro, y sin más dependencias que React.

## En local

```bash
npm install
npm run dev      # desarrollo
npm run build    # comprueba tipos y compila
npm run lint
```

## Añadir un proyecto

Los proyectos están en [`src/projects.ts`](src/projects.ts). Cada uno lleva nombre, descripción, tecnologías y enlaces; la imagen y la etiqueta son opcionales. Las capturas van en `public/proyectos/`, en WebP de 900 px de ancho.

Al fusionar en `main`, Vercel publica la web.
