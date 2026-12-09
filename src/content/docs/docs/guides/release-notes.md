---
title: Release notes from what shipped
description: See every pull request merged in your repositories with the deploy that took it live, group them into releases, size each release, and get a launch plan for it from your own rules for where releases go.
sidebar:
  order: 17
---

<span class="pill shipped">Shipped</span> Merged pull requests per brand with the deploy that took each live, releases with a size, a stage and a launch plan, in the app, through the API and for agents.

Release notes usually start from memory: someone tries to recall what went out this week. Outflare starts from what was merged. When a brand watches a repository, each merged pull request shows under **Product → Release notes** with the deploy that took it live, and you group them into releases.

Choose a [brand](/docs/guides/brands/), then open **Product → Release notes**.

## Connect your repositories

Connect [GitHub](/docs/integrations/deploys/) and, under **Deploys** on that connection, pick the brand's repositories. This runs on your own GitHub account: Outflare reads through your connection and never pushes code, opens pull requests or changes settings.

A fine-grained token needs read-only access to Pull requests, next to Contents, Deployments and Metadata. If it is missing, the page says so, and deploys are still read.

Outflare reads each pull request's title, description, labels and link. It does not store who wrote it.

## Shipped, not in a release yet

The top of the page lists the merged pull requests that are in no release yet, newest first. Each row shows its repository and number, its labels, when it was merged and whether it is live. A change is live once the first production deploy after its merge has gone out.

Tick the changes that belong together, then:

- **New release from the changes** starts a release with them.
- **No release note needed** sets them aside, for work customers never notice.

A change belongs to one release at most.

## A release

A release is a release note with three more things:

| | |
| --- | --- |
| **Size** | Major (something new worth announcing), Minor (an improvement), Fix (a repair) or Internal (nothing customers notice), with a sentence on why. Anyone who may manage Product can change it. |
| **Stage** | Building until you click **Ready to announce**, then Ready to announce until the note is published, then Announced. |
| **Changes** | The merged pull requests it is made of. The page says when the last of them went live, or that some are not live yet. |
| **Flags** | Breaking (customers must change something) and Security, next to the size. |
| **Launch plan** | What to make for this release and where each piece goes, from your rules below. |

Write the note itself in the editor as before, add the requests and bugs it closes, and publish it when you are ready. Marking a release ready or publishing it sends nothing to anyone.

## Drafts to check

A release an agent wrote says **Drafted for you, check it** in the list and on its page until a person has checked it. Read it, change what you like, then click **I checked it**. Marking it ready to announce or publishing it counts as checking it too. Only a signed-in person can check a draft, never an API token.

Two things come with a draft:

- **Changelog line.** One line for your changelog, next to the note. You can write or change it on any release.
- **Facts check.** Each sentence of the note with the changes that back it. Sentences no shipped change backs come first, so you see what to verify or cut. Change the text and the list clears until the note is checked again.

A draft is never marked ready or published by itself, and it only takes changes that are not in a release yet.

### Outflare drafts them for you

<span class="pill cloud">Outflare Cloud</span>

On Outflare Cloud, **Draft for me** on **Product → Release notes** has Outflare write these drafts itself. It groups the changes that went live into releases, suggests a size for each with a reason, writes the note and its changelog line, and checks every sentence against the changes. **Draft now** runs it straight away, and the switch turns it off for the brand.

When you mark a release **Ready to announce**, it also drafts the pieces of its launch plan: the article, the posts and the email your rules ask for, each written from what the release note says and for its channel's rules. You find each draft under its step.

It runs on your company's own AI model: connect your own key under [AI models](/docs/agents/ai-models/), and it stays off until you do. Nothing is announced for you. Every draft waits for your check, and you can rewrite, resize or delete it.

## Where releases go

Say once what you do when something ships, and every release gets its launch plan from that. Open **Product → Settings** and find **Where releases go**. It starts with defaults you can change freely, and has one Save.

- **Sizes.** Your own word for each of the four sizes, and a sentence on what counts as one.
- **Channels.** Where you publish: your blog, your X account, your changelog, your docs, email to customers, team chat, or a channel of your own. Each has the account it publishes to, the rules anything written for it must follow, and an optional cap per week.
- **Content types.** What you make about a release: an article, a launch post, a changelog line, a customer email, a doc change, or a type of your own.
- **Rules.** Each rule reads: when a release is one of these sizes (any size when none is ticked), or only when it is breaking or about security, make this content for this channel, this many days after it is announced. Below zero is before the announcement. A rule can be switched off.

A channel or content type that a rule uses can't be removed. Switch it off instead and it makes no more steps.

## The launch plan

Once a release has a size or a flag, its page shows the launch plan: one step per rule that matches, earliest first. Each step names the content, the channel with its account and rules, and when it is due. A release with no size and no flag has no plan yet.

