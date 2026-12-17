---
title: "Cómo organiza BioCultura sus charlas y talleres con una intranet a medida"
seoTitle: "Intranet para gestionar BioCultura"
description: "Creé una intranet para que VidaSana pueda revisar las propuestas de cada feria, cuadrar horarios y publicar el programa sin duplicar ponentes."
date: "2026-12-17"
lang: es
slug: biocultura
type: caso
serviceSlug: software-a-medida
tags: ["BioCultura","VidaSana","Laravel","React"]
cover: "/assets/casos/intranet_biocultura.webp"
coverAlt: "Agenda de reservas de BioCultura con una franja horaria seleccionada."
translations:
  ca: biocultura
  en: biocultura
---

Una ponente puede dar su taller el jueves por la tarde o el viernes por la mañana. A la organización le interesa conocer las dos opciones. Si bloquea una sala para cada una, el resto del equipo verá ocupadas horas que en realidad están libres.

Ese fue uno de los problemas que tuve que resolver en la intranet de VidaSana, la asociación que organiza las ferias BioCultura.

## Una ficha para cada propuesta

Antes, las propuestas llegaban por correo y a través de una web antigua. Todo el equipo compartía una cuenta y una misma persona podía aparecer varias veces en la lista de ponentes.

Preparé un formulario público para cada edición. Quien propone una actividad indica el título, el resumen, quién la organiza, quién interviene y con quién puede hablar el equipo si tiene dudas.

Una persona puede organizar el taller y también impartirlo. En ese caso basta con reutilizar sus datos y añadir su presentación. Si ya figura en la intranet, el sistema la identifica por su documento y actualiza la ficha existente.

## Cómo encaja el taller en la agenda

Guardé las **preferencias de horario** por separado de la reserva. En el ejemplo del taller, ambas opciones llegan al panel de revisión. La organización puede compararlas con la agenda de la sala antes de elegir una.

La duración también cuenta. Si quedan treinta minutos para cerrar una sala y el taller dura una hora, la intranet avisa al intentar reservar. Cuando aún falta asignar sala, usa el horario de la feria si está definido.

## Del panel privado al programa

Cada miembro del equipo entra con su cuenta. Puede filtrar las propuestas pendientes, revisar los datos y publicar la actividad con la sala y la hora acordadas.

Para trabajar fuera de la intranet, el equipo elige las columnas y su orden al exportar a Excel. Así puede preparar una lista de contactos para llamar a los ponentes o una hoja de horarios para revisar el programa.

[Ver la demostración de la intranet en LinkedIn](https://www.linkedin.com/posts/pedro-fern%C3%A1ndez-mu%C3%B1oz-4148a9287_saas-intranet-gestiaejndeeventos-ugcPost-7480987992707284992-JmTG/)
