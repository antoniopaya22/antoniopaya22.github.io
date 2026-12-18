---
title: "govulncheck falló por un módulo indirecto que ninguna actualización abierta tocaba"
summary: "La CI se puso en rojo en todas las pull requests por golang.org/x/net, un módulo que la plantilla no importa directamente. El arreglo fue un go get; encontrarlo exigió leer qué actualizaciones había ya abiertas."
description: "Por qué govulncheck marcó golang.org/x/net en go-rest-template con una actualización de Dependabot abierta, y el arreglo de una línea."
kind: note
date: "2026-12-18"
tags: [go, seguridad, ci]
links:
  - label: "Arreglo: golang.org/x/net a v0.64.0 (#29)"
    href: "https://github.com/antoniopaya22/go-rest-template/pull/29"
  - label: "GO-2026-7051"
    href: "https://pkg.go.dev/vuln/GO-2026-7051"
---

**Pregunta.** ¿Por qué fallaba el trabajo `vuln` en todas las pull requests, incluida una que solo cambiaba documentación, si ya había abierta una actualización agrupada de Dependabot para los módulos de Go?

**Ejemplo.** El trabajo ejecuta `govulncheck ./...`, que informó de:

```text
Vulnerability #1: GO-2026-7051
    Excessive CPU consumption in IDNA processing in net/http
  Module: golang.org/x/net
    Found in: golang.org/x/net@v0.62.0
    Fixed in: golang.org/x/net@v0.64.0
```

`golang.org/x/net` aparece como `// indirect` en `go.mod`. La pull request abierta de Dependabot no lo incluía, así que fusionarla no habría puesto el trabajo en verde.

**Resultado.** Subir el módulo directamente lo resolvió:

```sh
go get golang.org/x/net@v0.64.0   # también sube golang.org/x/crypto, que lo necesita
go mod tidy
```

Dos lecciones. `govulncheck` informa de lo que tu código puede alcanzar, así que falla en todas las ramas que parten de main, no solo en la que introdujo el módulo: fusiona primero el arreglo. Y una actualización de dependencias abierta no prueba que cubra el módulo afectado: lee su lista antes de esperarla.
