---
title: Un bot para no abrir el PDF de la dieta
date: 2026-08
excerpt: No todo lo que lleva IA necesita una arquitectura de IA. Mi plan de comidas cabe entero en cada pregunta.
tags: Claude API, Python, Telegram
---
Mi plan de nutrición tiene dos semanas que se alternan, menús distintos según si entreno o no y una tabla de intercambios. Todo muy bien pensado, y todo en un documento que hay que abrir cada vez que tienes hambre.

Así que hice un bot de Telegram. Cada mañana a las 8 me dice qué toca comer, y si le pregunto «¿puedo cambiar el salmón por dorada?», me contesta con el plan delante.

## Qué hace la IA y qué no

Saber qué día es, si toca entreno y qué menú corresponde **lo calcula código normal**. Es una cuenta con fechas: siempre da lo mismo y se puede comprobar.

La IA solo entra cuando hay que entender una pregunta escrita de cualquier manera. Cuanto más hago con modelos, más claro tengo que la primera decisión es qué parte **no** les das.

## Sin buscador, sin vectores, sin nada

El plan entero ocupa unos 1.170 tokens. Podría haber montado una base de datos vectorial para buscar el trozo adecuado. En vez de eso, lo mando completo en cada pregunta, a un modelo pequeño.

Calculé que saldría por entre 30 céntimos y 2 dólares al mes, según lo pesado que me ponga. Antes de montar algo complicado, compensa mirar si el problema cabe en el mensaje.

## Lo mejor

No tiene pantalla, ni registro, ni ajustes. Vive en una app que ya abro cien veces al día. A veces el mejor diseño de interfaz es no hacer ninguna.

[Ver el código](https://github.com/niicogrc/telegram-nutricion-bot)
