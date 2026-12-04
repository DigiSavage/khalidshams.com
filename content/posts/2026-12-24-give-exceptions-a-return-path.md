---
title: "Give exceptions a return path"
date: 2026-12-24
status: approved
tag: security
summary: "Make a temporary access exception measurable through scope, expiry, revocation and proof."
linkedin_url:
visual_required: true
---

Temporary access has a habit of becoming permanent when "temporary" lives in a meeting instead of the permission.

For one exception, capture the owner, exact scope, reason, expiry and revocation action. Then ask what will prove it ended. If the account remains active after the date, who notices?

Try a synthetic exception for one service identity. Grant the narrow scope, expire it, then attempt the same write. The write should be refused and the owner should have a record of what changed.

Keep a small ledger: request, scope, expiry, proof. Review it before renewing anything.

A ledger alone does not revoke access. The enforcement path has to be tested.
