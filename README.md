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

## Escribir un post

Crea un `.md` en [`src/posts/`](src/posts). El nombre del archivo es la dirección (`/blog/nombre`) y la cabecera lleva `title`, `date` (`AAAA-MM`), `excerpt` y `tags`; `image` y `alt` son opcionales.

## Efectos

Están en [`src/effects/`](src/effects): el arranque, los comandos que se teclean, el fondo y la terminal del final (escribe `help`). Con `prefers-reduced-motion` no hay animaciones, y el texto está siempre en el DOM. Para volver a ver el arranque, escribe `reboot`.

Al fusionar en `main`, Vercel publica la web.
