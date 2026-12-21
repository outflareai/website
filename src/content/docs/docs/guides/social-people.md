---
title: See who is worth talking to
description: Everyone who replies to your posts or mentions you, sorted by the kind of person they are, with why, what they did and where they stand. You decide who to talk to, and nothing is sent for you.
sidebar:
  order: 17
---

<span class="pill shipped">Shipped</span> The list of people, your own kinds of people and the tools for agents, in the app and through the API. Sorting people for you on a click is <span class="pill cloud">Outflare Cloud</span>.

Most of the people who can help an account grow already wrote to it. People answers one question: of everyone who replied to you or mentioned you, who should you talk to, and why?

Choose a [brand](/docs/guides/brands/), then open **X → People**. Nothing on this page replies to, messages or follows anyone. Every reply and message is a draft that you approve and send yourself.

## What you need

- Your accounts on the **X → Playbook** page, so Outflare knows which accounts are yours.
- Reading turned on: on **X → Today**, **Reply**, **What to read**, switch on reading replies to and mentions of your accounts. People are listed from what is read, so the page is empty until then.

## The list

Each row is one person who wrote to the account in the last 90 days.

| Column | What it shows |
| --- | --- |
| **Person** | Their name, handle and followers, and their public profile text when Outflare knows it. The name opens their profile. |
| **Why talk to them** | The kind of person they are, and one line on why. |
| **What they did** | How often they replied to you and mentioned you, and the last thing they wrote, with a link to it. |
| **Status** | **New**, **Talking** once you answered or messaged them, or **In your CRM** once they have a customer record. |

The filters above the list show how many people there are of each kind. **Worth talking to**, the view the page opens on, keeps the kinds you marked as worth it. **Not sorted yet** shows the people nobody gave a kind, and **Everyone** shows all of them.

## What you can do from a row

- **Draft a reply** opens the last thing they wrote on [Today](/docs/guides/social-today/), where you write or draft the answer, approve it and post it.
- **Draft a message** opens Today's **Message these**, for people who wrote to you more than once. You send each message yourself.
- **More → Follow on X** opens their follow page. You press Follow there.
- **More → Add to your CRM** makes a customer record for them with their handle, and the status becomes **In your CRM**.
- **More → Change the kind** picks another kind. A kind you pick yourself stays: nothing sorts that person again.
- **More → Not worth it** leaves them out of the list. **People you left out**, under the list, brings them back.

## Your own kinds of people

**Kinds of people** opens the list of kinds. Each has a name, a sentence on who belongs there, and a box that says whether the kind is worth talking to. Outflare starts you with four: Could buy from you, Partner or supplier, Builder worth knowing, and Everyone else. Change them to fit your business, add your own, and order them as the page should show them. When you remove a kind, its people go back to not sorted.

## Sorted for you

<span class="pill cloud">Outflare Cloud</span> When people are not sorted yet, **Sort them for me** reads each person's public profile and what they wrote to you, and says which of your kinds they are and why. It runs on your own AI model, so the brand needs one connected under **AI model**. You can change any kind afterwards, and a kind you picked by hand is never replaced.

Elsewhere, you pick each kind under **More**, or an agent sorts them.

## For agents

`list_social_people` lists the people for one of the brand's accounts, with their kind, why and status. `sort_social_person` sets a kind and why. An agent cannot change a kind a person picked, leave someone out or link a customer record. The API is `GET` and `POST /v1/brands/{brand}/social/people`, and the kinds are `people_kinds` in the brand's growth settings.
