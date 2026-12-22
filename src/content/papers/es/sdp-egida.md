---
short: Preprint de SecureSDP
seoTitle: "SDP con refuerzo automático: el preprint de 2023"
description: "El preprint de 2023 que añadió a un Software-Defined Perimeter un servicio que refuerza cada máquina. Su versión definitiva es SecureSDP."
summary: La primera versión de una idea que después creció. Añade a una red de confianza cero un servicio que protege también cada máquina, no solo las comunicaciones entre ellas.
results:
  after: Los primeros resultados mejoraron la seguridad de un SDP con su configuración de fábrica, tanto en cada máquina como en las comunicaciones. Las cifras definitivas están en [SecureSDP](/investigacion/secure-sdp/), publicado en 2024 tras la revisión por pares.
limits:
  - Es un preprint, así que no pasó la revisión por pares. Si vas a citar este trabajo, cita mejor [SecureSDP](/investigacion/secure-sdp/), salvo que te refieras a algo que solo esté aquí.
  - Se centra en proteger las máquinas. Cómo unir varias redes es el otro gran tema de la versión definitiva.
---

## El problema

Un *Software-Defined Perimeter* (SDP) protege las comunicaciones de una red: nadie ve un servicio hasta que tiene permiso. Pero no dice nada de cómo proteger por dentro cada una de las máquinas que lo forman, y configurarlas bien es difícil de hacer y de comprobar.

## La idea

El trabajo añade a la arquitectura un servicio que reparte los ajustes de seguridad. Cada componente recibe los que le corresponden, elegidos para que no impidan su funcionamiento. Los aplica con la técnica de [Egida](/investigacion/egida/).
