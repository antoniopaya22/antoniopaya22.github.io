---
short: Egida
seoTitle: "Egida: hardening servers without breaking what works"
description: "The Egida paper in plain words: how to apply security controls to many servers according to what each one does, and catch errors earlier."
summary: Hardening a server can take its service down. Egida decides which settings to apply according to what each machine does, and catches errors earlier.
results:
  after: The first results were good enough to use the technique in educational environments. Taking it to production needed further work. The system was later used in [SecureSDP](/en/research/secure-sdp/), where the Lynis score of the controller went from 52% to 86%.
limits:
  - The paper itself presents its results as initial.
  - Somebody with experience has to write the rules first. Egida applies and shares them, but it does not invent them.
---

## The problem

There are very complete guides to harden a server, such as the *CIS Benchmarks*, with hundreds of settings. Applying them by hand on many machines is slow, and doing it blindly is dangerous: a setting that is right for one server can leave another without the service it offers.

Besides, many errors stay hidden until the machine has already been changed.

## The idea

Egida asks before it touches anything. It looks at which services the machine runs and how it is configured, and uses that to decide which settings to apply and which to leave out.

The rules are written in a small language of its own, Aspida, with conditions such as "if the firewall is stopped, apply this". What an expert knows is then written down and can be shared, and some errors are caught before they reach the server.
