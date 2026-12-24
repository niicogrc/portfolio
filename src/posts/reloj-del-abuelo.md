---
title: El reloj del abuelo
date: 2026-12
excerpt: Le regalamos un reloj para saber cómo está. El problema es que solo él podía ver los datos.
image: /proyectos/abuelo-panel.webp
alt: Panel con datos de ejemplo: horas de sueño, pasos y pulso de las últimas 24 horas
tags: Python, SQLite, Familia
---
A mi abuelo le regalamos un reloj que mide pasos, pulso y sueño. Los datos se quedaban en su móvil, que es justo donde no estamos los demás.

Queríamos algo muy simple: abrir una página por la mañana y saber si ha dormido bien y si ha salido a andar.

## Que él no tenga que hacer nada

Esa era la condición. Fuera cambiarle la app, fuera instalarle otra y fuera ponerle un aparato en casa. El reloj ya subía sus datos a la nube de Xiaomi, así que el panel los recoge de ahí cada 15 minutos, gracias a una librería no oficial, [mifit](https://github.com/Jenwein/mifit).

## Una frase antes que una gráfica

Lo primero que se ve no es un gráfico, sino una frase: «Hoy ha dormido 7 h 18 min y lleva 2.140 pasos». Si solo miras una cosa, es esa.

Y se compara **con él mismo**. Los 10.000 pasos no le dicen nada a nadie de su edad; su martes normal, sí.

## Lo que decidí no hacer

- **No opina sobre su salud.** Es un reloj de pulsera, no un médico. Ante la duda, se le llama.
- **No avisa por todo.** Solo si pasa un día sin datos o si lleva tres andando mucho menos de lo habitual.
- **No enseña sus datos aquí.** La captura es de un abuelo inventado. Los del mío son suyos.

Por dentro es Python, SQLite y una sola página. Es de lo más sencillo que he hecho y de lo que más ilusión me hace.

[Ver el código y montarlo para tu familia](https://github.com/niicogrc/abuelo-panel)
