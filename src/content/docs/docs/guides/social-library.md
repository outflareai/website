---
title: Learn from other accounts' posts
description: Keep a list of people and companies to learn from, read their public posts every day, and see which posts did far better than usual for their author.
sidebar:
  order: 16
---

<span class="pill shipped">Shipped</span> A list of accounts to learn from per brand, their posts on X with numbers, and a rating for each post, in the app, through the API and for agents.

The Library shows what works on social channels for accounts like yours. You keep a list of people and companies whose posts you want to study, Outflare reads their public posts once a day, and each post is rated against what is usual for its own author. So a small account's good post counts as much as a big account's.

Choose a [brand](/docs/guides/brands/), then open **X → Library**. Its views are **Posts**, **Saved posts**, **What changed**, **Accounts to learn from**, **Suggested** and **Rejected**.

## Add accounts

Press **Add accounts** and paste handles or profile links, one per line, many at once. A bare handle such as `@northpeak` is read as an X account. Give them a label, such as "Founders", to group your list; you can change it later.

An address that isn't a profile stays in the box so you can fix it. An account already on your list is skipped.

## Suggested accounts

The accounts on your list name other people in their posts: a mention, a reply, a quote with the author's handle. **Suggested** lists the profiles they name that aren't on your list yet, the ones named by most accounts first, with who named them.

Each row shows the account's picture, name and handle, its bio, and how many followers it has. The handle is a link that opens the profile on X in a new tab. Outflare reads suggested profiles a few at a time through your web data connection, so a new suggestion shows "Not read yet" until its first read.

**Whose** says whether the account is a brand's or a person's, and for a person their role and company when it is known, such as "Founder of Acme". To correct it, open the row's menu and pick **It's a brand's account**, **It's a person's account** or **Change role and company**. What your team sets always wins, and it carries over when you add the account to your list.

Press **Add** to put one on your list. It is marked as a suggestion, with why it was suggested. Press **No thanks** to keep it from being suggested again.

Suggestions come from the posts Outflare already keeps, so they cost no extra reads.

### Have the best ones added every day

<span class="pill cloud">Outflare Cloud</span> Turn on **Add them for me** on the Suggested view, and Outflare adds the best suggestions to your list once a day by itself. Each account it adds carries the label "Found by Outflare" and why it was picked, and you can remove or reject it like any other.

You choose how many it may add a day and how big an account may be. A person's account it added that turns out bigger than your line is rejected at the next run. A company's account stays on your list whatever its size, because brands can be big. Accounts you added yourself are never touched. It also fills in **Whose** for suggestions your team hasn't marked, from each account's name and bio, using your brand's own AI connection.

To tell people's accounts from companies', Outflare asks your own AI provider, on your own [AI connection](/docs/agents/ai-models/), and the account shows the answer in its **Whose** column. Without an AI connection, a big account nobody has marked stays on your list. You can mark any account yourself (see below), and what you set always wins.

It is off until you turn it on, because each account on your list is one more read a day through your own page reading connection.

It also finds the X accounts of your [tracked competitors](/docs/guides/competitors/) that have none yet. When a competitor's home page links its X account, it follows that one. Otherwise it searches the web for it on your own search connection, which counts toward that connection's budget, and follows an account only when the results name the competitor. Found accounts are followed on the competitor itself, so their posts show here with the Competitor tag and on the competitor's page. An account it found that can never be read is unfollowed again after a few days. Set **Competitors searched a day** on the card (0 turns this off).

If most of your accounts can't be read because your page reading connection answers with an error, a warning at the top of the Library says so, with a link to the connection. Each account that can't be read says why.

## Reject accounts

An account that is too big or too far from your brand teaches you little. Reject it from its menu, or tick several rows on **Accounts to learn from** and reject them at once.

A rejected account leaves your list, is never suggested again and is skipped whenever anyone adds it, by hand, through the API or from the suggestions. Saying **No thanks** to a suggestion is the same rejection.

**Rejected** lists them. From there you put one back on your list or allow it again.

## Mark a person's or a company's account

