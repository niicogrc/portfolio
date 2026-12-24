---
title: Los puntos que bajaban solos
date: 2026-06
excerpt: Una porra del Mundial entre amigos, un ranking que podía bajar de un día para otro y lo que aprendí sobre hacer las cosas dos veces.
tags: PostgreSQL, Supabase, Producto
---
Para el Mundial monté una porra web para mis amigos: 72 partidos de grupos, un cuadro de eliminatorias, la Bota de Oro y un ranking que se actualiza solo. Parecía un proyecto pequeño. No lo fue.

## El bug

En una porra puedes ganar puntos o quedarte igual, pero nunca perderlos. La mía podía quitártelos.

Había dos culpables:

- Cada tres horas, una tarea ponía **todos los marcadores a cero** y volvía a sumar usuario por usuario. Si se cortaba a medias, te quedabas con menos puntos que ayer.
- Al guardar un resultado, la base de datos sumaba los puntos sin mirar si ya los había sumado. Corregir un marcador los daba dos veces.

## El arreglo

Dos ideas de las que salen en todos los libros y que no se entienden hasta que te hacen falta:

- **Todo o nada.** El recálculo entero va en una sola transacción. Si falla, los puntos se quedan como estaban.
- **Repetir no cambia nada.** Ya no se suma el total, solo la diferencia con lo que esa predicción ya había dado.

Al desplegarlo, la base de datos lo rechazó: tenía activada una protección que no deja actualizar una tabla entera sin un `WHERE`. El arreglo del arreglo fue una línea.

## La parte de producto

El cuadro de eliminatorias en forma de árbol quedaba precioso y era un horror para rellenarlo desde el móvil. Lo cambié por una lista por rondas en la que tocas quién pasa. El árbol sigue ahí, pero solo para mirarlo.

Me quedo con eso: **lo que se ve bien en una captura no siempre es lo que se usa bien con el pulgar.**

Y mi parte favorita es la más tonta: cuando acaba un partido, un bot de Discord cuenta quién sube y quién lidera, con la crónica escrita por una IA. Si la IA falla, sale un mensaje normal y nadie se entera.

[Ver el código](https://github.com/niicogrc/worldcup-2026)
