---
title: "How Jield detects missing signatures in photos of lab permits"
seoTitle: "Missing signature detection for Jield"
description: "I built a service for Jield that locates signature boxes in a photo of a paper permit, corrects the viewing angle and checks each box for ink."
date: "2026-12-17"
lang: en
slug: signature-recognition
type: caso
serviceSlug: business-process-automation
tags: ["Jield","OpenCV","FastAPI"]
cover: "/assets/casos/signature-recognition.webp"
coverAlt: "An angled photo of a permit beside a straightened view of its signature boxes."
translations:
  es: signature-recognition
  ca: signature-recognition
---

In labs that use [Jield’s software](https://jield.dev), some permits are printed and signed by hand. To find out which signatures were missing, someone had to go through each sheet and match each box to a record in the system.

I wanted people to be able to keep signing on paper. The change starts one step earlier, when the application prepares the PDF for printing.

## Two questions for each box

Where is the box in the photo? Which record does it belong to? I gave each question its own printed marks so the service could answer both even when someone held their phone at an angle.

- **To locate the box**, I put two ArUco markers in opposite corners. Their eight vertices give me the points I need to reconstruct the original rectangle.
- **To identify it**, I add a DataMatrix code containing the box number. The application keeps the link between that number and the permit.

I built the service with FastAPI and OpenCV. When a photo arrives, it corrects the perspective of each box separately. A crease at one end of the page has less effect on the reading at the other end.

## Telling ink from paper

The markers themselves are printed in black. Counting every dark pixel would find ink in an empty box. I first exclude the markers and the code, then estimate the shade of the paper inside the box. Finally, I measure how much of the remaining area is significantly darker than that background.

Taking the paper in the photo as a reference helps with changes in lighting. The check looks for enough ink to indicate a pen stroke. Establishing who actually signed is a separate question.

## When a corner is missing

If the photo cuts off a marker, the service skips that box. If both markers are visible but the code is unreadable, it returns the reading without an identifier so the application can request another photo.

That distinction matters when following up on permits. A readable, empty box means a signature is missing. A box outside the frame still needs checking.
