---
title: "Cómo ayuda Primilla a consultar incidencias y permisos de laboratorio"
seoTitle: "Primilla, asistente de IA de laboratorio"
description: "Cómo estoy desarrollando Primilla para que el equipo de un laboratorio consulte incidencias y permisos desde el chat con su propia cuenta."
date: "2026-12-17"
lang: es
slug: primilla
type: caso
serviceSlug: agentes-de-ia
tags: ["Jield","Primilla","Go"]
translations:
  ca: primilla
  en: primilla
---

¿Qué equipos tienen una incidencia abierta y en qué sala están? Para preparar una ronda de mantenimiento, la segunda mitad de la pregunta importa tanto como la primera. Si tienes que abrir cada ficha para averiguarlo, acabas montando tu propia lista en una hoja de cálculo.

En [Jield](https://jield.dev) estoy desarrollando Primilla para hacer esa consulta desde las aplicaciones que ya usa el equipo. Cada una tiene sus datos y sus propias reglas de acceso.

## De la incidencia a la sala

Una incidencia puede estar asociada a un módulo de un equipo. Imagina que una máquina tiene dos módulos con problemas. Si cuentas las incidencias, obtienes dos. Si quieres saber cuántas máquinas hay que visitar, la respuesta es una.

Por eso me interesa que puedas pedir el resultado con tus propias palabras. Por ejemplo, «Agrupa por sala los equipos con incidencias abiertas y pon cada equipo una sola vez». Para responder, Primilla puede consultar los módulos, relacionarlos con el equipo al que pertenecen y buscar su ubicación.

## Quién hace la consulta

Programé el servicio en Go. Al recibir una pregunta, comprueba la cuenta en la aplicación de origen. Las herramientas de consulta leen los datos a través de la API con los permisos de esa persona. Así, dos compañeros con distinto acceso pueden obtener listas distintas.

También puedes preguntar qué permisos esperan tu validación y consultar el historial de uno de ellos para ver qué ha cambiado. La decisión de validarlo sigue en tus manos.

## Qué te llevas del chat

Para repartir el trabajo, puedes pedir un CSV con una fila por equipo y abrirlo en tu hoja de cálculo. Para una reunión, puedes pedir un gráfico de barras con el número de equipos por sala.

Son dos formas de mirar la misma consulta. En la primera necesitas identificar cada máquina. En la segunda importa haber contado cada una una sola vez.
