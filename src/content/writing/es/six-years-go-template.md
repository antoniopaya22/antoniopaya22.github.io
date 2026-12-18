---
title: "Seis años manteniendo una plantilla de Go: lo difícil fue decidir qué se podía borrar"
summary: "En 2020 mi plantilla de API REST crecía añadiendo cosas. En 2026 la reescribí para que un equipo pueda quitar lo que no necesita y seguir teniendo un proyecto que compila y pasa sus pruebas. Esta es la decisión de estructura que lo hizo posible."
description: "Cómo go-rest-template pasó de una plantilla con Gin organizada por capas a paquetes por funcionalidad y una herramienta que borra código con seguridad."
kind: article
date: "2026-12-18"
tags: [go, plantillas, arquitectura, open-source]
links:
  - label: "go-rest-template 1.0.0 (septiembre de 2020)"
    href: "https://github.com/antoniopaya22/go-rest-template/tree/1.0.0"
  - label: "go-rest-template v3.0.1"
    href: "https://github.com/antoniopaya22/go-rest-template/tree/v3.0.1"
  - label: "La herramienta de inicialización: tools/init/main.go"
    href: "https://github.com/antoniopaya22/go-rest-template/blob/main/tools/init/main.go"
  - label: "Dos proyectos generados desde la misma versión"
    href: "https://antoniopaya22.github.io/go-rest-template/getting-started/two-projects/"
  - label: "Changelog"
    href: "https://github.com/antoniopaya22/go-rest-template/blob/main/CHANGELOG.md"
---

Empecé [go-rest-template](https://github.com/antoniopaya22/go-rest-template) en julio de 2020 y publiqué la 1.0.0 en septiembre, junto con [un artículo en Medium](https://medium.com/@antonioalfa22/creando-una-api-rest-lista-para-producci%C3%B3n-con-go-d4ae6af08a1f) sobre cómo crear una API REST lista para producción con Go. Era la plantilla que me habría gustado tener: Gin, GORM, Viper, Swagger y JWT, conectados y funcionando.

Seis años después la plantilla sigue existiendo, pero de la 1.0.0 no queda casi nada. Lo más útil que he aprendido entretanto no tiene que ver con ninguna de esas bibliotecas. Una plantilla se juzga por lo que puedes **quitarle**.

## Una plantilla se copia una vez y después se borra

Nadie usa una plantilla tal cual. Un equipo la copia, borra lo que no necesita, renombra el resto y se pone a trabajar. Cada uno de esos borrados es un pequeño riesgo: una ruta que apunta a un handler eliminado, una dependencia que ya nadie importa, un Compose para una base de datos que ya no usas.

En la 1.0.0 el recurso de ejemplo, `tasks`, vivía en cuatro sitios, porque el código estaba organizado por capas:

```text
internal/api/controllers/tasks-controller.go
internal/pkg/models/tasks/task.go
internal/pkg/persistence/tasks-dao.go
internal/pkg/services/tasks-service.go
```

y sus rutas se registraban a mano en el router, entre las de usuarios y el final de la función:

```go
// ================== Tasks Routes
app.GET("/api/tasks/:id", controllers.GetTaskById)
app.GET("/api/tasks", controllers.GetTasks)
app.POST("/api/tasks", controllers.CreateTask)
app.PUT("/api/tasks/:id", controllers.UpdateTask)
app.DELETE("/api/tasks/:id", controllers.DeleteTask)
```

Quitar el ejemplo exigía encontrar tú mismo esos cuatro ficheros y esas cinco líneas. Lo mismo pasaba con las bases de datos SQLite y el fichero de log que estaban en el repositorio. Funcionaba, pero cada proyecto que partía de ella empezaba con una limpieza que yo nunca había probado.

## La decisión: un paquete por funcionalidad y marcar lo opcional

La versión 3, de noviembre de 2026, es una reescritura en torno a una regla: **cada funcionalidad es dueña de todo lo suyo**. El recurso de ejemplo ahora es un directorio:

```text
internal/tasks/
├── api_test.go
├── handler.go
├── repository.go
├── service.go
└── task.go
```

La aplicación lo conecta con cuatro líneas, y cada una dice que es opcional:

```go
"github.com/antoniopaya22/go-rest-template/v3/internal/tasks" // init:example

tasks *tasks.Handler // init:example

a.tasks = tasks.NewHandler(tasks.NewService(tasks.NewRepository(a.db))) // init:example

a.tasks.Routes(r, a.authn) // init:example
```

Una herramienta de inicialización lee esas marcas. Si quitas una opción, borra las líneas y los bloques marcados; si la conservas, borra solo las marcas. Son comentarios normales, así que el mismo mecanismo funciona en YAML, Makefiles y Markdown, que es donde solían quedarse los restos olvidados.

## Al borrar aparece el acoplamiento

Escribir la herramienta me obligó a enunciar dependencias que nunca había puesto por escrito. Tres me sorprendieron:

- **`-db sqlite` elimina Compose y Helm.** Los dos despliegan PostgreSQL. Conservarlos en un proyecto con SQLite dejaría dos ficheros de despliegue que no corresponden al código.
- **El generador de recursos necesita el ejemplo.** `make resource` funciona clonando `internal/tasks`. Si quitas el ejemplo, el generador no tiene qué copiar, así que también se va.
- **El perfil de observabilidad necesita tres cosas a la vez:** PostgreSQL, métricas y trazas. Si desactivas cualquiera, desaparece el perfil de Prometheus, Grafana y Tempo.

Ninguna es ingeniosa. Todas eran invisibles mientras la plantilla solo crecía.

## Comprobar el resultado, no la promesa

Una plantilla que borra código necesita una prueba de lo que queda. La CI genera nueve proyectos, cada uno con una combinación distinta de opciones, y en cada uno comprueba que no queda ninguna marca ni referencia a la plantilla, que el código está formateado, y que compila, pasa `go vet` y pasa sus pruebas.

Para la documentación generé dos de esos proyectos a mano desde `v3.0.1` y medí ambos de la misma forma: la plantilla tiene 154 ficheros y 15 dependencias directas; un proyecto con SQLite, sin ejemplo, métricas ni trazas, tiene 67 ficheros y 9 dependencias directas; uno con PostgreSQL que lo conserva todo, 97 y 14. [La comparación](https://antoniopaya22.github.io/go-rest-template/getting-started/two-projects/) muestra los comandos y la salida.

También detectó algo que se me habría escapado. Un proyecto solo con PostgreSQL no tiene SQLite como alternativa, así que sin base de datos de pruebas sus pruebas de extremo a extremo se **omiten**, no fallan: 10 en un proyecto recién generado, 11 después de añadirle un recurso. Ahí un `make check` en verde significa menos de lo que parece si no defines `TEST_POSTGRES_DSN`.

## Lo que me diría en 2020

Organiza el código para que cada parte opcional se pueda borrar entera, escribe la herramienta que la borra y prueba lo que queda. Añadir una funcionalidad a una plantilla lleva una tarde. Hacer que se pueda quitar lleva más, y es la parte que de verdad usan quienes la copian.

Si mantienes una plantilla, ¿qué opción quitan primero tus usuarios? Me interesa saberlo; puedes [abrir una discusión en el repositorio](https://github.com/antoniopaya22/go-rest-template/discussions).
