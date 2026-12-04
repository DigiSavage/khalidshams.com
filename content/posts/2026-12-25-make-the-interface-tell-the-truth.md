---
title: "Make the interface tell the truth"
date: 2026-12-25
status: approved
tag: product
summary: "Name interface states according to what the backend can actually confirm."
linkedin_url:
visual_required: true
---

A button labeled "Done" is a promise about the system, not just the screen.

Before designing the success state, write down what the backend can actually guarantee. Did it accept a request, start the work, or confirm an effect in another system? Those are different states and they deserve different words.

For a synthetic request, draw the successful route: click, accepted, processing, confirmed. Alongside it, write what the interface must say when the request fails or remains unknown. Show a receipt when one exists.

Then sketch the interface. Ask another person what they think happened after each state. If they say "completed" when the system only queued the work, the label is wrong.

The sketch can validate comprehension. It cannot make the backend promise true.
