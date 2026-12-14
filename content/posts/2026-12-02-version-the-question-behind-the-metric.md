---
title: "Version the question behind the metric"
date: 2026-12-02
status: published
tag: data
summary: "A change to a metric definition needs a visible version and a plan for old and new results."
linkedin_url: https://www.linkedin.com/feed/update/urn:li:share:7538259300633313281/
visual_required: true
linkedin_published_at: 2026-12-14T08:11:12-07:00
---

A schema can stay identical while the meaning of its data changes.

Suppose "active customer" changes from someone with an account to someone with recent paid activity. The field name still fits. The trend line does not mean the same thing.

I would version the definition, its effective date and the owner who approved it. Keep downstream consumers visible so they can decide whether to migrate, restate history or display a break in the series.

Run old and new definitions against the same synthetic cases. Include the customers who move between categories and explain why.

Save that comparison with the data contract.

Passing a type check is useful evidence about shape. Meaning needs its own review.
