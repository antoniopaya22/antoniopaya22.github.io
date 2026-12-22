---
short: Identidad e IDS en un SDP
seoTitle: "SDP con identidad y detección de intrusiones: el artículo"
description: "Qué pasa si roban la clave de un equipo en un Software-Defined Perimeter, y cuánto cuesta evitarlo con Keycloak y un IDS. El artículo, explicado."
summary: En una red de confianza cero clásica, quien roba la clave de un equipo entra como si fuera su dueño. Este trabajo añade la identidad de la persona y vigila lo que hace después de entrar.
results:
  intro: Pedir la identidad y vigilar la sesión cuesta tiempo al conectar. Se midió en cuatro redes de distinto tamaño, diez veces cada una.
  measure: Tiempo de conexión (ms)
  after: Son entre 65 y 104 milisegundos más, una sola vez por conexión. Una vez dentro, la red atiende casi las mismas peticiones que antes, salvo en la prueba más grande, donde baja un 13 %. A cambio, el robo de la clave falló en todas las pruebas, porque sin el segundo factor no se puede entrar.
limits:
  - Todo se ejecutó en un único ordenador, con tráfico simulado. En la prueba más grande, parte del retraso puede venir de ahí.
  - Si quien ataca consigue también el segundo factor, solo queda la vigilancia de la sesión, que no detecta todos los ataques.
  - El código publicado sirve para probar la arquitectura, pero no regenera estas cifras, que son las del artículo.
---

## El problema

Un *Software-Defined Perimeter* (SDP) esconde los servicios de una red: nada responde hasta que el equipo que llama demuestra que tiene permiso. Es una de las formas de aplicar la confianza cero, o *Zero Trust*.

Pero el permiso va unido a una clave guardada en el equipo. Quien la roba obtiene todo lo que ese equipo podía usar, y nadie mira qué hace una vez dentro.

## La idea

El artículo añade dos comprobaciones. La primera es la identidad: antes de conectar, la persona inicia sesión en Keycloak con contraseña y un segundo factor, y su rol decide a qué servicios llega. Cada servicio lo comprueba por su cuenta, sin fiarse solo del controlador central.

La segunda es la vigilancia. Un detector de intrusiones, [Apollon](/investigacion/apollon/), compara lo que hace cada persona con su comportamiento habitual. Si algo no encaja, la sesión se puede aislar o cerrar.
