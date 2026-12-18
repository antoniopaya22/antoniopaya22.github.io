---
title: "govulncheck failed on an indirect module that no open update touched"
summary: "CI went red on every pull request because of golang.org/x/net, a module the template never imports directly. The fix was one go get; finding it took reading which updates were already open."
description: "Why govulncheck flagged golang.org/x/net in go-rest-template while Dependabot had an update open, and the one-line fix."
kind: note
date: "2026-12-18"
tags: [go, security, ci]
links:
  - label: "Fix: bump golang.org/x/net to v0.64.0 (#29)"
    href: "https://github.com/antoniopaya22/go-rest-template/pull/29"
  - label: "GO-2026-7051"
    href: "https://pkg.go.dev/vuln/GO-2026-7051"
---

**Question.** Why did the `vuln` job fail on every pull request, including a documentation change, while a grouped Dependabot update for Go modules was already open?

**Example.** The job runs `govulncheck ./...`. It reported:

```text
Vulnerability #1: GO-2026-7051
    Excessive CPU consumption in IDNA processing in net/http
  Module: golang.org/x/net
    Found in: golang.org/x/net@v0.62.0
    Fixed in: golang.org/x/net@v0.64.0
```

`golang.org/x/net` is marked `// indirect` in `go.mod`. The open Dependabot pull request did not list it, so merging it would not have turned the job green.

**Result.** Raising the module directly fixed it:

```sh
go get golang.org/x/net@v0.64.0   # also raises golang.org/x/crypto, which it requires
go mod tidy
```

Two lessons. `govulncheck` reports what your code can reach, so it fails on main for every branch, not only for the one that introduced the module; merge the fix first. And an open dependency update is not proof that a reported module is covered: read its list before waiting for it.
