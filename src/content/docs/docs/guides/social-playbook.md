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
| Whose account it is | A member of your company, or the company itself for a brand's own account. People post by hand. |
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

Press **Stages and rules** to rename a stage, move its limit, change what a good post is, add a stage or remove one. **Use the defaults** puts them back. Every account follows a change at once.

The same page sets what a new plan starts from, for a person's account and for a company account. By default a person's account steers by reach with 20 replies a day and loose topics, and a company account steers by sign-ups with 5 replies a day and strict topics.

## Kinds of post, and the mix

Each brand keeps a list of the kinds of post its accounts write: by default an insight, a story, numbers, a how-to, a question, humor, a launch and proof from a customer. Each kind has a weight from 0 to 100 for a person's account and for a company account, which says how much of it that kind of account posts. They are weights, so they need not add up to 100.

Change the list under **Stages and rules**. An empty list goes back to the defaults.

An account follows the brand's mix for its kind until you set its own under **Mix of posts** on the account's page. Clearing it goes back to the brand's mix. An agent that drafts for the account reads the mix, so a week of ideas is not all one kind.

## Rules for writing

Each brand keeps a list of rules for the text of its posts and replies: a word, a character or a pattern that is **Not allowed**, or allowed only once a person confirms it, with why and what to write instead. A rule counts for every network or only the ones you name.

The defaults keep the em dash, and a spaced en dash standing in for one, out of posts on X, because they make a post read as machine-written. Change the list under **Stages and rules**. An empty list means no rules. The brand's [wording rules](/docs/guides/content/) for all its content count for social text too.

Outflare checks a text against the rules itself, with no AI and at no cost. Whatever writes for a network, a person or an agent, runs the check and rewrites until it passes. A post that breaks a Not allowed rule cannot be approved. A post you ask the AI to draft is given the rules, and a draft that still breaks one is kept with the rule it broke for you to fix. **Try a text** on the same page checks any text you paste.

## Sign in more X accounts

Your company adds its X app once under **Connectors**. After that each person signs in to their own X account with **Sign in an X account** on the Playbook, and every account gets a connection of its own. X shows the account your browser is signed in to, so switch accounts on X first to add a different one.

## Profile check

Open an account on the Playbook to see what someone who opens its profile finds: a bio that says something, a link, the company named, a pinned post and a banner. A company account's link should go to the brand's website.

Each part is **Good**, **To fix** with what to do, or **Not read** when the last read of the account could not see it. A signed-in X account shows its bio, link and pinned post. A public page shows only what it plainly shows.

When one of the account's own posts did far better than its usual and is not the pinned one, the check names it as a better post to pin.

Outflare changes nothing on the network. The person makes the change on their profile.

## Whose numbers are read

The **Numbers** column says how an account is read. **Signed in** means the account is connected through the channel's own connection under **Connectors**, so every post's numbers are read. **Public page only** means Outflare reads the public profile through your own page reading connection, which shows followers and the latest few posts.

## For agents and the API

An agent that drafts for an account reads its plan first: `get_social_growth_plan`, or `list_social_growth_plans` for all of them. `get_social_growth_settings` gives the brand's stages, kinds of post and starting points. `update_social_growth_plan` and `update_social_growth_settings` change them.

Before an agent hands over a draft it runs `check_social_text` with the text and the channel it is for. The answer says whether it passed, and for each finding the rule, the words that broke it, why and what to write instead. Over the API that is `POST /v1/brands/{brand}/social/text-checks`.

`list_social_profile_checks` gives the profile check for every account or one (`GET /v1/brands/{brand}/social/profile-checks`).

In SQL, the tables are `social_growth_plans`, `social_growth_settings` and `social_account_profiles`.
