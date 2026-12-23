---
title: Agent actions
description: Decide what each agent may change on its own, approve the rest one at a time or as a pattern, and see every change an agent made.
sidebar:
  order: 3
---

<span class="pill shipped">Shipped</span> Agent actions in the web app, the REST API and the MCP server.

Every change an agent makes in your workspace is an **action**. You decide what each agent may change on its own, everything else waits for you, and every change is kept: what it was, why the agent made it, and who approved it. It works the same for any agent: Claude or ChatGPT connected over [MCP](/docs/agents/mcp/), a script with an API token, or Outflare's own agent running a [playbook](/docs/agents/playbooks/).

Agent actions replace [missions](/docs/agents/missions/), which are retired.

## The Agents page

**Agents** in the sidebar has four views for the brand you picked:

- **Waiting for you**: changes held until you approve or reject them. Each card leads with the question the agent is asking, then its reason and exactly what will run.
- **Playbook runs**: the playbooks Outflare's agent is carrying out.
- **All changes**: every change your agents made, what ran, what failed and what was refused.
- **Approval level**: how much agents may do without asking, and rules for one agent, which you set.

Changes about no brand, such as invites and connections, are under **Settings → Team activity**.

## Turn it on for an agent

- **An app you connect** ([Connect Claude, ChatGPT or Cursor](/docs/agents/connect/)) asks you on the connect screen how much it may do without asking: the company's [approval level](#approval-levels), or a level of its own.
- **An API token**: tick **It's an agent: its changes follow your rules** when you create or edit it, or set `action_gate`:

```sh
curl -X POST "$OUTFLARE_URL/v1/workspaces/$WS/api-tokens" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name": "Growth agent", "scopes": ["sequences.read", "sequences.manage"], "action_gate": true}'
```

From then on the token reads as before, and each change it makes is an action. Only a signed-in person can turn this off for a token.

## What happens to a change

