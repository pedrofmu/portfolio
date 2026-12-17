---
title: "How Primilla helps lab teams track equipment issues and permits"
seoTitle: "Primilla AI assistant for laboratories"
description: "I’m building Primilla so lab staff can ask about equipment issues and pending permits in chat, using the access they already have at work."
date: "2026-12-17"
lang: en
slug: primilla
type: caso
serviceSlug: ai-agents
tags: ["Jield","Primilla","Go"]
translations:
  es: primilla
  ca: primilla
---

Which machines have open issues, and which rooms are they in? When you’re planning a maintenance round, the second half of that question matters as much as the first. Opening each record to look up its location soon turns into a spreadsheet exercise.

At [Jield](https://jield.dev), I’m building Primilla to answer questions inside the software lab staff already use. Each application has its own data and access rules.

## From an issue to a room

An issue can belong to a module within a piece of equipment. Imagine a machine with faults in two modules. Count the issues and you get two. Count the machines you need to visit and you get one.

That distinction is why I want people to be able to describe the list in their own words. For example, “Group machines with open issues by room and list each machine once.” Primilla can look up the modules, match them to their parent equipment and find the location of each machine.

## Whose access does it use?

I wrote the service in Go. When a question comes in, it checks the account with the host application. Its read-only tools query that application’s API with the permissions of the person asking. Two colleagues with different access rights may see different lists.

You can also ask which permits are waiting for your approval, then look up the history of one to see what changed. You still decide whether to approve it.

## Taking the results out of chat

To divide up the work, you can ask for a CSV with one row per machine and open it in a spreadsheet. For a planning meeting, you might want a bar chart showing how many machines need attention in each room.

Both views start with the same question. The first needs to identify each machine. The second depends on counting it just once.
