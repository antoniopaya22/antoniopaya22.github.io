---
short: Apollon
seoTitle: "Apollon: protecting an IDS from adversarial machine learning"
description: "The Apollon paper in plain words: why a machine learning intrusion detector can be fooled, how Apollon makes it harder, and what the results were."
summary: An intrusion detector built on machine learning can be fooled by trial and error. Apollon makes that harder by changing the model behind each answer.
results:
  intro: Each classifier was attacked on its own, and so was Apollon, with three techniques. ZOO and HopSkipJump only need to send queries; W-GAN uses a generative network to produce the traffic. The charts show how many of the altered attacks each one still detected.
  measure: Attacks detected (%)
  after: That resistance has a price on ordinary traffic. On the CIC-IDS2017 dataset, with nobody trying to fool it, Apollon is right 97.4% of the time; the best single classifier, a Random Forest, 99.96%. Sharing out the answers means that a weaker model sometimes replies.
limits:
  - With HopSkipJump and W-GAN, about half of the attacks still get through. That is far fewer than with a single classifier, but it is not a guarantee.
  - The tests use public laboratory datasets, not traffic from a network in production.
  - It does not prove how much it resists; it only measures it against specific attacks. The follow-up work, [Proteus](/en/projects/proteus/), takes on that question.
---

## The problem

Many intrusion detectors use machine learning to decide whether a connection is an attack. An attacker can turn that against them: send thousands of variants, see which ones get through, and alter the attack just enough to look like normal traffic.

There is no need to know what the model looks like inside. It is enough that the same one always answers.

## The idea

Apollon has five different classifiers and draws lots, for each connection, to choose which one answers. The draw is not blind: those that do best on that kind of traffic come up more often. It is a classic problem, the *multi-armed bandit*, solved with *Thompson sampling*.

What an attacker learns from one answer may then be useless for the next, because it may come from another model that makes different mistakes.
