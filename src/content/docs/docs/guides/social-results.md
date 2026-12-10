---
title: See how your own posts did
description: Compare each of your posts at the same age against what is usual for its account, follow views through to sign-ups, run tests that change one thing, and keep what you learned each week.
sidebar:
  order: 18
---

<span class="pill shipped">Shipped</span> Results for your own posts on X and LinkedIn, tests and weekly learnings, in the app, through the API and for agents. Weekly learnings written for you are <span class="pill cloud">Outflare Cloud</span>.

Results answers one question: what should we post more of? It judges every post fairly. A post is compared at the same age as the others, against what is usual for its own account, and against accounts of about the same size. An account with a few hundred followers is never marked down for small numbers.

Choose a [brand](/docs/guides/brands/), then open **X → Results**. Nothing on this page posts.

Results covers your own accounts on X and LinkedIn, one network at a time. When the brand has accounts on both, a **Network** picker chooses which posts, numbers and funnel the page shows.

## What you need

- Your accounts on the **X → Playbook** page, so Outflare knows which accounts are yours.
- For profile visits and link clicks, the account signed in under **Connectors**. X gives those numbers only to the account's owner. Without a sign-in you still get views, replies and the rest from the public page.
- For visits and sign-ups, [website tracking](/docs/guides/website-tracking/) on your site, and a sign-up event.

Outflare reads the accounts in the Playbook every few hours, so a post's numbers are known at one day, two days and a week old.

## Over time

The first card shows how the account is growing over the period you picked:

- **The core numbers**: new followers, views, replies received, profile visits and link clicks. Profile visits and link clicks come from the network for an account you signed in with, so they are empty for an account that is only read from its public page.
- **Day by day**: new followers each day beside the views and interactions of that day's posts, with every post marked on its day. Hover a mark to see the post.
- **Which posts**: the posts with the most views, each with its replies, profile visits, link clicks and the followers that came on its day.

**Site visits** beside a post is exact: the visits to your site through that post's own tagged link. It shows for a post made from [Today](/docs/guides/social-today/) whose text links to your site, and a dash for any other post.

The network does not say which post a follower came from. So "new followers that day" is the day's number, never the post's: read it as a hint, strongest on a day with one post.

## The same age, the account's usual, its size

Pick **Compared at** on top: 1 day, 2 days (the default) or 7 days old. Each post then shows:

- **Views at that age.** Worked out from the readings on either side of that age. A post that is too young, or was not read near that age, shows no number instead of a guess.
- **Vs usual.** Those views divided by what the same account's earlier posts usually had at the same age, over the last 90 days. 2× means twice the usual. It shows once the account has three earlier posts to compare with.
- **For our size.** Where the post sits among posts by accounts with about as many followers, from your [list to learn from](/docs/guides/social-library/) and your competitors: **Top 10%**, **Typical** or **Below typical**. With too few such posts it says so; add accounts of your size to the list.

Pick **Replies to others** at the top to see the replies your own accounts posted under other people's posts. Each reply is compared with the same account's earlier replies at the same age. Replies are kept apart from posts, so a reply never lowers what is usual for a post, and they have no "for our size" rating. On X, reading replies uses your own X connection's post reads, as reading posts does.

## From a view to a sign-up

The top of the page follows the period you picked: views, profile visits, visits to your site that came from X, and sign-ups whose first visit came from X, each as a share of the step before, with the period before for comparison. Posts, new followers and link clicks are beside it.

Visits and sign-ups are counted for the whole brand, since a visit from X can't be tied to one account.

## How results are judged

The numbers above are the defaults. Each brand can change them under **How results are judged**:

- how many days back "usual" looks, and how many earlier posts it needs;
- how close in followers an account must be to count as your size, and how many such posts the comparison needs;
- the goal the last step counts. Sign-ups are the default; pick any event your brand records, such as a first payment, and the [attribution model](/docs/guides/attribution/) that decides which visit gets the credit.

## Tests

A test changes one thing and keeps the rest the same: where the link goes, a thread or one long post, a video or an image.

1. Press **New test**. Say what changes, what side A and side B are, what decides it (views, profile visits, link clicks or replies) and how many posts each side needs.
2. Post as usual. On **Our posts**, press **Add to test** on each post and choose its side.
3. The test shows which side leads at two days old. For views it compares each post against its own account's usual, so two accounts of different sizes can share a test. Once both sides have enough posts, the result is ready to call.
4. Press **End** and choose **Keep A**, **Keep B** or **Keep neither**.

## What we learned

One entry a week: what worked, what did not, and suggested changes. A suggested change to an account's playbook shows **Yes** and **No**. **Yes** makes the change; **No** leaves the playbook as it is. A suggested test starts when you press **Start test**.

Your own agent can write the week through MCP (`save_social_learning`). A playbook change it makes waits for your approval like any other [agent action](/docs/agents/actions/).

### Weekly learnings, written for you

<span class="pill cloud">Outflare Cloud</span> Each week Outflare reads the week's posts on X and LinkedIn and writes the entry for you: what worked, what did not, and the playbook changes and tests it suggests. Every change waits for your yes, and nothing is ever posted. A week can also say what changed at the [accounts you learn from](/docs/guides/social-library/#what-changed). The few patterns that should outlast the week are kept with the brand's findings, with their evidence, so every agent working for the brand starts from them.

It runs on your company's own [AI model](/docs/agents/ai-models/), connected with your own key, and its calls count against your [AI limits](/docs/guides/ai-usage/). Outflare never pays for the AI or lends you a key. Until you connect one, nothing is read and the page says so. Turn it off with the **Weekly** switch, or press **Read now** to read the last seven days straight away.

## For agents and the API

- MCP: `get_social_results`, `list_social_tests`, `get_social_test`, `create_social_test`, `update_social_test`, `add_social_test_post`, `remove_social_test_post`, `list_social_learnings` and `save_social_learning`.
- API: `GET /v1/brands/{brand}/social/results`, `/social/tests` and `/social/learnings`. Reading needs the `social.read` scope; changes need `social.manage`.
- SQL: `social_post_tests`, `social_post_test_posts` and `social_learnings`.
