---
title: "Com detecta Jield les signatures que falten en permisos de laboratori"
seoTitle: "Detecció de signatures absents per a Jield"
description: "Vaig desenvolupar per a Jield un servei que localitza les caselles d’un permís en una foto, corregeix la perspectiva i comprova quines tenen tinta."
date: "2026-12-17"
lang: ca
slug: signature-recognition
type: caso
serviceSlug: automatitzacio-de-tasques
tags: ["Jield","OpenCV","FastAPI"]
cover: "/assets/casos/signature-recognition.webp"
coverAlt: "Permís fotografiat en angle al costat de la vista corregida de les caselles de signatura."
translations:
  es: signature-recognition
  en: signature-recognition
---

Als laboratoris que utilitzen el programari de [Jield](https://jield.dev), hi ha permisos que s’imprimixen i se signen a mà. Per a saber quines signatures faltaven, algú havia de revisar cada full i relacionar cada casella amb el registre de l’aplicació.

Volia conservar eixe gest de signar en paper. El canvi comença un pas abans, quan l’aplicació prepara el PDF per a imprimir-lo.

## Dos preguntes per casella

La primera és on està la casella en la foto. La segona és a quin registre pertany. Vaig separar les dos tasques per a poder resoldre-les fins i tot quan el mòbil està inclinat.

- **Per a localitzar-la**, pose dos marques ArUco en cantons oposats. Els huit vèrtexs em servixen per a reconstruir el rectangle original.
- **Per a identificar-la**, afegisc un codi DataMatrix amb el número de la casella. L’aplicació conserva la relació entre eixe número i el permís.

Vaig programar el servei amb FastAPI i OpenCV. Quan rep una foto, corregeix la perspectiva de cada casella per separat. Així, un plec en un extrem del paper afecta menys la lectura de les altres.

## Com distingisc la tinta del paper

Les marques estan impreses en negre. Si comptara tots els punts foscos, una casella buida ja tindria tinta. Primer excloc les marques i el codi. Després calcule el to del paper dins de la casella i mesure quina proporció de la superfície és prou més fosca que el fons.

Prendre com a referència el paper de la foto permet treballar amb diferències de llum. El resultat indica si hi ha prou traç en la casella. La identitat de qui ha signat queda fora d’eixa comprovació.

## Què passa si falta un cantó

Si la foto talla una de les dos marques, el servei omet eixa casella. Si troba les dos però el codi és il·legible, torna la lectura sense identificador perquè es puga demanar una altra foto.

La distinció importa en revisar els permisos pendents. Una casella llegible i buida indica que falta una signatura. Una casella que ha quedat fora de la foto continua pendent de comprovar.
