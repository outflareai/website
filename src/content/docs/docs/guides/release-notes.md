---
title: Release notes from what shipped
description: See every pull request merged in your repositories with the deploy that took it live, group them into releases, size each release and mark it ready to announce.
sidebar:
  order: 17
---

<span class="pill shipped">Shipped</span> Merged pull requests per brand with the deploy that took each live, releases with a size and a stage, in the app, through the API and for agents.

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

Write the note itself in the editor as before, add the requests and bugs it closes, and publish it when you are ready. Marking a release ready or publishing it sends nothing to anyone.

## For agents and the API

Agents list what was merged with `list_product_changes` (the ones waiting: `status: waiting`), put changes in a release with `create_product_release_note` or `update_product_release_note` (`change_ids`, `size`, `size_reason`, `ready`), and set a change aside with `update_product_change`. The same calls are in the [API reference](/docs/api/) under Product, and the table `product_changes` is in [Query](/docs/guides/query-and-search/).

An agent's change waits for a person where your approval rules say so.
