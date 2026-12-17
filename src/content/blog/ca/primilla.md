---
title: "Com ajuda Primilla a consultar incidències i permisos de laboratori"
seoTitle: "Primilla, assistent d’IA per a laboratoris"
description: "Com estic desenvolupant Primilla perquè l’equip d’un laboratori consulte incidències i permisos des del xat amb el seu compte."
date: "2026-12-17"
lang: ca
slug: primilla
type: caso
serviceSlug: agents-ia
tags: ["Jield","Primilla","Go"]
translations:
  es: primilla
  en: primilla
---

Quins equips tenen una incidència oberta i en quina sala estan? Quan prepares una ronda de manteniment, la segona part de la pregunta importa tant com la primera. Si has d’obrir cada fitxa per a esbrinar-ho, acabes fent-te una llista en un full de càlcul.

A [Jield](https://jield.dev) estic desenvolupant Primilla per a fer eixa consulta des de les aplicacions que ja utilitza l’equip. Cadascuna té les seues dades i les seues regles d’accés.

## De la incidència a la sala

Una incidència pot estar associada a un mòdul d’un equip. Imagina que una màquina té dos mòduls amb problemes. Si comptes les incidències, en tens dos. Si vols saber quantes màquines has de visitar, la resposta és una.

Per això m’interessa que pugues demanar el resultat amb les teues paraules. Per exemple, «Agrupa per sala els equips amb incidències obertes i posa cada equip una sola vegada». Primilla pot consultar els mòduls, relacionar-los amb l’equip al qual pertanyen i buscar-ne la ubicació.

## Qui fa la consulta

Vaig programar el servei en Go. Quan rep una pregunta, comprova el compte en l’aplicació d’origen. Les eines de consulta lligen les dades a través de l’API amb els permisos d’eixa persona. Dos companys amb accessos diferents poden obtindre llistes diferents.

També pots preguntar quins permisos esperen la teua validació i consultar l’historial d’un d’ells per a vore què ha canviat. La decisió de validar-lo continua en les teues mans.

## Què t’emportes del xat

Per a repartir la faena, pots demanar un CSV amb una fila per equip i obrir-lo en el full de càlcul. Per a una reunió, pots demanar un gràfic de barres amb el nombre d’equips per sala.

Són dos maneres de mirar la mateixa consulta. En la primera necessites identificar cada màquina. En la segona importa haver comptat cada màquina una sola vegada.
