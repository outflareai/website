---
title: AI marketing agent with approvals and limits · Outflare
description: An open-source AI marketing agent that works toward a goal on your own accounts, with your AI key, inside limits you set and approvals you choose.
h1: An AI marketing agent that works inside your limits.
label: Agents and approvals
lede: Start a playbook or connect your own AI app. The agent reads what Outflare knows about your company and does the work in your workspace, with every change kept and anything you haven't allowed held for you.
answer: Outflare is an open-source AI marketing agent. Start a playbook, such as answering interested replies within the hour, and Outflare's agent carries it out on the AI model you connect with your own key. It works through the same API as a person, every change it makes is kept as an agent action, and you decide what it may change on its own; the rest waits for you on the Agents page.
points:
  - Runs on your own Claude, OpenAI, Gemini, Mistral, xAI or DeepSeek key, or a router
  - Three modes for a run, copilot, autonomous or dry run
  - Remembers your company and brands for every agent and chat
  - Ready-made playbooks, open source under Apache-2.0
docs:
  - label: Agent actions
    href: /docs/agents/actions/
  - label: AI models
    href: /docs/agents/ai-models/
  - label: Memory and status
    href: /docs/agents/memory/
  - label: Playbooks
    href: /docs/agents/playbooks/
faqs:
  - q: What is an AI marketing agent?
    a: It is software that takes a marketing goal, plans the steps and carries them out with real tools, such as building a lead list, writing a sequence or checking what blocks your outreach. In Outflare the agent works through the same API and limits as a person, and every change it makes is kept with the reason it gave.
  - q: Do I need my own AI key?
    a: For Outflare's built-in agent, yes. Each workspace connects its own Claude, OpenAI, Gemini, Mistral, xAI or DeepSeek key, or a router such as OpenRouter, and the provider bills that account. Outflare never supplies or pays for an AI key. If you run Outflare from Claude, ChatGPT or Cursor over MCP instead, no key is needed in Outflare.
  - q: Can the agent send email or spend money without me?
    a: Only within the rules and limits you set. Every email still passes the policy check, sending and spending wait for you unless a rule lets them run, each agent can have daily limits and spend caps, and changes to mailboxes, sign-ins, API tokens, webhooks, connections and the suppression list always wait for a person.
  - q: Can an agent approve its own work?
    a: No. An agent never approves a change, its own or another agent's. Approval comes from a person who may approve agent changes.
  - q: Is the agent open source?
    a: Yes. Agent actions, playbook runs, send and spend limits and the built-in agent are in the open-source engine (AGPL-3.0) and in Outflare Cloud. Autopilots that keep working toward a target on their own, such as the PR autopilot, are Outflare Cloud features.
related:
  - /product/mcp/
  - /glossary/agentic-marketing/
  - /best/ai-marketing-agents/
  - /solutions/founders/
  - /solutions/marketing-teams/
  - /product/cold-email/
updated: 2026-12-04
order: 10
---

## How the agent works

Every change an agent makes in your workspace is an [agent action](/docs/agents/actions/), whether the agent is Outflare's own running a [playbook](/docs/agents/playbooks/), Claude, ChatGPT or Cursor connected over [MCP](/product/mcp/), or a script with an [API](/docs/api/) token.

1. **Start the work.** Pick a playbook, fill in the blanks, choose a mode and press **Start**, and Outflare's agent carries it out in turns on your own AI model. Or connect your own agent.
2. **What you allowed runs.** Everyday, low-risk changes that stay inside Outflare and can be undone, such as customer records, lists and notes, run under your company's rules. Rules you set for one agent let more run on its own.
3. **The rest waits for you.** Held changes are under **Agents → Waiting for you**, each with the question the agent is asking, its reason and exactly what will run. Approve them one at a time, in a batch, or tick **Always approve** to let changes like it through from then on.
4. **Everything is kept.** **All changes** lists every change your agents made, what ran, what failed and what was refused, and who approved it.

## Three modes for a run

| Mode | What a change does |
| --- | --- |
| Copilot (the default) | Waits for you to approve it, then runs as the agent. |
| Autonomous | Runs within the budget you set. |
| Dry run | Never runs. You see what it would have done. |

Approving a held change runs it through every normal check at that moment: scopes, the [send policy](/docs/concepts/policy-check/), token limits and the audit log. Whatever the rules say, changes to mailboxes, sending servers, senders, sign-ins, API tokens, webhooks, connections, email providers, the suppression list and company context, and one-off emails, wait for a person.

## Limits that hold

- **Daily limits.** A rule runs at most so many changes a day; the rest wait for you.
- **Spend caps.** Daily, monthly and total caps on what an agent's changes spend on your own accounts. Once the next change would pass a cap, it waits for you.
- **Monthly AI limit** for the workspace (US$50 a month by default), plus a limit per tool under [AI usage](/docs/guides/ai-usage/).

We also recommend a key made just for Outflare with a hard spend limit at your AI provider, since that limit holds whatever happens.

## Memory: explain your company once

Agents forget everything when a chat ends. Outflare keeps the business, not the conversation: your company context (what you do, goals, voice and rules), short memories such as "Never mention pricing in a first email", each [brand's](/product/brands/) own context, and your ideal customers. Claude, ChatGPT, Cursor and the built-in agent all read the same context first, with `get_context`.

`get_status` lists everything stopping the workspace, worst first, such as mailboxes that can't sign in, domains with DNS problems or changes waiting for approval, and says whether the agent or a person has to act. See [Memory and status](/docs/agents/memory/).

## Playbooks

A [playbook](/docs/agents/playbooks/) is a ready-made recipe, such as answering interested replies within the hour or getting named in AI answers. Each says what it needs, the steps and API operations it uses, what it will never do and how you'll know it worked. Your workspace shows whether you are **Ready**, need to **Connect first** or **Need data**. **Start** runs it as Outflare's agent, in copilot, autonomous or dry run mode. Playbooks are open source (Apache-2.0), and anyone can add one on GitHub.

## Which model runs it

Connect Claude, OpenAI, Gemini, Mistral, xAI or DeepSeek, or a router (OpenRouter, Vercel AI Gateway or Requesty), and pick the model under **Settings → AI model**. You can choose a cheaper model for routine tasks such as reply labelling and check-ins. See [AI models](/docs/agents/ai-models/).

## What Outflare doesn't do

- It doesn't lend an AI key or include AI credits. Your provider bills your account.
- It doesn't let the agent approve itself, invite people, create API tokens or skip the suppression list.
- The open-source agent works on playbook runs you start and changes you allow. Autopilots that keep working toward a target day after day are [Outflare Cloud](/docs/project/open-source-and-cloud/) features.
