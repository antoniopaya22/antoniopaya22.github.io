---
title: Compliant but Broken
seoTitle: "Compliant but Broken: does CIS hardening break services?"
tagline: Data and programs that measure what happens to Linux services when CIS guides are applied automatically
description: "Data and programs of Compliant but Broken: what happens to twelve Linux services when CIS guides are applied automatically with ComplianceAsCode."
kind: research
year: 2026
status: Data published
repo: https://github.com/antoniopaya22/compliant-but-broken
stack: [Python, Ansible, OpenSCAP, SCAP / XCCDF, QEMU]
facts:
  - { value: "829", label: "automated ComplianceAsCode remediations applied" }
  - { value: "12", label: "network services tested with operations from their manuals" }
  - { value: "2", label: "systems: Ubuntu 24.04 and AlmaLinux 9" }
  - { value: "4", label: "test points, from the initial state to a machine reboot" }
links:
  - { label: "Data on Zenodo (DOI)", href: "https://doi.org/10.5281/zenodo.25759876" }
  - { label: "Check the figures", href: "https://github.com/antoniopaya22/compliant-but-broken#check-the-figures-of-the-article" }
  - { label: "Contents, folder by folder", href: "https://github.com/antoniopaya22/compliant-but-broken#contents" }
order: 9
---

## The problem

CIS guides describe how to configure a server to reduce its exposure. They contain hundreds of rules, so teams turn to projects such as ComplianceAsCode, which publish each rule with an automated remediation. A scanner then confirms that the server complies with the guide.

That report is about the configuration, not about the services. It does not say whether the web server still responds or whether the database still accepts connections.

## How it is measured

Each test starts from a clean virtual machine with one service running. Operations documented in its manual are checked, the remediations are applied, and the same operations are repeated at three points: right after the change, after restarting the service and after rebooting the machine.

The protocol of each experiment was written before measuring, and its SHA-256 fingerprint was recorded. The README explains the two notes added later.

## What is available

The repository holds the protocols, the programs and the raw output of every run. The paper is not published yet; once it is, the results will be explained here.

Protocols and summaries are in Spanish, and the README is in English. The text of the CIS guides is not included, because its terms do not allow redistribution.

## Try it

A script recomputes the figures from the raw data without starting any virtual machine. It needs Python 3.10 or newer and `xz`:

```bash
git clone https://github.com/antoniopaya22/compliant-but-broken
cd compliant-but-broken
sh check.sh
```
