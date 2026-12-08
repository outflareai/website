---
title: Set a growth plan for each social account
description: Give each of your own social accounts a plan, with whose it is, what it steers by, how the person writes and what they are comfortable posting, on growth stages that fit its size.
sidebar:
  order: 17
---

<span class="pill shipped">Shipped</span> A growth plan per account and growth stages per brand, in the app, through the API and for agents.

The Playbook says how each of your own social accounts should grow. A company account and a founder's own account are not the same: they steer by different numbers, write differently and are at different sizes. So each account gets its own plan, and each is judged for its own size.

Choose a [brand](/docs/guides/brands/), then open **Social → Playbook**. The table lists the brand's own accounts with their stage, goal and daily rhythm. Accounts you only [learn from](/docs/guides/social-library/) and your competitors' accounts are not listed.

Nothing on this page posts. A plan is what people and agents read before they write.

## What a plan says

Open an account to set its plan, then press **Save**.

| Part | What you set |
| --- | --- |
| Whose account it is | A member of your company. They post by hand. |
| Steer by | The one number the account tries to move: reach, replies and likes, profile visits, link clicks or sign-ups. |
| Rhythm | Posts a day and replies a day. |
| Topics | What the account writes about, and whether anything near those topics is fine (loose) or only they are (strict). |
| Match this style | How closely full posts should read like the person's own: closely, loosely or off. |
| Hard rules | Things a post for this account never does, in your own words. |
| Comfortable posting | **Yes**, **No** or **Ask me** for each kind of post, such as all lower case, jokes about industry news, strong opinions or sharing numbers. |

**Ask me** means the idea may be suggested, marked so the person decides each time. A kind of post with no answer counts as **Ask me**.

Until someone saves a plan, an account follows the brand's starting points and the table shows **Defaults**.

## Stages: judged for its own size

Every account sits in a growth stage, read from its followers. A stage says what to work on at that size and how many views make a good post there. An account with a few hundred followers is never held to a big account's numbers.

The defaults are three stages:

| Stage | Followers | Work on |
| --- | --- | --- |
| Get seen | Up to 5,000 | Reply every day, join trends early, post specific numbers |
| Own a topic | Up to 25,000 | Series and data stories on one topic |
| Turn reach into customers | Above | Launches, video and offers |

Press **Stages and starting points** to rename a stage, move its limit, change what a good post is, add a stage or remove one. **Use the defaults** puts them back. Every account follows a change at once.

The same page sets what a new plan starts from, for a person's account and for a company account. By default a person's account steers by reach with 20 replies a day and loose topics, and a company account steers by sign-ups with 5 replies a day and strict topics.

## Whose numbers are read

The **Numbers** column says how an account is read. **Signed in** means the account is connected through the channel's own connection under **Connectors**, so every post's numbers are read. **Public page only** means Outflare reads the public profile through your own page reading connection, which shows followers and the latest few posts.

## For agents and the API

An agent that drafts for an account reads its plan first: `get_social_growth_plan`, or `list_social_growth_plans` for all of them. `get_social_growth_settings` gives the brand's stages, kinds of post and starting points. `update_social_growth_plan` and `update_social_growth_settings` change them.

In SQL, the tables are `social_growth_plans` and `social_growth_settings`.
