---
title: "Com organitza BioCultura les xarrades i els tallers amb una intranet a mida"
seoTitle: "Intranet per a gestionar BioCultura"
description: "Vaig crear una intranet perquè VidaSana puga revisar les propostes de cada fira, quadrar horaris i publicar el programa sense duplicar ponents."
date: "2026-12-17"
lang: ca
slug: biocultura
type: caso
serviceSlug: programari-a-mida
tags: ["BioCultura","VidaSana","Laravel","React"]
cover: "/assets/casos/intranet_biocultura.webp"
coverAlt: "Agenda de reserves de BioCultura amb una franja horària seleccionada."
translations:
  es: biocultura
  en: biocultura
---

Una ponent pot fer el taller dijous de vesprada o divendres de matí. A l’organització li interessa conéixer les dos opcions. Si bloqueja una sala per a cadascuna, la resta de l’equip veurà ocupades hores que en realitat estan lliures.

Eixe va ser un dels problemes que vaig haver de resoldre en la intranet de VidaSana, l’associació que organitza les fires BioCultura.

## Una fitxa per proposta

Abans, les propostes arribaven per correu i a través d’una web antiga. Tot l’equip compartia un compte i una mateixa persona podia aparéixer diverses vegades en la llista de ponents.

Vaig preparar un formulari públic per a cada edició. Qui proposa una activitat indica el títol, el resum, qui l’organitza, qui hi intervé i amb qui pot parlar l’equip si té dubtes.

Una persona pot organitzar el taller i també impartir-lo. En eixe cas n’hi ha prou amb reutilitzar les dades i afegir la presentació. Si ja figura en la intranet, el sistema la identifica pel document i actualitza la fitxa existent.

## Com encaixa el taller en l’agenda

Vaig guardar les **preferències d’horari** per separat de la reserva. En l’exemple del taller, les dos opcions arriben al panell de revisió. L’organització pot comparar-les amb l’agenda de la sala abans de triar-ne una.

La duració també compta. Si falta mitja hora per a tancar la sala i el taller dura una hora, la intranet avisa quan intentes reservar. Si encara falta assignar sala, utilitza l’horari de la fira quan està definit.

## Del panell privat al programa

Cada membre de l’equip entra amb el seu compte. Pot filtrar les propostes pendents, revisar les dades i publicar l’activitat amb la sala i l’hora acordades.

Per a treballar fora de la intranet, l’equip tria les columnes i l’ordre en exportar a Excel. Així pot preparar una llista de contactes per a telefonar als ponents o un full d’horaris per a revisar el programa.

[Veure la demostració de la intranet en LinkedIn](https://www.linkedin.com/posts/pedro-fern%C3%A1ndez-mu%C3%B1oz-4148a9287_saas-intranet-gestiaejndeeventos-ugcPost-7480987992707284992-JmTG/)
