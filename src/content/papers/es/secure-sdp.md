---
short: SecureSDP
seoTitle: "SecureSDP: un perímetro que crece y se protege a sí mismo"
description: "El artículo de SecureSDP explicado: cómo unir varios Software-Defined Perimeters sin rediseñarlos y cómo reforzar cada máquina que los forma."
summary: Una red de confianza cero es tan segura como las máquinas que la controlan. SecureSDP une varias redes de este tipo sin rehacerlas y refuerza cada pieza según su función.
results:
  intro: Tres herramientas de auditoría puntuaron el controlador, la máquina que decide quién entra, antes y después de reforzarlo.
  measure: Puntuación (%)
  after: Los equipos que dan paso a los servicios mejoraron en la misma medida. También se compararon tres formas de unir redes, y la de puente respondió más rápido con los cuatro tamaños de respuesta probados, con la de malla muy cerca.
limits:
  - Las auditorías miden si la configuración sigue las buenas prácticas, no si alguien consigue entrar.
  - Después del refuerzo quedan avisos sin resolver, aunque ninguno crítico según el artículo.
  - Sigue confiando en la clave del equipo. El [trabajo de 2025](/investigacion/iam-ids-sdp/) añade la identidad de la persona.
  - El código publicado sigue la arquitectura del artículo, pero no regenera estas cifras.
---

## El problema

Un *Software-Defined Perimeter* (SDP) esconde los servicios de una red hasta que quien llama demuestra que tiene permiso. Todo pasa por un controlador central, y eso crea dos problemas.

El primero es crecer: si dos organizaciones quieren unir sus redes, normalmente tienen que rediseñarlas. El segundo es que las propias máquinas del perímetro rara vez se configuran pensando en lo que hace cada una, y son justo las que interesa atacar.

## La idea

Para crecer, SecureSDP usa el *modelo de puente*: cada red conserva su controlador y todos se conectan a uno principal, que aplica las reglas comunes. Nadie tiene que cambiar lo que ya tenía.

Para proteger las máquinas, usa [Egida](/investigacion/egida/), el sistema de un artículo anterior. El controlador ordena a cada equipo que aplique los ajustes de seguridad adecuados a los servicios que ofrece, sin estropear los que están funcionando.
