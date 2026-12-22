---
short: Apollon
seoTitle: "Apollon: proteger un IDS del aprendizaje automático adversario"
description: "El artículo de Apollon explicado: por qué se puede engañar a un detector de intrusiones con IA, cómo lo evita y qué resultados obtuvo."
summary: Un detector de intrusiones con inteligencia artificial se puede engañar a base de probar. Apollon lo dificulta cambiando de modelo en cada respuesta.
results:
  intro: Se atacó a cada clasificador por separado, y también a Apollon, con tres técnicas. ZOO y HopSkipJump solo necesitan hacer consultas; W-GAN usa una red generativa para fabricar el tráfico. Los gráficos muestran cuántos ataques ya retocados siguió detectando cada uno.
  measure: Ataques detectados (%)
  after: Esa resistencia tiene un precio en el tráfico normal. Con el conjunto de datos CIC-IDS2017 y sin nadie intentando engañarlo, Apollon acierta el 97,4 % de las veces; el mejor clasificador por separado, un Random Forest, el 99,96 %. Al repartir las respuestas, a veces contesta un modelo peor.
limits:
  - Con HopSkipJump y W-GAN se cuela todavía cerca de la mitad de los ataques. Son muchos menos que con un solo clasificador, pero no es una garantía.
  - Las pruebas usan datos públicos de laboratorio, no tráfico de una red en producción.
  - No demuestra cuánto resiste, solo lo mide frente a ataques concretos. Esa pregunta la aborda el trabajo siguiente, [Proteus](/proyectos/proteus/).
---

## El problema

Muchos detectores de intrusiones usan aprendizaje automático para decidir si una conexión es un ataque. Quien ataca puede aprovecharlo: envía miles de variantes, mira cuáles pasan y retoca el ataque lo justo para que parezca tráfico normal.

No necesita saber cómo es el modelo por dentro. Le basta con que responda siempre el mismo.

## La idea

Apollon tiene cinco clasificadores distintos y, para cada conexión, sortea cuál contesta. El sorteo no es a ciegas: los que más aciertan con ese tipo de tráfico salen más a menudo. Es un problema clásico, el *bandido multibrazo*, resuelto con *muestreo de Thompson*.

Así, lo que el atacante aprende de una respuesta puede no servirle para la siguiente, porque quizá venga de otro modelo que se equivoca en cosas distintas.
