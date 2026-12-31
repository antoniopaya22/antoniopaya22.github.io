---
title: Compliant but Broken
seoTitle: "Compliant but Broken: ¿el bastionado CIS rompe servicios?"
tagline: Datos y programas para medir qué les pasa a los servicios de Linux cuando se aplican las guías CIS de forma automática
description: "Datos y programas de Compliant but Broken: qué les pasa a doce servicios de Linux al aplicar las guías CIS de forma automática con ComplianceAsCode."
kind: research
year: 2026
status: Datos publicados
repo: https://github.com/antoniopaya22/compliant-but-broken
stack: [Python, Ansible, OpenSCAP, SCAP / XCCDF, QEMU]
facts:
  - { value: "829", label: "correcciones automáticas de ComplianceAsCode aplicadas" }
  - { value: "12", label: "servicios de red probados con operaciones de sus manuales" }
  - { value: "2", label: "sistemas: Ubuntu 24.04 y AlmaLinux 9" }
  - { value: "4", label: "momentos de prueba, del estado inicial al reinicio de la máquina" }
links:
  - { label: "Datos en Zenodo (DOI)", href: "https://doi.org/10.5281/zenodo.25759876" }
  - { label: "Comprobar las cifras (en inglés)", href: "https://github.com/antoniopaya22/compliant-but-broken#check-the-figures-of-the-article" }
  - { label: "Contenido, carpeta a carpeta (en inglés)", href: "https://github.com/antoniopaya22/compliant-but-broken#contents" }
order: 9
---

## El problema

Las guías CIS dicen cómo configurar un servidor para reducir su exposición. Son cientos de reglas, así que se suele recurrir a proyectos como ComplianceAsCode, que publican cada regla con su corrección automática. Después, un escáner confirma que el servidor cumple la guía.

Ese informe habla de la configuración, no de los servicios. No dice si el servidor web sigue respondiendo o si la base de datos sigue aceptando conexiones.

## Cómo se mide

Cada prueba parte de una máquina virtual limpia con un servicio en marcha. Se comprueban operaciones documentadas en su manual, se aplican las correcciones y se repiten las mismas operaciones en tres momentos: justo después, al reiniciar el servicio y al reiniciar la máquina.

El protocolo de cada experimento se escribió antes de medir y su huella SHA-256 quedó registrada. El README explica las dos anotaciones que se añadieron después.

## Qué se puede consultar

El repositorio incluye los protocolos, los programas y la salida original de todas las ejecuciones. El artículo aún no está publicado; cuando lo esté, los resultados se explicarán aquí.

Los protocolos y resúmenes están en español y el README, en inglés. El texto de las guías CIS no se incluye, porque sus condiciones no permiten redistribuirlo.

## Pruébalo

Un script recalcula las cifras a partir de los datos originales, sin arrancar ninguna máquina virtual. Requiere Python 3.10 o superior y `xz`:

```bash
git clone https://github.com/antoniopaya22/compliant-but-broken
cd compliant-but-broken
sh check.sh
```
