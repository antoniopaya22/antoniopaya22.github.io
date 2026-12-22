---
short: SecureSDP
seoTitle: "SecureSDP: a perimeter that grows and protects itself"
description: "The SecureSDP paper in plain words: how to join several Software-Defined Perimeters without redesigning them, and how to harden each machine in them."
summary: A zero trust network is only as safe as the machines that control it. SecureSDP joins several of these networks without rebuilding them, and hardens each part according to its job.
results:
  intro: Three auditing tools scored the controller, the machine that decides who gets in, before and after hardening it.
  measure: Score (%)
  after: The machines that give access to the services improved by the same amount. Three ways to join networks were also compared, and the bridge answered fastest with all four response sizes tested, with the mesh close behind.
limits:
  - The audits measure whether the configuration follows good practice, not whether somebody manages to get in.
  - Some warnings remain after hardening, although none of them critical according to the paper.
  - It still trusts the key of the device. The [2025 paper](/en/research/iam-ids-sdp/) adds the identity of the person.
  - The published code follows the architecture of the paper, but it does not regenerate these figures.
---

## The problem

A *Software-Defined Perimeter* (SDP) hides the services of a network until the caller proves that it has permission. Everything goes through a central controller, and that creates two problems.

The first is growth: when two organisations want to join their networks, they usually have to redesign them. The second is that the machines of the perimeter are rarely configured for what each one does, and they are precisely the ones worth attacking.

## The idea

To grow, SecureSDP uses the *Bridge model*: each network keeps its controller, and all of them connect to a main one that applies the common rules. Nobody has to change what they already had.

To protect the machines, it uses [Egida](/en/research/egida/), the system from an earlier paper. The controller tells each machine to apply the security settings that suit the services it offers, without breaking the ones already running.
