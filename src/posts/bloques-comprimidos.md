---
title: 6.561 piedras en un solo hueco
date: 2026-09
excerpt: Un plugin de Minecraft que parece una multiplicación y acaba siendo un problema de identidad.
tags: Java, Paper, Minecraft
---
La idea cabe en una frase: nueve piedras hacen una piedra comprimida, nueve de esas hacen una doble, y así hasta cuatro niveles. Una cuádruple son 9 × 9 × 9 × 9, es decir, **6.561 piedras** en un hueco del inventario.

Lo de multiplicar por nueve es lo fácil.

## ¿Quién es esta piedra?

En la mano, un bloque comprimido lleva su nombre y sus datos. Pero al ponerlo en el suelo, para el juego es una piedra como cualquier otra. La picas y te llevas **una** piedra normal. Acabas de perder 6.560.

La solución es que el plugin se apunte, en cada trozo del mapa, dónde hay bloques comprimidos y de qué nivel. Al romper uno, consulta la lista y te devuelve el que era.

Es un problema muy de software normal: algo cambia de forma, pasa por un sitio que no guarda todos los datos, y al volver ya no sabes qué era. Aquí es una piedra; en el trabajo suele ser un usuario.

## Reglas que me puse

- **Se fabrica como todo lo demás.** Nada de comandos: la mesa de trabajo de siempre, y para deshacerlo pones el bloque solo.
- **No hay que instalar nada.** Usa las texturas del juego, así que cualquiera puede entrar al servidor.
- **Se configura en un archivo.** Qué materiales se comprimen y cuántos niveles hay.

Hacer cosas para jugar tiene algo muy sano: nadie te pide un caso de negocio.

[Ver el código](https://github.com/niicogrc/CompressedBlocksPlugin)
