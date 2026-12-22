---
short: SecureSDP preprint
seoTitle: "SDP with automated hardening: the 2023 preprint"
description: "The 2023 preprint that added to a Software-Defined Perimeter a service that hardens each machine. Its final version is SecureSDP."
summary: The first version of an idea that grew later. It adds to a zero trust network a service that also protects each machine, not only the communications between them.
results:
  after: The first results improved the security of an SDP with its default configuration, both in each machine and in the communications. The final figures are in [SecureSDP](/en/research/secure-sdp/), published in 2024 after peer review.
limits:
  - It is a preprint, so it did not go through peer review. If you are going to cite this work, [SecureSDP](/en/research/secure-sdp/) is the better choice, unless you mean something that is only here.
  - It focuses on protecting the machines. How to join several networks is the other main topic of the final version.
---

## The problem

A *Software-Defined Perimeter* (SDP) protects the communications of a network: nobody sees a service until they have permission. But it says nothing about how to protect each of the machines in it from the inside, and configuring them well is hard to do and to check.

## The idea

The work adds to the architecture a service that hands out the security settings. Each component gets the ones that suit it, chosen so that they do not stop it from working. They are applied with the technique of [Egida](/en/research/egida/).
