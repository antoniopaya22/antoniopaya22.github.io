---
title: "A green make check that skipped 10 tests"
summary: "A PostgreSQL-only project generated from go-rest-template passes its checks without a database. Its end-to-end tests are skipped, not failed. How to see it."
description: "Why a PostgreSQL-only go-rest-template project passes make check without a database, and how to count skipped Go tests."
kind: note
date: "2026-12-18"
tags: [go, testing, postgresql]
links:
  - label: "Two projects compared, with the check results"
    href: "https://antoniopaya22.github.io/go-rest-template/getting-started/two-projects/"
  - label: "Testing guide: PostgreSQL-only projects"
    href: "https://antoniopaya22.github.io/go-rest-template/guides/testing/"
  - label: "Fix: the CI job now fails on skipped tests (#33)"
    href: "https://github.com/antoniopaya22/go-rest-template/pull/33"
---

**Question.** A project freshly generated with `-db postgres` passed `make check` on a machine with no PostgreSQL running. What did the tests actually run against?

**Example.** `go test` without `-v` prints only `ok` per package, so skips do not show. Counting them:

```sh
go test -v -count=1 ./... | grep -c -- '--- SKIP'                    # 10
TEST_POSTGRES_DSN='postgres://…/app_test?sslmode=disable' \
  go test -v -count=1 ./... | grep -c -- '--- SKIP'                  # 0
```

**Result.** Without `TEST_POSTGRES_DSN`, the end-to-end tests skip themselves: a project with only PostgreSQL has no SQLite to fall back on. That is a deliberate choice, so that the suite runs on a laptop, but it means a green run proves less than it seems. Locally, start a container and set the variable first.

The template had the same gap in its own CI. The job that tests the template sets the variable, but the job that generates nine projects did not, so the PostgreSQL-only one skipped these tests and still passed. A reader's question made me check. That job now starts PostgreSQL and fails on any skipped test. When a suite can skip, count the skips before trusting the colour.
