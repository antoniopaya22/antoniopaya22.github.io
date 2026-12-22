---
short: Egida
seoTitle: "Egida: reforzar servidores sin romper lo que funciona"
description: "El artículo de Egida explicado: cómo aplicar controles de seguridad a muchos servidores según lo que hace cada uno y detectar antes los errores."
summary: Reforzar la seguridad de un servidor puede dejarlo sin servicio. Egida decide qué ajustes aplicar según lo que hace cada máquina y detecta antes los errores.
results:
  after: Los primeros resultados fueron lo bastante buenos para usar la técnica en entornos educativos. Para llevarla a producción quedaba trabajo por hacer. El sistema se utilizó después en [SecureSDP](/investigacion/secure-sdp/), donde la puntuación de Lynis del controlador subió del 52 % al 86 %.
limits:
  - El propio artículo presenta sus resultados como iniciales.
  - Alguien con experiencia tiene que escribir antes las reglas. Egida las aplica y las comparte, pero no las inventa.
---

## El problema

Existen guías muy completas para reforzar un servidor, como los *CIS Benchmarks*, con cientos de ajustes. Aplicarlos a mano en muchas máquinas es lento, y hacerlo a ciegas es peligroso: un ajuste correcto en un servidor puede dejar a otro sin el servicio que ofrece.

Además, muchos errores no se ven hasta que la máquina ya está cambiada.

## La idea

Egida pregunta antes de tocar. Mira qué servicios tiene la máquina y cómo está configurada, y con eso decide qué ajustes aplicar y cuáles no.

Las reglas se escriben en un pequeño lenguaje propio, Aspida, con condiciones del tipo «si el cortafuegos está parado, aplica esto». Así, lo que sabe una persona experta queda escrito, se puede compartir y algunos errores se detectan antes de llegar al servidor.