| Your rules say | The agent gets | What happens |
| --- | --- | --- |
| **Run** | The normal answer | It runs, and is kept as a change that ran (or failed) |
| Nothing for this agent, and the [approval level](#approval-levels) lets it run | The normal answer | It runs, and is kept as a change a company rule ran |
| **Hold**, or nothing matches | `202` with the held `action` | Nothing changes until a person approves it |
| **Refuse** | `403 action_refused` | Nothing changes |

A new agent has no rules of its own: what the approval level lets through runs, and everything else waits for you. Look-ups that change nothing (insights such as funnels and trends, previews and checks) never wait.

**Always a person.** These wait for a person whatever the rules say: mailboxes, sending servers, senders, sign-ins, API tokens, webhooks, connections, email providers, the suppression list, company context, one-off emails, and the fixes that [fix autonomy](/docs/guides/fix-autonomy/) holds. Every email still passes the [policy check](/docs/concepts/policy-check/).

## Approval levels

Pick once how much agents may do without asking, on **Agents → Approval level**:

| Level | What runs without asking | For example |
| --- | --- | --- |
| **Ask me first** | Nothing: every change waits for you. | An agent wants to add a note to a company: you approve it. |
| **Everyday work runs** (the default) | Work inside Outflare that keeps its history and can be undone. | Claude adds 15 rows to a content plan: done, listed under All changes. |
| **Trusted** | Everyday work, plus paid look-ups on your own connected accounts up to a limit you type, a day, week or month. Past it, each look-up asks. | Claude checks search volume for 200 keywords: runs, inside your limit. |

| Kind | What it covers |
| --- | --- |
| Customer records | Adding, changing, archiving, merging, linking and importing people and companies |
| CRM | Activities and notes, saved views, moving a deal to another stage, partnership prospects |
| How your data is set up | Record types, fields, option lists and sub-sources |
| Lists | Smart lists, and adding and taking people off lists |
| What Outflare knows | Memories, brand facts, personas, findings and suggested answers |
| Goals and work | Goals, projects, tasks and decisions |
| Plans and drafts | Content plans and their rows, content ideas, ideal customer profiles, tracked competitors, new email templates and saved questions |
| Paid look-ups | Search volume, web searches, backlink and SEO reports from your own connected accounts (Trusted) |
| Publishing | A post or page on your site, a new email template version or a journey: only when you switch it on |

Each kind starts from the level, and you can switch any one on or off, then **Save**. A rule for one agent still wins. Sending, spending money past your limit, deleting, and changing members and permissions always wait for you. Every change is still listed under **All changes**. Downloading customer data as CSV follows your customer export rules (Settings → Customer exports).

- **One agent's own level.** Pick it when you connect an app, or under **One agent's own level** on the same page. It wins over the company's level.
- **"Approve it from now on?"** After you approve the same kind of change 3 times without saying no, **Waiting for you** asks whether to approve it from now on, for that agent or for every agent. **Keep asking** hides the question for a month. You can turn these questions off, and take back anything you said yes to (**Ask again**).
- **Approve a task's plan once.** Before a task that needs many changes, an agent can list them with how many and how much they may spend (MCP `propose_action_plan`). Approve the plan once, and those changes run for up to a day within their limits. Anything not in the plan still asks, and a plan can never send, delete or spend money.
- **Scheduled playbooks.** Approving an agent's request to run a playbook on a schedule turns it on: there is no second approval.

With the API: `GET` and `PATCH /v1/workspaces/{ws}/agent-rules` (`{"level": "trusted", "paid_limit_cents": 2000, "paid_limit_period": "day"}`), `PUT /v1/workspaces/{ws}/agent-rules/agents/{token_id}` for one agent, `/v1/workspaces/{ws}/action-offers` and `/action-plans`. Agents read the level with the MCP tool `get_company_agent_rules`.

## Rules for an agent

A rule (a **grant** in the API) says what happens to one agent's changes that match it. Only a signed-in person who may manage agent actions sets them, on **Agents → Approval level** or with the API:

```sh
# Let the agent create sequences on its own, at most 5 a day.
curl -X POST "$OUTFLARE_URL/v1/workspaces/$WS/action-grants" \
  -H "Cookie: outflare_session=..." -H "Content-Type: application/json" \
  -d '{"token_id": "'$AGENT'", "method": "POST", "path": "brands/*/sequences", "mode": "run", "daily_limit": 5}'

# Never let it delete one.
curl -X POST "$OUTFLARE_URL/v1/workspaces/$WS/action-grants" \
  -H "Cookie: outflare_session=..." -H "Content-Type: application/json" \
  -d '{"token_id": "'$AGENT'", "method": "DELETE", "path": "brands/*/sequences/*", "mode": "refuse"}'
```

- **path** is the route after `/v1/workspaces/{ws}/` for a workspace route (`api-tokens`), or starting at `brands/*/` for a brand route (`brands/*/sequences`). `*` matches one segment and a trailing `**` everything under it; `**` alone is everything.
- **method** is `POST`, `PUT`, `PATCH` or `DELETE`, or left out for any.
- **mode** is `run`, `hold` or `refuse`.
- **daily_limit** is the most changes a rule runs in a day (UTC). The rest wait for you.
- **daily_spend_cents**, **monthly_spend_cents** and **total_spend_cents** cap what the changes spend on your own accounts. Once the next change would pass the cap, it waits for you.

When several rules match, the most specific decides, and on a tie the stricter one wins. `GET .../action-grants` lists them and `DELETE .../action-grants/{id}` removes one.

[Paid ads](/docs/integrations/paid-media/) have rules of their own on top: raising a campaign's daily budget by more than a fifth always waits for a person, and a pause always runs.

Removing a campaign, an ad or a keyword can't be undone on the ad platform, so it is a permission of its own. Only a rule that names the removal decides it: `brands/*/ads/campaigns/*/remove`, `brands/*/ads/items/*/remove` (ads) or `brands/*/ads/keywords/*/remove`. A broad rule such as `**` never covers one, and with no such rule the agent's removal is refused with `403 permission_required` and the missing `permission`. On the Agents page each agent has the three as switches: **Off** (`refuse`), **Ask** (`hold`, a person approves each one) and **On** (`run`). A removal rule can carry `conditions`, and every one set must hold or the removal is refused:

- **paused_campaign_only**: only in a paused campaign (for a campaign, only when it is paused).
- **disapproved_only**: only ads the platform disapproved (for a campaign, only when all its ads are). Never a keyword.
- **max_spend_micros**: only what spent at most this over the last 30 days, in millionths of the account's currency; `0` means never spent.

```sh
# Let the agent remove ads, but only disapproved ones that spent nothing.
curl -X POST "$OUTFLARE_URL/v1/workspaces/$WS/action-grants" \
  -H "Cookie: outflare_session=..." -H "Content-Type: application/json" \
  -d '{"token_id": "'$AGENT'", "method": "POST", "path": "brands/*/ads/items/*/remove", "mode": "run", "conditions": {"disapproved_only": true, "max_spend_micros": 0}}'
```

## Always approve

Every waiting change has **Always approve this from now on**. Rules you set for an app you connected stay when it connects again. Tick it and approve, and the agent makes changes of that kind on its own from then on, for every item of the kind, not only the one you approved: approve one edit to a customer record, and the agent's next edits to any record in that brand run without asking. **Narrow it down** adds a daily limit, or fields that must match this change.

When you tick several changes and press **Approve**, a box lists each kind of change in them (for example "Change or archive a customer record, 48 changes"), each with its own tick. After you approve, a message says what the new rule allows, with **Undo**. Every rule is under **What agents may do**, **Approval level**, in words, and you can remove it there. **Waiting for you** links there too.

Always approve is never offered for changes that can't be undone, spend or move money, or send to people: deleting, removing ads, campaigns or keywords, approving or paying for plans, orders, payouts, invoices and budgets, sending, and changes that always need a person. Those cards say why in one line, and each one waits for you every time.

The rules list shows every agent, including AI apps you connected (such as Claude), with who set each one up and the brand it is kept to. **New rule** lets you pick from the kinds of change that agent has made; a path by hand is under **Something else**.

Over the API, add `remember` to the approval (the answer's `remembered` is the rule it made), or `always_approve` to a batch with the ids whose kind runs from now on. Each action's `always_approve` says whether it can be, and why not.

```sh
curl -X POST "$OUTFLARE_URL/v1/brands/$BRAND/actions/$ACTION/approve" \
  -H "Cookie: outflare_session=..." -H "Content-Type: application/json" \
  -d '{"note": "Good", "remember": {"fields": ["template_id"], "daily_limit": 20}}'

curl -X POST "$OUTFLARE_URL/v1/brands/$BRAND/actions/decide" \
  -H "Cookie: outflare_session=..." -H "Content-Type: application/json" \
  -d '{"approve": ["'$A'", "'$B'"], "always_approve": ["'$A'"]}'
```

## Decide

- **One at a time:** `POST /v1/brands/{brand}/actions/{id}/approve` runs the change as the agent, through every check again, and answers with the result. `POST .../actions/{id}/reject` with a `note` turns it down.
- **A batch:** `POST /v1/brands/{brand}/actions/decide` with `{"approve": [...], "reject": [...], "note": "..."}`, up to 100 at once.
- **The inbox over the API:** `GET /v1/brands/{brand}/actions?status=held`.

An agent never approves a change, its own or another agent's. A held change nobody decides within 30 days expires.

Agents: send an `Outflare-Reason` header with each change, written as the yes or no question a person answers, then why. The card shows it.

## Outflare's agent: runs

Start a [playbook](/docs/agents/playbooks/) and Outflare's own agent carries it out in turns, on your own [AI model](/docs/agents/ai-models/). You choose how much it may do on its own:

| Mode | What it does |
| --- | --- |
| **Copilot** (the default) | Every change waits for you |
| **Autonomous** | Changes run within the budget you set. Changes that always need a person still wait |
| **Dry run** | Nothing changes. You see what it would have done |

Open a run under **Agents → Runs** to read what each turn did, decide its held changes, write to it, and pause, resume or stop it. Over the API: `POST /v1/workspaces/{ws}/playbooks/{id}/agent-runs` starts one, `GET /v1/brands/{brand}/agent-runs` lists them, and `POST .../agent-runs/{id}/updates` writes to one. A run that can't carry on (no AI model connected, or three failed turns) pauses and says why.

## Permissions and webhooks

| Scope | Lets you |
| --- | --- |
| `actions.read` | See every agent change and the rules |
| `actions.approve` | Approve and reject held changes |
| `actions.manage` | Set and remove rules (a signed-in person only) |
| `agents.read`, `agents.run` | See and start runs of Outflare's agent |

`action.held`, `action.approved` and `action.rejected` can be sent to [webhooks](/docs/api/webhooks/), so a chat tool can tell you when something waits.
