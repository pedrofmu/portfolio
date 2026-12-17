---
title: "Cómo detecta Jield las firmas que faltan en permisos de laboratorio"
seoTitle: "Detección de firmas ausentes para Jield"
description: "Desarrollé para Jield un servicio que localiza las casillas de un permiso en una foto, corrige la perspectiva y comprueba cuáles tienen tinta."
date: "2026-12-17"
lang: es
slug: signature-recognition
type: caso
serviceSlug: automatizacion-de-tareas
tags: ["Jield","OpenCV","FastAPI"]
cover: "/assets/casos/signature-recognition.webp"
coverAlt: "Permiso fotografiado en ángulo junto a la vista corregida de sus casillas de firma."
translations:
  ca: signature-recognition
  en: signature-recognition
---

En los laboratorios que usan el software de [Jield](https://jield.dev), hay permisos que se imprimen y se firman a mano. Para saber qué firmas faltaban, alguien tenía que revisar cada hoja y relacionar cada casilla con el registro de la aplicación.

Quise conservar ese gesto de firmar en papel. El cambio empieza un paso antes, cuando la aplicación prepara el PDF para imprimirlo.

## Dos preguntas para cada casilla

La primera es dónde está la casilla en la foto. La segunda es a qué registro pertenece. Separé esas dos tareas para poder resolverlas incluso cuando el móvil está inclinado.

- **Para localizarla**, coloco dos marcas ArUco en esquinas opuestas. Sus ocho vértices me sirven para reconstruir el rectángulo original.
- **Para identificarla**, añado un código DataMatrix con el número de la casilla. La aplicación conserva la relación entre ese número y el permiso.

Programé el servicio con FastAPI y OpenCV. Cuando recibe una foto, corrige la perspectiva de cada casilla por separado. Así, un doblez en un extremo del papel afecta menos a la lectura de las demás.

## Cómo distingo la tinta del papel

Las propias marcas están impresas en negro. Si contara todos los puntos oscuros, una casilla vacía ya tendría tinta. Primero excluyo las marcas y el código. Después calculo el tono del papel dentro de la casilla y mido qué proporción de la superficie es bastante más oscura que ese fondo.

Usar el papel de la propia foto como referencia permite trabajar con diferencias de luz. El resultado indica si hay trazo suficiente en la casilla. La identidad de quien firmó queda fuera de esa comprobación.

## Qué pasa si falta una esquina

Si la foto corta una de las dos marcas, el servicio omite esa casilla. Si encuentra ambas pero el código resulta ilegible, devuelve la lectura sin identificador para que se pueda pedir otra foto.

Esa distinción importa al revisar pendientes. Una casilla legible y vacía significa que falta una firma. Una casilla que quedó fuera de la foto sigue pendiente de comprobar.
