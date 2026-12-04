---
title: "Move the data twice on paper"
date: 2026-12-22
status: approved
tag: data
summary: "Map read and write authority before, during and after a data cutover."
linkedin_url:
visual_required: true
---

Data migrations get expensive when "moved" means something different to the old and new systems.

Before touching production, write down which system owns reads, writes and corrections at each phase. A copy can run while the old system remains authoritative. A cutover changes that authority. After it, rolling back code does not necessarily reverse writes made in the new home.

Use a synthetic order record. Change it just before and just after cutover. Which version wins? Who can reconcile if both systems accepted a write?

Keep a phase table with owner, permitted writes, proof of parity and a stop condition. Rehearse the cutover decision before moving real records.

The exercise exposes questions. It does not establish that a live dataset migrated correctly.
