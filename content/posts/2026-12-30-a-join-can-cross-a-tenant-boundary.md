---
title: "A join can cross a tenant boundary"
date: 2026-12-30
status: approved
tag: security
summary: "Test tenant scope at the join, including the path where a tenant key is missing."
linkedin_url:
visual_required: true
---

Two datasets can each have a tenant filter and still expose the wrong record when joined.

Before writing the query, define the tenant key, where the filter is enforced, and what counts as a match. A missing tenant key must not turn into an all-tenant result.

Take synthetic records for two tenants. Give both the same person's name and different tenant IDs. Query as one tenant. The other tenant's record should not appear in rows, counts, error text, or a generated summary. Then remove the tenant key and confirm the request is refused.

Keep a join contract and the negative test with the query.

One synthetic case cannot certify every path. It makes a boundary that the next change can test again.