The **Whose** column on **Accounts to learn from** says whether an account is a person's or a company's, and who said so (your team, or Outflare's AI). To change it, open the row's menu and choose **It's a company's account** or **It's a person's account**. An agent never changes what your team set.

## Whose account reads them

Outflare reads these profiles through your own page reading connection, the same one that reads your brand's public profiles. Until you connect one under **Connectors**, nothing is read, and the page says so.

Each account is read once a day. A long list is read at a steady pace over the day, and a very long one is read faster so every account still gets its daily read. When a read fails, for example because the site showed a bot check or said the page is not there, the account says why and Outflare tries again the same day.

## What is kept

On X, a public profile page shows the pinned post and the latest few, with replies, reposts, likes, bookmarks and views. Outflare keeps those posts and a reading of their numbers each day, so you can see how a post grew. Two limits come from the public page: a long post can be cut short, and quotes aren't shown.

Other channels give followers only.

Your tracked [competitors'](/docs/guides/competitors/) posts on X show up in the Library too.

## Why a post worked

Open a post and write down what made it work, under **Why it worked** on its page: its kind of post, its opening line and why it stops a reader, what the post is for, its tone, its style, why people believed it, what to reuse in your own posts, and a note in your own words. A post has one note per brand. People and agents both write them.

The kinds of post are your brand's own list, set in the [Playbook](/docs/guides/social-playbook/#kinds-of-post-and-the-mix), so what you learn from and what you write share one list. The **Posts** view shows each post's kind and filters by it.

## Saved posts

**Save this post** marks a post to learn from, and **Saved posts** lists them.

**Save a post by its link** adds a post you saw anywhere on X or LinkedIn, also one by an account that is not on your list. Paste its link and, if you like, its text and why it worked. When the post is already in the Library, the link saves that post. A post saved by its link that Outflare has not read has no numbers.

An agent that drafts a post for you reads the saved posts first and reuses what they teach, in the account's own words. It never copies a post.

## What changed

**What changed** compares this week with the week before for every account on your list: followers, how often it posted, its views, how many posts did well above its usual, and its best post. Sort by who gained most or whose post did best, and open an account or its best post from the row.

Use it once a week to spot who changed something that worked, such as posting twice as often or a new kind of opening.

## How a post is rated

Every post shows **Against their usual**: how many times its author's usual post it reached. The usual post is the middle one of the author's last half year, by views, or by likes when the page shows no views.

| How it did | What it means |
| --- | --- |
| Breakout | Ten times the author's usual, or more |
| Hit | Three times the author's usual, or more |
| Usual | About what the author usually gets |
| Quiet | Under half of what the author usually gets |

These lines are the defaults. To move them for a brand, choose **Change how posts are rated** above the posts. Every post follows the new lines at once.

An author needs three posts before its posts are rated. A post younger than a day is only rated when it is already a hit, because its numbers are still growing.

Filter by who wrote it (your list, competitors, or one label), how it did and the period. Open a post to read it in full, with its numbers and every reading.

Your own social numbers, under **Social → Accounts**, leave these accounts out.

## For agents and the API

Agents use `list_social_watched_posts` to see what works before they draft, for example sorted by `times_usual` or filtered to `verdict: breakout`, and `get_social_watched_post` for one post with its readings. They read and change the list with `list_social_watch_accounts`, `add_social_watch_accounts`, `update_social_watch_account` and `remove_social_watch_account`. Each account carries `owner_kind` (`person`, `company` or null) and `owner_kind_source` (`person` for your team, or `agent`); set it with `update_social_watch_account`.

For suggestions and rejections they use `list_social_watch_suggestions`, `dismiss_social_watch_suggestions`, `list_social_watch_dismissals` and `restore_social_watch_suggestion`, and add a suggestion with `add_social_watch_accounts` (`source: suggestion` and a `reason`). Each suggestion carries `name`, `bio`, `avatar_url`, `followers`, `read_at`, `owner_kind`, `owner_role` and `owner_kind_source`; set whose it is with `update_social_watch_suggestion` (`PATCH /v1/brands/{brand}/social/watch-suggestions/{handle}`).

They read and write the notes on why a post worked with `list_social_post_notes`, `get_social_post_note`, `save_social_post_note` (name the post by its id or its link), `update_social_post_note` and `delete_social_post_note`. `list_social_watched_posts` carries each post's note and filters by `saved`, `post_type` and `noted`.

`list_social_watch_changes` gives the week against the week before for each account (`GET /v1/brands/{brand}/social/watch-changes`).

They read and move the rating lines with `get_social_rating_settings` and `update_social_rating_settings`.

In SQL, the tables are `social_watch_accounts`, `social_watched_posts` and `social_rating_settings`.

The API is under `/v1/brands/{brand}/social/watch-accounts` and `/v1/brands/{brand}/social/watched-posts`.
