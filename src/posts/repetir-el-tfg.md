---
title: He repetido mi TFG, año y medio después
date: 2026-12
excerpt: Era mi primer proyecto grande y estaba muy orgulloso. Estas navidades lo he vuelto a abrir. Uf.
image: /proyectos/taller-2.webp
alt: Portada de la 2.0: una talla en primer plano y el titular «Imágenes que hablan con el alma»
tags: Next.js, Seguridad, Claude
---
Mi TFG fue la web del taller de imaginería religiosa de mi tío, en Torrevieja. Le tenía mucho cariño, porque era lo primero que programaba como tal. Hay cosas que a día de hoy me ha dolido ver:

- Cualquiera podía leer los encargos de los clientes **sin iniciar sesión**.
- Con un token inventado, eras administrador. Yo leía el token, pero nunca comprobaba la firma.
- El chat en tiempo real no llegaba a conectar.
- El chatbot daba el teléfono 123 456 789. Nunca lo cambié.
- La portada tardaba más de 10 segundos en aparecer en un móvil con conexión lenta.

## La misma idea, otra vez

He usado las mismas fotos y he empezado de cero:

- La portada aparece en **1,5 segundos**.
- La accesibilidad pasa de 73 a **100** en Lighthouse.
- No hace falta registrarse: recibes un enlace privado y sigues tu encargo desde ahí.
- De más de 7.000 líneas de código a unas **1.700**.

La diferencia que más me gusta es la última. Quitar las cuentas de cliente se llevó por delante el registro, los códigos por correo y unos cuantos agujeros. **Lo que no existe no se puede romper.**

## Cómo lo he hecho

En su mayoría, apoyándome en Claude. Le di el contexto de la versión de julio de 2025, le delegué las pruebas y las iteraciones de rendimiento, y puse el énfasis en revisar el código.

También se pierden cosas. La 1.0 mandaba correos y la 2.0 no: si pierdes el enlace de tu encargo, no se recupera. Rehacer algo no es gratis, aunque quede más bonito.

## Y aun así

Le tengo mucho cariño a la primera. Sin ella no habría nada que repetir, y la idea de fondo sigue siendo la misma. Si tu código de hace un año te da vergüenza, buena señal.

Gracias a mi tío, que es el verdadero artista de la familia xD

[Ver la 2.0](https://taller.nicogarcia.dev) · [Ver la 1.0](https://taller-v1.nicogarcia.dev)
