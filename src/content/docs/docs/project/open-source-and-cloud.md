---
title: Open source and Cloud
description: What runs in the open-source engine, what Outflare Cloud adds, and how to tell which is which in these docs.
---

Outflare comes two ways: the open-source engine you run yourself, and Outflare Cloud, the hosted app at [app.outflare.ai](https://app.outflare.ai/). Both run the same engine.

## The line

**Tools are open source. Agents that keep working for you are Cloud.**

If a person does it or measures it, it's in the open-source engine. If it decides what to do next and acts on it, again and again, toward a target you set, it's in Outflare Cloud. Enterprise controls, the managed version of heavy work at large scale, and running the service itself are Cloud too. The full decision is [ADR 11](https://github.com/outflareai/outflare/blob/main/docs/adr/0011-open-core-line.md).

Two promises come with it:

- **Nothing moves back.** A feature in the open-source engine never becomes paid.
- **Bring your own keys, everywhere.** Neither the open-source engine nor Cloud lends you an API key or pays for your AI or data. Each company connects its own accounts, and you pay those providers directly. See [Connectors](/docs/integrations/connectors/).

## What you get

| | Open source | Outflare Cloud |
| --- | --- | --- |
| Every module in these docs: analytics, SEO, inbox, leads and lists, email campaigns, lifecycle email, social, customer records, outcomes and cost | Yes | Yes |
| [Agent actions](/docs/agents/actions/): approvals, limits and spend caps for every agent, and the built-in agent that runs playbooks | Yes | Yes |
| Teams, custom roles and brands | Yes | Yes |
| The API, SDKs, MCP server, CLI and every connector | Yes | Yes |
| Your data in your own Postgres | Yes | Hosted for you |
| Hosting and upgrades | You run them | Done for you |
| Sign up in the browser, nothing to install | | Yes |
| [Brand agent](/docs/agents/brand-agent/): one agent per brand that keeps working toward the objectives you set, with every change going through your approvals | | Yes |
| [PR autopilot](/docs/guides/pr-autopilot/): reactive PR for a brand every morning, with each quote, release and pitch approved by you | | Yes |
| [Move a brand](/docs/guides/brands/#move-a-brand-to-another-company) to a new company or another one you own, with all its data and history | | Yes |
| [Outreach mailboxes](/docs/guides/outreach-mailboxes/): Google or Microsoft mailboxes for cold outreach, ordered and renewed from your balance, with domain DNS and sign-in details | | Yes |
| [Lead finder](/docs/guides/lead-finder/): companies that fit your ideal customer profile, the people to contact there, into your CRM and campaigns | | Yes |
| [Support assistant Auto](/docs/guides/support-assistant/#auto): it answers customers' chats and emails on its own when every check passes, signed as an AI assistant (drafting is open source) | | Yes |
| [Paid ads Autopilot](/docs/integrations/paid-media/#paid-ads-autopilot): the brand agent applies the paid ads savings you allow (lower budgets, pauses, negative keywords) on its own, up to a daily limit; suggestions, tests and new ads are open source | | Yes |
| [Weekly social learnings](/docs/guides/social-results/#weekly-learnings-written-for-you): each week your own posts are read and what worked, what did not and what to change is written for you, with every playbook change waiting for your yes (results, tests and writing the week yourself are open source) | | Yes |
| [Morning ideas for social](/docs/guides/social-today/#fill-the-page-every-morning): the Today page filled every morning for each of your own X and LinkedIn accounts, drafts written or rewritten from your feedback on a click, launch pieces drafted for each account, and answer drafts through the day within the limits you set, on your own AI model (the page, launches, the limits, your own ideas and approvals are open source) | | Yes |
| [People sorted for you](/docs/guides/social-people/#sorted-for-you): everyone who wrote to your account sorted into your own kinds of people, each with a reason, on a click (the list, your kinds and sorting by hand or by an agent are open source) | | Yes |
| [Show your tool replies](/docs/guides/social-today/#show-your-tool): finding posts on X that invite people to share what they build, learning which accounts ask every week, and drafting a reply for each of your accounts from what it shares, on your own AI model (the list, the form, checks you add and your approvals are open source) | | Yes |
| [Daily account finder](/docs/guides/social-library/#have-the-best-ones-added-every-day): the best suggested accounts added to your list to learn from every day, within the size and number you set (suggestions, adding and rejecting by hand are open source) | | Yes |
| [Release drafts](/docs/guides/release-notes/#outflare-drafts-them-for-you): releases drafted from the changes that went live, each with a suggested size, a changelog line and a facts check, then the pieces of its launch plan and its doc changes, and a weekly roundup of what you announced, on your own AI model (releases, roundups, launch plans, doc changes, drafts from your own agents and the check are open source) | | Yes |
| [Changes for a draft's score](/docs/guides/content/#changes-written-for-you): the changes that would raise a draft's score written for you and shown in the draft, each for you to approve or reject, and a new page started from one sentence, on your own AI model (the score, the ranking pages it is measured against and scoring through the API are open source) | | Yes |
| [Researched content rules](/docs/guides/content/#researched-rules-kept-current): rules from our own research added to your content rules, each with its source, checked against that source every day and marked when it changes (the rules list, the documented starting rules and your own rules are open source) | | Yes |
| Price | Free ([AGPL-3.0](/docs/project/license/)) | Free during early access |

Everything else these docs describe runs in both. Each Cloud-only feature has its own page, marked as below, and a row in this table.

## Coming to Cloud

These are on the way, and run only in Outflare Cloud:

- **More autopilots:** agents that keep working toward a target you set, like the [PR autopilot](/docs/guides/pr-autopilot/).
- **Enterprise controls:** single sign-on, SCIM, audit log export and approvals across teams.
- **Heavy work at scale:** AI visibility across many models, large site crawls and session replay.

Self-hosted and Cloud are both free for now; see [Pricing](/pricing/).

## How these docs mark Cloud-only features

A page for a feature that runs only in Outflare Cloud:

- has a **Cloud** badge next to its name in the sidebar;
- starts with <span class="pill cloud">Outflare Cloud</span>;
- says what the feature does for you and where to find it in the app.

## Which should I use?

- **Self-host** when your data must stay on your own servers, you want to read or change the code, or you already run Postgres and containers. Start with the [quickstart](/docs/quickstart/).
- **Use Outflare Cloud** when you'd rather not run servers. [Sign up](https://app.outflare.ai/signup) and connect your first tools in a few minutes.

Both serve the same API, so your scripts, agents and MCP setups work against either. [Pricing](/pricing/) has what each costs.
