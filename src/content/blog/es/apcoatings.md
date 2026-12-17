---
title: "Cómo ayuda el chatbot de AP Coatings a elegir pintura industrial"
seoTitle: "Chatbot de asesoramiento de AP Coatings"
description: "Creé un chatbot con IA para AP Coatings que consulta el catálogo y las fichas técnicas cuando un cliente describe la pieza que necesita pintar."
date: "2026-12-17"
lang: es
slug: apcoatings
type: caso
serviceSlug: chatbot-web
tags: ["AP Coatings","Go","Supabase"]
cover: "/assets/casos/apcoatings.webp"
coverAlt: "Asistente de AP Coatings abierto sobre la web del catálogo industrial."
translations:
  ca: apcoatings
  en: apcoatings
---

«Tengo que pintar una pieza de aluminio que va a estar a la intemperie». Con esa frase, un cliente ya te ha contado el material y el uso de la pieza. En un catálogo de recubrimientos industriales todavía tendría que averiguar en qué familia de productos buscar.

Cuando Abad Pinturas me encargó el asistente de [AP Coatings](https://apcoatings.net), empecé por las preguntas que recibía el equipo y por cómo las atendía.

## Qué necesita saber el cliente

Dejé cuatro opciones al abrir el chat. Puedes pedir una ficha técnica, consultar información comercial, solicitar asesoramiento o hablar con una persona. Si ya tienes una referencia y necesitas su documentación, puedes ir directamente a pedirla.

Si buscas asesoramiento, el asistente pregunta por el material, las condiciones de uso y el acabado. En el ejemplo del aluminio queda por precisar qué acabado quieres. Puedes añadir ese dato en el siguiente mensaje porque el chat conserva el hilo de la conversación.

## Cómo uso las fichas técnicas

Programé el motor del chat en Go. Preparé el contenido del catálogo y las fichas para que el buscador pudiera localizar fragmentos relacionados con la pregunta, aunque el cliente utilizara palabras distintas a las del fabricante.

Para ello guardo una representación numérica de los textos en PostgreSQL con pgvector. Al llegar una consulta, el servicio busca los fragmentos más cercanos por significado y se los pasa al modelo junto con la conversación. La respuesta aparece en la web a medida que se genera.

## Cuándo entra el equipo

Si la duda es sobre la compatibilidad con una capa anterior, por ejemplo, conviene tener a mano la referencia que ya se aplicó. El chat indica cómo contactar con el equipo técnico y qué datos preparar.

Antonio Miralles, de AP Coatings, me contó en [su reseña](/es/#opiniones) que atender consultas a cualquier hora les ha ahorrado tiempo en el día a día. Puedes probar el recorrido en la web con una pieza de tu propio catálogo.
