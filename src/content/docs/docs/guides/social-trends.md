---
title: See what is spreading and write your version
description: Post shapes and news spreading among the accounts you learn from, whether each is rising, peaking or fading, and a draft of your own version to post yourself.
sidebar:
  order: 17
---

<span class="pill shipped">Shipped</span> Trends per brand, each with the posts that show it, its stage, and a draft of your own version, in the app, through the API and for agents.

Trends shows what the accounts in your [Library](/docs/guides/social-library/) are doing right now, so you can join in while it still travels. Outflare never posts anything for you: you get a draft, change it and post it yourself.

Choose a [brand](/docs/guides/brands/), then open **Social → Trends**. The page has two parts.

## In the news right now

Something happened, such as an outage, a launch or a big funding round, and several of the accounts you learn from are posting about it. Each row says when it started, how many posts and accounts are on it, and a way to react that tends to travel.

## Post shapes people are copying

A post shape is a way of writing a post that several accounts are using at once, such as "Founders, drop your link". It is the form, not the topic: you fill it with your own words.

Each shape shows when it was first seen, how many posts and accounts use it, and **Against their usual**: how far its posts went compared with what each author usually gets. So a small account's good post counts as much as a big account's.

## Rising, peaking, fading

| Stage | What it means |
| --- | --- |
| Rising | More posts lately than before. A good time to write your version |
| Peaking | About as many posts as before. Still worth it, soon less so |
| Fading | Fewer posts lately. Most people have moved on |

## Fits you?

Each trend says whether it suits your brand: **Yes**, **No**, or **Your call**, with one sentence why. Open the trend to change it. A trend marked **No** offers no draft.

## Write my version

Open a trend, or press **Write my version** on its row. The trend's page shows what it is, how to write it, and the posts that show it.

1. Under **For**, pick one of your own connected X accounts.
2. Add a fact, a number or an angle of your own if you have one.
3. Press **Write my version**.

The draft is written on your own AI model, from the trend and the account's plan in the [Playbook](/docs/guides/social/): its topics, its hard rules and what it isn't comfortable posting. It uses the shape of other people's posts, never their words. **Copy and open X** first checks your text against the brand's writing rules for X (by default, no em dash): text that breaks one stays on the page with what to change.

Change the text until it sounds like you, then press **Copy and open X**. X opens with your text ready, and you post it yourself. The draft is also kept under **Social → Publishing**.

You need an AI model connected under **Connectors**, and one of your own X accounts connected in the Playbook. Until then the page says which one is missing.

## Dismiss a trend

Choose **Dismiss** on a trend you don't want. It moves to **Dismissed**, and it isn't brought back for you. Choose **Bring back** to return it.

## Trend spotter

<span class="pill cloud">Outflare Cloud</span> The trend spotter watches the newest posts of the accounts you learn from through the day, and adds the post shapes and news it finds to this page. It is off until you turn it on with **Turn on** at the top of the page, because each look runs on your own AI model. **Look now** runs one straight away.

Without it, trends are added by a person or an agent.

## For agents and the API

Agents read trends with `list_social_trends` and `get_social_trend`, add one or add posts to one with `save_social_trend`, change or dismiss one with `update_social_trend`, remove one with `delete_social_trend`, and write a draft with `write_social_trend_version`. An agent's draft waits for a person like any other.

In SQL, the tables are `social_trends`, `social_trend_posts` and `social_trend_drafts`.

The API is under `/v1/brands/{brand}/social/trends`.
