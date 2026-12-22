---
short: Identity and IDS in an SDP
seoTitle: "SDP with identity and intrusion detection: the paper"
description: "What happens when a device key is stolen in a Software-Defined Perimeter, and what it costs to prevent it with Keycloak and an IDS. The paper explained."
summary: In a classic zero trust network, whoever steals a device's key gets in as its owner. This work adds the identity of the person and watches what they do once inside.
results:
  intro: Asking for identity and watching the session takes time when connecting. It was measured on four networks of different sizes, ten times each.
  measure: Connection time (ms)
  after: That is 65 to 104 milliseconds more, once per connection. Once inside, the network serves almost as many requests as before, except in the largest test, where it serves 13% fewer. In return, stealing the key failed in every test, because nobody gets in without the second factor.
limits:
  - Everything ran on a single computer, with simulated traffic. In the largest test, part of the delay may come from that.
  - If the attacker also gets the second factor, only the monitoring of the session is left, and it does not detect every attack.
  - The published code lets you try the architecture, but it does not regenerate these figures, which are the ones in the paper.
---

## The problem

A *Software-Defined Perimeter* (SDP) hides the services of a network: nothing answers until the calling device proves that it has permission. It is one way to apply *Zero Trust*.

But the permission is tied to a key stored on the device. Whoever steals it gets everything that device could use, and nobody looks at what they do once inside.

## The idea

The paper adds two checks. The first is identity: before connecting, the person signs in to Keycloak with a password and a second factor, and their role decides which services they can reach. Each service checks this on its own instead of trusting only the central controller.

The second is monitoring. An intrusion detector, [Apollon](/en/research/apollon/), compares what each person does with their usual behaviour. If something does not fit, the session can be isolated or closed.
