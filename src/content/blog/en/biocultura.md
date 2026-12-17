---
title: "How BioCultura schedules talks and workshops with a custom intranet"
seoTitle: "BioCultura event scheduling software"
description: "I built an intranet for VidaSana to review proposals, schedule rooms and publish each fair’s programme while keeping a single record for each speaker."
date: "2026-12-17"
lang: en
slug: biocultura
type: caso
serviceSlug: bespoke-software
tags: ["BioCultura","VidaSana","Laravel","React"]
cover: "/assets/casos/intranet_biocultura.webp"
coverAlt: "BioCultura’s room calendar with a time slot selected."
translations:
  es: biocultura
  ca: biocultura
---

A speaker can run her workshop on Thursday afternoon or Friday morning. The organisers need to know about both options. If they book a room for each one, the rest of the team sees a full calendar even though one slot is still free.

That was one of the scheduling problems I tackled when I built the intranet for VidaSana, the association behind the BioCultura fairs.

## One record for each proposal

Proposals used to arrive by email and through an ageing website. Staff shared a login, and the same speaker could appear several times on the list.

I built a public form for each edition of the fair. It collects the title, a summary, the organisers and speakers, and a contact person for questions.

Someone organising a workshop might also teach it. In that case, they can reuse their details and add a speaker biography. If the person is already on file, the intranet matches their identity document number and updates the existing record.

## Fitting the workshop into the calendar

I kept **preferred times** separate from room bookings. Both options for our workshop reach the review screen. Staff can compare them with the room calendar before picking one.

Duration matters too. If a room closes in thirty minutes and the workshop lasts an hour, the intranet flags the problem when someone tries to book it. Where a room has yet to be assigned, it checks the fair’s opening hours if available.

## From review to publication

Each member of staff has an individual account. They can filter pending proposals, check the details and publish the activity with the agreed time and room.

For work outside the intranet, staff choose which columns to export to Excel and in what order. The same records can produce a contact list for calling speakers or a timetable for checking the programme.

[Watch the intranet demonstration on LinkedIn](https://www.linkedin.com/posts/pedro-fern%C3%A1ndez-mu%C3%B1oz-4148a9287_saas-intranet-gestiaejndeeventos-ugcPost-7480987992707284992-JmTG/)
