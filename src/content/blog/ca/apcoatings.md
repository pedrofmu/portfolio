---
title: "Com ajuda el xatbot d’AP Coatings a triar pintura industrial"
seoTitle: "Xatbot d’assessorament d’AP Coatings"
description: "Vaig crear un xatbot amb IA per a AP Coatings que consulta el catàleg i les fitxes tècniques quan un client descriu la peça que ha de pintar."
date: "2026-12-17"
lang: ca
slug: apcoatings
type: caso
serviceSlug: xatbot-web
tags: ["AP Coatings","Go","Supabase"]
cover: "/assets/casos/apcoatings.webp"
coverAlt: "Assistent d’AP Coatings obert sobre la web del catàleg industrial."
translations:
  es: apcoatings
  en: apcoatings
---

«He de pintar una peça d’alumini que estarà a la intempèrie». Amb eixa frase, un client ja t’ha explicat el material i l’ús de la peça. En un catàleg de recobriments industrials encara hauria d’esbrinar en quina família de productes buscar.

Quan Abad Pinturas em va encarregar l’assistent d’[AP Coatings](https://apcoatings.net), vaig començar per les preguntes que rebia l’equip i per com les atenia.

## Què necessita saber el client

Vaig deixar quatre opcions en obrir el xat. Pots demanar una fitxa tècnica, consultar informació comercial, sol·licitar assessorament o parlar amb una persona. Si ja tens una referència i necessites la documentació, pots anar directament a demanar-la.

Si busques assessorament, l’assistent pregunta pel material, les condicions d’ús i l’acabat. En l’exemple de l’alumini queda per concretar quin acabat vols. Pots afegir eixa dada en el missatge següent perquè el xat conserva el fil de la conversa.

## Com utilitze les fitxes tècniques

Vaig programar el motor del xat en Go. Vaig preparar el contingut del catàleg i les fitxes perquè el cercador poguera localitzar fragments relacionats amb la pregunta, encara que el client utilitzara paraules diferents de les del fabricant.

Per a fer-ho guarde una representació numèrica dels textos en PostgreSQL amb pgvector. Quan arriba una consulta, el servei busca els fragments més pròxims pel significat i els passa al model junt amb la conversa. La resposta apareix en la web a mesura que es genera.

## Quan intervé l’equip

Si el dubte és sobre la compatibilitat amb una capa anterior, per exemple, convé tindre a mà la referència que ja es va aplicar. El xat indica com contactar amb l’equip tècnic i quines dades preparar.

Antonio Miralles, d’AP Coatings, em va contar en [la seua ressenya](/ca/#opiniones) que atendre consultes a qualsevol hora els ha estalviat temps en el dia a dia. Pots provar el recorregut en la web amb una peça del teu catàleg.
