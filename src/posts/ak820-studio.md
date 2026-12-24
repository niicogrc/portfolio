---
title: Le hablé a mi teclado en bytes
date: 2026-12
excerpt: Mi teclado tiene una pantallita y luces. No quería usar el programa oficial, así que hice el mío.
image: /proyectos/ak820-studio.webp
alt: AK820 Studio con el teclado virtual iluminado en rosa, los efectos y los ajustes de color
tags: USB, Python, Escritorio
---
Tengo un AJAZZ AK820 Pro: un teclado con luces, una rueda y una pantalla de 128 × 128 píxeles. Quería controlarlo sin el software oficial, y eso significa mandarle los bytes tú.

## Primera sorpresa

Lo conecté por cable, miré qué canales ofrecía y no aparecía el de la pantalla. El cable estaba puesto, pero **el interruptor de atrás seguía en modo inalámbrico**: solo estaba cargando. Lo moví y apareció otro dispositivo, con el canal que buscaba.

Antes de depurar el protocolo, mira el interruptor.

## No empezar de cero

Había gente que ya había investigado este teclado y lo había publicado. Leerlos me ahorró casi todo el camino. Pero no coincidían en algunos detalles, así que tocaba comprobarlo en el mío.

Fui de menos a más riesgo:

1. **Solo leer**, sin enviar nada.
2. **Poner la hora.** Inofensivo, y se ve en la pantalla si funciona.
3. **Mandar una imagen de prueba** con franjas de colores y una flecha. Si algo sale girado o cambiado, el dibujo te dice qué es.
4. **Las luces.** Rosa, al máximo.

Es un orden que sirve para casi todo lo que da miedo tocar.

## De un script a una app

Al final hay un teclado virtual que enseña cada efecto antes de aplicarlo, perfiles y un editor para subir imágenes y GIF. Los cambios se escriben solo cuando pulsas «Aplicar»: van a una memoria con un número limitado de escrituras, y no quería gastársela moviendo una barra de brillo.

Queda pendiente el color tecla a tecla. El protocolo se conoce, pero falta confirmar dónde está cada tecla en la distribución española. Sí, por culpa de la ñ y compañía.

Se apoya en el trabajo de [ak820pro-modder](https://github.com/wsclx/ak820pro-modder), [EPOMAKER-Ajazz-AK820-Pro](https://github.com/gohv/EPOMAKER-Ajazz-AK820-Pro) y [aks075-linux](https://github.com/aar-rafi/aks075-linux). Gracias.
