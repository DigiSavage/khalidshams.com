---
title: "An alert needs an action"
date: 2026-12-23
status: approved
tag: reliability
summary: "Tie an operational signal to evidence, an owner and an action the responder may take."
linkedin_url:
visual_required: true
---

An alert that nobody can act on is a timestamped interruption.

Pick a failure that matters to the business: an order accepted but never fulfilled, or a permission change that did not take effect. Write the response before the threshold. Who is called? What can they inspect? Which action may they take without a new approval?

A dashboard can show a red number while the underlying outcome is fine. The response contract should say what evidence confirms the failure and what would disprove it.

Try one synthetic failure. Trigger the signal, have another person follow the runbook, and capture whether they could decide and recover. If the evidence is inconclusive, the next action is investigation, not blind repair.

This does not prove production coverage. It tests whether an alert has a job.
