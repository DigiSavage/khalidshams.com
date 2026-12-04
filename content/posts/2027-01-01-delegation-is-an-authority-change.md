---
title: "Delegation is an authority change"
date: 2027-01-01
status: approved
tag: agentic-ai
summary: "Recheck current permission when one agent hands an action to another."
linkedin_url:
visual_required: true
---

An agent handing work to another agent can look like routing. It becomes an authority decision when the second agent can read more data or change another system.

Take a synthetic support request. A person approved Agent A to read a ticket. Agent B may issue a credit. Before A delegates, record the purpose, source evidence, proposed action, and who may approve it. B must check current policy under its own identity, not inherit A's permission.

Now remove B's permission after the action is queued. Can that queued action still execute? It should be refused, with a receipt the owner can inspect.

Keep a delegation contract and the refusal result.

This test covers one handoff. It does not prove that every route through the agent system has the same boundary.
