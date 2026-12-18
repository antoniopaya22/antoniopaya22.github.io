---
title: "Un make check en verde que se saltó 10 pruebas"
summary: "Un proyecto solo con PostgreSQL generado desde go-rest-template pasa sus comprobaciones sin base de datos. Sus pruebas de extremo a extremo se omiten, no fallan. Cómo verlo."
description: "Por qué un proyecto de go-rest-template solo con PostgreSQL pasa make check sin base de datos, y cómo contar las pruebas omitidas en Go."
kind: note
date: "2026-12-18"
tags: [go, pruebas, postgresql]
links:
  - label: "Dos proyectos comparados, con los resultados"
    href: "https://antoniopaya22.github.io/go-rest-template/getting-started/two-projects/"
  - label: "Guía de pruebas: proyectos solo con PostgreSQL"
    href: "https://antoniopaya22.github.io/go-rest-template/guides/testing/"
---

**Pregunta.** Un proyecto recién generado con `-db postgres` pasó `make check` en una máquina sin PostgreSQL. ¿Contra qué se ejecutaron realmente las pruebas?

**Ejemplo.** `go test` sin `-v` solo imprime `ok` por paquete, así que las omisiones no se ven. Contándolas:

```sh
go test -v -count=1 ./... | grep -c -- '--- SKIP'                    # 10
TEST_POSTGRES_DSN='postgres://…/app_test?sslmode=disable' \
  go test -v -count=1 ./... | grep -c -- '--- SKIP'                  # 0
```

**Resultado.** Sin `TEST_POSTGRES_DSN`, las pruebas de extremo a extremo se omiten solas: un proyecto que solo tiene PostgreSQL no puede recurrir a SQLite. Es una decisión deliberada, para que la batería funcione en un portátil, pero significa que un resultado en verde prueba menos de lo que parece. En la CI la variable está definida; en local, arranca antes un contenedor. Cuando una batería puede omitir pruebas, cuenta las omisiones antes de fiarte del color.
