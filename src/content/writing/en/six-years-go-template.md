---
title: "Six years maintaining a Go template: the hard part was deciding what to delete"
summary: "In 2020 my REST API template grew by adding things. In 2026 I rewrote it so that a team can remove what it does not need and still have a project that builds and passes its tests. Here is the layout decision that made that possible."
description: "How go-rest-template went from a Gin template organised by layer to feature packages and an init tool that deletes code safely, with the code."
kind: article
date: "2026-12-18"
tags: [go, templates, architecture, open-source]
links:
  - label: "go-rest-template 1.0.0 (September 2020)"
    href: "https://github.com/antoniopaya22/go-rest-template/tree/1.0.0"
  - label: "go-rest-template v3.0.1"
    href: "https://github.com/antoniopaya22/go-rest-template/tree/v3.0.1"
  - label: "The init tool: tools/init/main.go"
    href: "https://github.com/antoniopaya22/go-rest-template/blob/main/tools/init/main.go"
  - label: "Two projects generated from the same version"
    href: "https://antoniopaya22.github.io/go-rest-template/getting-started/two-projects/"
  - label: "Changelog"
    href: "https://github.com/antoniopaya22/go-rest-template/blob/main/CHANGELOG.md"
syndication:
  - label: "DEV"
    href: "https://dev.to/antoniopaya22/six-years-maintaining-a-go-template-the-hard-part-was-deciding-what-to-delete-443a"
  - label: "Medium"
    href: "https://medium.com/@antonioalfa22/six-years-maintaining-a-go-template-the-hard-part-was-deciding-what-to-delete-2c4cb2d29638"
---

I started [go-rest-template](https://github.com/antoniopaya22/go-rest-template) in July 2020 and tagged 1.0.0 that September, together with [an article in Spanish on Medium](https://medium.com/@antonioalfa22/creando-una-api-rest-lista-para-producci%C3%B3n-con-go-d4ae6af08a1f) on building a production-ready REST API in Go. It was the template I wished I had: Gin, GORM, Viper, Swagger and JWT, wired together and working.

Six years later, the template still exists, but almost nothing from 1.0.0 does. The most useful thing I learned in between is not about any of those libraries. It is that a template is judged by what you can **remove** from it.

## A template is copied once and then deleted from

Nobody uses a template as it is. A team copies it, deletes what it does not need, renames the rest and starts working. Each of those deletions is a small risk: a route left pointing at a deleted handler, a dependency nobody imports any more, a Compose file for a database you no longer have.

In 1.0.0 the example resource, `tasks`, lived in four places, because the code was organised by layer:

```text
internal/api/controllers/tasks-controller.go
internal/pkg/models/tasks/task.go
internal/pkg/persistence/tasks-dao.go
internal/pkg/services/tasks-service.go
```

and its routes were registered by hand in the router, between the user routes and the end of the function:

```go
// ================== Tasks Routes
app.GET("/api/tasks/:id", controllers.GetTaskById)
app.GET("/api/tasks", controllers.GetTasks)
app.POST("/api/tasks", controllers.CreateTask)
app.PUT("/api/tasks/:id", controllers.UpdateTask)
app.DELETE("/api/tasks/:id", controllers.DeleteTask)
```

Removing the example meant finding those four files and those five lines yourself. The same was true of the committed SQLite databases and the log file in the repository. It worked, but every project that started from it began with a cleanup that I had never tested.

## The decision: one package per feature, and mark what is optional

Version 3, released in November 2026, is a rewrite around one rule: **a feature owns everything about itself**. The example resource is now one directory:

```text
internal/tasks/
├── api_test.go
├── handler.go
├── repository.go
├── service.go
└── task.go
```

The application wires it in with four lines, and each one says that it is optional:

```go
"github.com/antoniopaya22/go-rest-template/v3/internal/tasks" // init:example

tasks *tasks.Handler // init:example

a.tasks = tasks.NewHandler(tasks.NewService(tasks.NewRepository(a.db))) // init:example

a.tasks.Routes(r, a.authn) // init:example
```

An init tool reads those markers. Removing an option deletes the marked lines and blocks; keeping it deletes only the markers. The markers are plain comments, so the same mechanism works in YAML, Makefiles and Markdown, which is where most of the forgotten leftovers used to be.

## Deleting is where the coupling shows

Writing the init tool forced me to state dependencies I had never written down. Three of them surprised me:

- **`-db sqlite` removes Compose and Helm.** Both deploy PostgreSQL. Keeping them for a SQLite project would ship two deployment files that do not match the code.
- **The resource generator needs the example.** `make resource` works by cloning `internal/tasks`. Drop the example and the generator has nothing to copy, so it goes too.
- **The observability profile needs three things at once:** PostgreSQL, metrics and tracing. Turn off any of them and the Prometheus, Grafana and Tempo profile disappears.

None of these is clever. All of them were invisible while the template only grew.

## Checking the result, not the promise

A template that deletes code needs a test for what is left. CI generates nine projects from the template, each with a different set of options, and for each one checks that no marker or reference to the template remains, that the code is formatted, and that it builds, passes `go vet` and passes its tests.

For the documentation I generated two of those projects from `v3.0.1` by hand and counted the result the same way on both: the template has 154 files and 15 direct dependencies; a SQLite project without the example, metrics or tracing has 67 files and 9 direct dependencies; a PostgreSQL project that keeps everything has 97 and 14. [The comparison](https://antoniopaya22.github.io/go-rest-template/getting-started/two-projects/) shows the commands and the output.

It also caught something I would have missed. A PostgreSQL-only project has no SQLite to fall back on, so without a test database its end-to-end tests are **skipped**, not failed: 10 in a freshly generated project, 11 once I had added a resource. A green `make check` there means less than it seems unless `TEST_POSTGRES_DSN` is set.

## What I would tell myself in 2020

Lay the code out so that each optional part can be deleted as a unit, then write the tool that deletes it and test what remains. Adding a feature to a template takes an afternoon. Making it removable takes longer, and that is the part the people who copy it actually use.

If you maintain a template, which option do your users remove first? I would like to know; you can [open a discussion on the repository](https://github.com/antoniopaya22/go-rest-template/discussions).
