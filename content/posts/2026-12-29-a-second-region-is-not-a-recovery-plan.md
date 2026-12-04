---
title: "A second region is not a recovery plan"
date: 2026-12-29
status: approved
tag: cloud
summary: "Map the dependencies of one business operation before promising regional recovery."
linkedin_url:
visual_required: true
---

A duplicate stack can fail over on a slide while identity, data, and traffic still point at the failed place.

Start with one business operation that must continue. Draw what it needs on the recovery side: a usable record, an identity that can act, a way to move traffic, and an operator who can decide when to return. State the smaller service you can actually promise if one dependency is unavailable.

In a synthetic outage, isolate the primary region and try the operation from the recovery side. Can the account still authorize? Is the record current enough for the agreed outcome? Who confirms that traffic may return?

Keep the dependency map and rehearsal log beside the recovery claim.

The map is a plan. The rehearsal provides evidence for that scenario, not a guarantee against every failure.
