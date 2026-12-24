---
title: Brújula: una noche para entender un trámite
date: 2026-10
excerpt: En una build night hicimos un asistente de trámites. La decisión más importante fue prohibirle a la IA escribir los pasos.
image: /proyectos/brujula.webp
alt: Buscador de Brújula, con un campo para describir tu situación
tags: IA, Hackathon, Equipo
---
El 22 de octubre fuimos un grupo de Shakers a la build night de Barraca × SOTI, en València. Una noche para construir herramientas públicas. Nuestro reto: *¿qué trámite necesito?* y, después de ese, *¿y ahora qué?*

Nadie se levanta pensando «voy a solicitar la prestación contributiva». Piensas **«me han echado del trabajo»**. Brújula parte de esa frase.

## La regla

Con un trámite, inventarse un plazo no es un fallo gracioso: alguien puede quedarse sin una ayuda. Así que pusimos una norma por encima de todo:

> La IA solo decide qué trámite es. Nunca escribe pasos, plazos, requisitos ni enlaces.

Todo eso sale tal cual de un catálogo con su fuente oficial. Si dudamos entre varios, preguntamos «¿te refieres a…?». Y si no está, lo decimos y te mandamos al buscador del Gobierno. **Decir «no lo sé» también es una funcionalidad.**

## Lo que me tocó

Entre otras cosas, la voz: poder dictar la consulta y escuchar la respuesta en castellano y valenciano. También el aviso del principio, que explica qué empresas reciben lo que escribes. No es la parte vistosa, pero en algo así es de las que más importan.

## Lo que me llevo

- Hay webs oficiales que dan error y responden que todo va bien. Comprobar un enlace es leer la página, no mirar el código 200.
- Con cinco personas y una noche, lo que te salva es repartir en tareas pequeñas y apuntar las decisiones.
- Es una demo, no un servicio oficial. Para serlo le faltaría la parte lenta: privacidad, revisión y mantenimiento.

[Probar Brújula](https://build.barraca.house/punto-atencion-ciudadana/brujula-a) · [Ver el código](https://github.com/barracafh/build-brujula-a)