Work through the plan by hand. When a piece is published, paste its link and click **Done**; click **Skip** when this release doesn't need it. The list of releases shows how many steps are done or skipped.

Outflare publishes none of the pieces. Changing your rules changes the plan of every release at once, and a step you finished stays on its plan.

### A draft for each step

Each step can hold the draft of its piece. Click **Write a draft** under a step, write it and save it, or let one of your agents propose it. A draft an agent wrote says **Drafted for you, check it**. Once you change it, it is yours, and no agent writes over it.

- **An article** for your blog becomes a draft in [Content](/docs/guides/content/) with **Make it a draft in Content**. You finish and publish it there.
- **A post** for X goes to [Social → Today](/docs/guides/social-today/) with **Add to Social, Today**, for the account you pick. A person posts it by hand from there. Nothing is posted for you.
- **Anything else** you copy with **Copy text**.

A draft for a social network must follow your [rules for social writing](/docs/guides/social-playbook/). One that breaks a rule is refused, with what to write instead. By default that is the long dash on X.

## Doc changes

A release often makes a page of your docs or help centre wrong or incomplete. Under the launch plan, **Doc changes** lists what the release calls for. Each one names the page, shows the passage as it reads now beside how it should read, and says why.

- **Add one** with **Add a doc change**, or let one of your agents suggest it. One an agent wrote says **Suggested for you, check it**.
- **Make the change.** **Copy new text**, change the page where your docs live, then click **Done**. **Edit** rewrites the new text first, and **Set aside** drops a change you don't want. The same passage is not suggested for that release again.
- **A page in Knowledge** takes the new text with **Write it into Knowledge**. It puts the new text where the passage is and keeps the old version, so you can restore it.
- **A knowledge answer** is a step of the launch plan. Its draft is a question and its answer, and **Send to Knowledge for review** puts it in Knowledge's review queue, where a person approves it before anyone is told it.

No page and no answer changes by itself.

### Outflare suggests them for you

<span class="pill cloud">Outflare Cloud</span>

On Outflare Cloud, once you mark a release ready to announce, **Draft for me** also reads the parts of your knowledge the release touches and suggests its doc changes, each quoting the passage as it reads now. It runs on your own AI model, and a person makes every change.

## Roundups

A roundup is one summary of several releases, such as everything you shipped in a week. It is a release note that gathers other releases, so you write, check and publish it the same way.

- **Start one** with **New roundup** on Release notes. It gathers the releases you marked ready or announced in the last 7 days that are in no roundup yet, with one line for each.
- **Change what it covers** under **Releases in this roundup**: add a release, remove one, and click **Write the summary from these releases** to start the text again from the list. A release is in one roundup at a time, and its own page says which.
- **Its launch plan** follows only your rules for roundups. By default that is a roundup for the blog, one for the email to customers and a post on the company's X account. Under [Where releases go](#where-releases-go), a rule set to **Only roundups** applies to them and to nothing else.

Deleting a roundup keeps its releases.

### Outflare drafts a weekly one for you

<span class="pill cloud">Outflare Cloud</span>

On Outflare Cloud, **Draft for me** also writes a roundup of the releases you announced that week, biggest first, for you to check. It runs on your own AI model, says **Drafted for you, check it** like any draft, and nothing is published until you do. Switch only the roundup off with **Weekly roundup** on the same card.

## For agents and the API

Agents list what was merged with `list_product_changes` (the ones waiting: `status: waiting`), put changes in a release with `create_product_release_note` or `update_product_release_note` (`change_ids`, `size`, `size_reason`, `ready`), and set a change aside with `update_product_change`. They read where releases go with `get_product_release_settings`, change it with `replace_product_release_settings`, read a release's `plan` on `get_product_release_note`, set `flags` with `update_product_release_note`, and mark a step with `update_product_release_step`, which publishes nothing. The same calls are in the [API reference](/docs/api/) under Product, and the tables `product_changes`, `product_doc_changes`, `product_release_settings` and `product_release_steps` are in [Query](/docs/guides/query-and-search/).

An agent proposes a whole release with `draft_product_release`: the changes, a size with its reason, the note, the changelog line and the facts check. It becomes a draft to check and needs no approval, because nothing about it is announced until a person checks it. Find the drafts that wait with `list_product_release_notes` and `needs_check: true`. It proposes the draft of one piece of a launch plan with `draft_product_release_step`, which also needs no approval and never writes over a person's draft. It proposes a roundup of releases with `draft_product_roundup` (find the ones in none with `list_product_release_notes` and `in_roundup: false`), which waits for a person in the same way and never takes a release out of another roundup. It suggests a doc change with `suggest_product_doc_change`, quoting the passage as it reads now, lists them with `list_product_doc_changes` and marks one with `update_product_doc_change`. A suggestion changes no page.

An agent's change waits for a person where your approval rules say so.
