---
title: "How the AP Coatings chatbot helps customers choose industrial paint"
seoTitle: "AP Coatings product advice chatbot"
description: "I built an AI chatbot for AP Coatings that searches the product catalogue and technical sheets when customers describe the part they need to paint."
date: "2026-12-17"
lang: en
slug: apcoatings
type: caso
serviceSlug: website-chatbot
tags: ["AP Coatings","Go","Supabase"]
cover: "/assets/casos/apcoatings.webp"
coverAlt: "The AP Coatings assistant open over the industrial coatings website."
translations:
  es: apcoatings
  ca: apcoatings
---

“I need to paint an aluminium part that will be used outdoors.” In one sentence, the customer has told you the material and where the part will be used. To find an answer in an industrial coatings catalogue, they would still need to know which product family to look under.

When Abad Pinturas asked me to build the assistant for [AP Coatings](https://apcoatings.net), I started with the questions their staff received and how they handled them.

## What does the customer need?

I gave the chat four starting points. Customers can request a technical sheet, ask a sales question, get technical advice or speak to someone. A buyer who already has a product reference can go straight to the paperwork.

For technical advice, the assistant asks about the material, operating conditions and desired finish. In the aluminium example, the finish is still an open question. The chat keeps the conversation history, so the customer can add that detail in the next message.

## How the assistant uses technical sheets

I wrote the chat service in Go. I prepared the catalogue and technical sheets for a search that can find relevant passages even when customers describe the job in different terms from the manufacturer.

I store numerical representations of those passages in PostgreSQL using pgvector. When a question arrives, the service finds passages with a similar meaning and supplies them to the model alongside the conversation. The customer can start reading as the answer is generated.

## When the technical team gets involved

If the question is about compatibility with an existing coat, for instance, it helps to have the previous product reference handy. The chat explains how to reach the team and what information to bring.

In [his review](/en/#opiniones), Antonio Miralles of AP Coatings said that answering enquiries around the clock had saved his team time in their daily work. You can try it on the website with a part you work with.
