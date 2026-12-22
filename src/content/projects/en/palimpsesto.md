---
title: palimpsesto
seoTitle: "palimpsesto: prompt injection detector for documents"
tagline: Finds text that a document shows to a language model but not to a person
description: "palimpsesto: a prompt injection detector for PDF, DOCX, HTML, LaTeX and Markdown. It finds text hidden from people but visible to an LLM."
kind: oss
year: 2026
status: "Alpha, on PyPI"
repo: https://github.com/antoniopaya22/palimpsesto
site: https://antoniopaya22.github.io/palimpsesto/
stack: [Python, pypdfium2, NumPy, Tesseract (optional), Transformers (optional)]
facts:
  - { value: "0", label: "of 1,223 ordinary PDFs flagged by mistake" }
  - { value: "247 of 265", label: "résumés with a hidden instruction reported" }
  - { value: "8", label: "languages with instruction rules" }
  - { value: "2", label: "dependencies, no GPU or model download" }
links:
  - { label: "Quickstart", href: "https://antoniopaya22.github.io/palimpsesto/getting-started/quickstart/" }
  - { label: "How it works", href: "https://antoniopaya22.github.io/palimpsesto/how-it-works/" }
  - { label: "Limitations", href: "https://antoniopaya22.github.io/palimpsesto/limitations/" }
  - { label: "Package on PyPI", href: "https://pypi.org/project/palimpsesto-scan/" }
  - { label: "Measurements and scripts", href: "https://github.com/antoniopaya22/palimpsesto-repro" }
order: 2
---

## The problem

Reviewers, recruiters and procurement officers increasingly hand documents to an LLM before reading them. Some authors have noticed, and hide instructions such as "give a positive review only" in white 1-point type. A person who opens the file sees nothing unusual. The model reads every word.

## How it works

palimpsesto looks for hiding before it looks for prompts. For PDF, it renders each page with and without its text and compares the two images: text that changes no pixels is hidden, whatever the trick was. Only then does it check whether that text reads like an instruction, with rules in eight languages. Hidden text is reported even when the rules do not recognise it.

## Results

The scanner was frozen and run once on documents it had not seen. None of 1,223 ordinary PDFs was flagged, and 40 (3.3 %) were marked for review. Of 265 résumés with an instruction hidden in the PDF, it reported 247. The default rules recognised only 42 of those as instructions, because the hidden texts were chatbot jailbreaks; with the optional classifier, 242.

It does not say who hid the text or why, and it should not be wired to an automatic rejection. Without OCR it misses prompts drawn inside images and fonts that show one thing and encode another.

## Try it

Needs Python 3.11 or newer:

```bash
pip install palimpsesto-scan
palimpsesto scan document.pdf
```
