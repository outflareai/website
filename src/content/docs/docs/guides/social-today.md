---
title: Decide what to post today
description: One page per person for the day, for each of your own social accounts. Ideas to start a post from, posts worth replying to, replies to answer, and your progress, with every draft waiting for your yes.
sidebar:
  order: 16
---

<span class="pill shipped">Shipped</span> A page for the day per account, with ideas, posts worth replying to and progress, in the app, through the API and for agents.

Today is where one person runs one account for the day. It shows a few ideas to start a post from, other people's posts worth a reply, and how the account is doing against its plan. You approve an idea, reject it or say what should change, and you post it yourself.

Choose a [brand](/docs/guides/brands/), then open **X → Today**. The **X** item in the menu holds everything for growing an account: Today, Results, Library, Trends and Playbook. Accounts, slideshows and mentions stay under **Social**. When an account's plan names you as its person, that account opens first. Pick another with the account picker.

## Nothing is posted for you

Outflare never posts, replies, likes or follows from this page by itself. Every idea and every draft waits until a person says yes, and that person posts it on the channel by hand. Accounts that reply automatically end up on block lists, so this is the rule. The one exception is [Post answers for me](#post-answers-for-me), which is off until you turn it on yourself and only answers people who wrote to you first. A reply under someone else's post can also go out through [a browser you signed in](#post-a-reply-through-your-own-browser), and only after you approved that one reply.

Text for X never carries a long dash (the em dash or the en dash), which reads as machine writing. Outflare refuses to save an idea that has one, whoever wrote it. Use a comma, a full stop or a new line.

## Your progress

Four numbers at the top, judged for your own size and never against bigger accounts:

- **Post today**: posts made today against your plan, and this week's count.
- **Replies today**: replies done today against your plan.
- **Followers**: where you are on the way to the end of your growth stage.
- **Views this week**: against the week before, beside the goal the account steers by.

The plan, the goal and the stages are set on the account's plan in the Playbook.

Under the numbers the page says when your posts and replies were last read from the network. Something you posted since counts after the next read. **Read my posts now** reads the account straight away, and marking an idea as posted starts a read too, so the post and its numbers show sooner.

The page opens on the account in the address, then on the account whose plan names you, then on the one you looked at last in this browser.

## Pick your post

Ideas for the day, the most urgent first. An idea is a starting point, not a finished post:

- the kind of post and why today;
- the idea in one line and the angle to take;
- facts you can use;
- one way to open, shown as it will look on the account's network, with a character count against that network's limit;
- why it fits the account, and a post from the [Library](/docs/guides/social-library/) it is modelled on;
- what a good result is at your size, beside what your posts usually get.

An idea is one view. The post as it will look sits on top with its buttons, and the angle, the facts and the reasons sit below it. Until the full post is written, the opening stands in its place.

Then choose:

| Button | What it does |
| --- | --- |
| **Approve** | Marks the draft as yours to post. It posts nothing. |
| **Copy and open X** | Copies the text and opens X with it filled in. You press Post there. On a LinkedIn account the button opens LinkedIn. When your text links to your own site, the copy carries that link with a tag for this one post, so [Results](/docs/guides/social-results/) can show the visits it sent. Your saved text stays as you wrote it. |
| **Edit** | Change the words yourself, then Save. |
| **Reject** | Takes the idea off the list. It stays under **Rejected**, where you can put it back. |
| **I posted this** | Paste the link to your post (optional) and mark it posted. It counts toward the day. |

**Add an idea** adds one of your own. Agents add ideas with `add_social_ideas`.

## LinkedIn accounts

Today works the same way for your own LinkedIn profile and the company pages you administer, once you [connect LinkedIn](/docs/guides/social/#connect-linkedin). The page uses LinkedIn's name, its post length and its links. Outflare reads nobody else's posts on LinkedIn, so **Answer these** shows for X accounts only, and **Reply to these** lists only LinkedIn posts you added to the Library yourself.

## Reply to these

Recent posts by the accounts you learn from and your competitors, from accounts at least as big as yours, with the ones doing best against their author's usual first. A short, useful reply under a bigger account puts a small one in front of its readers.

Click a row to open it on a page of its own: their whole post and its numbers on one side, your reply in a large box on the other, with the same buttons. The **Answer these** rows open the same way.

For a post on X, the page also shows **The rest of their thread**, the posts the author added under it, and **What people are saying under it**, a few of the replies other people already left. Outflare reads them once from the post's public page, through your own page reading connection, so you answer the whole thread and don't repeat what has been said. **Read the thread and replies** reads the page now, and **Read it again** reads it later. Until you connect a page reading connection under **Connectors**, nothing is read, and the page says so.

**Reply on X** opens the post, with the draft copied when there is one. Press **Done** when you have replied, or **Reject** to drop it.

You don't have to press Done. For an account in your Playbook that is signed in, Outflare reads its replies as well as its posts. When it sees a reply under that post, from any of your brand's own accounts, it marks the idea done and keeps the reply's link. You can also paste the link yourself on the reply's page. The idea then shows what the reply got so far, and the reply is listed under [Results](/docs/guides/social-results/), **Replies to others**.

### Post a reply through your own browser

Under someone else's post, X takes a reply from an app only when that post's author mentioned or quoted your account. Every other reply has to come from a person in a browser. So an X account can have a browser of its own, which you sign in once and which then posts the replies you approve.

It runs on your own connection: the Geonode connector with an Interact key, which keeps browser profiles. Until that is connected under **Connectors**, the card says which connection to add and nothing else happens.

1. Above **Reply to these**, the **Browser for replies** card has **Connect a browser**. Press it and a browser starts at your connection on X's sign-in page.
2. **Open the browser** shows it live in a new tab. Sign in there as the account, as you would at home, with your two-step code if you use one. Outflare never sees, asks for or stores the password or the cookies. They stay with your connection.
3. Back on Today, press **I signed in, check it**. Outflare looks whether the browser shows the account, then closes it so your connection keeps the sign-in.

Once the browser is signed in, a reply's page has **Approve and post for me**. It approves that draft as you and hands it to the browser, which opens the post, types the reply at a person's pace and presses Reply. The page then shows the link to your reply and the idea is done. Each reply needs its own approval from a signed-in person, passes your brand's rules for social writing, and is text alone. API tokens and agents cannot connect, sign in or approve.

- **Limits.** Each browser posts at most 5 replies a day and waits at least 20 minutes between two, until you change them with **Change** (at most 20 a day). A reply approved sooner waits its turn. One post gets one reply from an account, and one author gets one reply a day this way.
- **It stops rather than push on.** If the browser meets X's sign-in page, a check that you are human, an account notice or a page that does not look as expected, or your reply does not show after it was sent, the visit ends. The reply is marked **Not posted for you** with the reason, and the browser is stopped until you press **Sign in again**. Outflare never answers a challenge and never tries another way round one.
- **Recording.** Each posting visit is recorded at your connection. **Watch the recording** on the reply opens it for as long as the connection keeps it.
- **Costs.** The browser runs on your own connection and counts against the usage limit you set on it.

**Remove** on the card forgets the browser and its sign-in at your connection.

## Show your tool

Some accounts ask their followers, often every week, to share what they are building: "what are you shipping this week? drop it below". A reply there is welcome, and the first half hour is when most people see it. The Reply tab has a **Show your tool** filter for these posts, and they sit at the top of **Everything**. When one is new, the tab says how many are early.

Each row shows who asked, their followers, how long ago it was posted and how busy the thread is, with **Early: reply now** while it is fresh. **Asks every week** marks accounts that do this regularly, with the day they usually post. Under it is your reply as the account, which waits for your yes:

- **Approve** when it reads right, then **Copy and open X**, or **Approve and post for me** when the account has a [browser for replies](#post-a-reply-through-your-own-browser).
- **Edit** changes the text, with **Save** and **Cancel**. On a post with no draft yet, **Write a reply** does the same.
- **I posted this** when it is up, or **Reject** to drop it.

Nothing is posted for you.

**What to share** sets, for each account, what it shares in these threads: which brand's product, a line about it, the link (tagged for each reply, so [Results](/docs/guides/social-results/) counts the visits it brings), what is new this week, an optional picture or demo, and how many replies a day (5 unless you change it). The strip above the list shows what you share, today's replies against that number, and the replies and site visits of the last 30 days.

Where Outflare looks:

- **The accounts you learn from.** Their posts are checked for open calls, including odd wording and posts that are only a picture.
- **A search on X** for words you choose, from accounts with at least 5,000 followers and posts of the last 6 hours, unless you change them. It reads through your own X connection and counts against the same daily read limit as **What to read**. When a post found another way used words you don't search for, the card offers **Add** for them.
- **Accounts that ask every week**, listed in the form, with **Read now** and **Not one**.

<span class="pill cloud">Outflare Cloud</span> Outflare Cloud finds these posts, learns which accounts ask every week and reads them early on their day, and drafts a reply for each of your accounts from what it shares, worded differently each time. It runs on your own AI model and turns on with the form's **Find open calls and draft replies for me** box. Elsewhere the list shows what you or your agents checked, and you write the replies.

## Quote a teammate's post

When the company's account or a teammate posts, the page can suggest that you quote it with a line of your own, so your followers see it too. The card shows their post beside the line to write above it. Each post is suggested to you once.

Press **Approve** when the line is right, then **Quote on X**, which opens X with your line and their post attached. Press **Done, I posted it** afterwards, or **Reject** to drop it.

## Fix your profile

People who see a post or a reply of yours open your profile next. When the [profile check](/docs/guides/social-playbook/#profile-check) finds something to change, such as a missing bio or a better post to pin, it shows here, one thing at a time.

**Open my profile** takes you to X, where you make the change yourself. Press **Done, I changed it**, or **Reject** to drop it.

## Answer these

Replies under your own posts, posts that mention you, and posts by other people that use a phrase you chose, newest first. A quick, useful answer to someone who replied to you, or to someone asking about the problem you solve, is worth more than another post.

Each one can become an idea with a draft answer. **Approve** it, **Reject** it or change the words, then **Answer on X** copies the draft and opens the post. **Approve and answer on X** does both in one press: it approves the draft and opens X's reply box under that post with the draft filled in, so you only press Reply there. Press **Done** when you have answered. Nothing is sent for you unless you turn on **Post answers for me**.

### Post answers for me

Under **Answer these**, an X account that is signed in with your own X app has a **Post answers for me** card. It is off until you set it up. Choose how many answers a day may go out and how long to wait between two of them, then press **Turn on**: that is your approval, given once, for answers to go out from this account as replies.

From then on an answer handed in for that account is posted as a reply under the reply or mention it answers, through your own X connection. Only people who wrote to the account first are answered, each of them once, and never one of your brand's own accounts. Every answer still passes your [limits on answer drafts](#limits-on-answer-drafts) and the brand's rules for writing. The card lists the last answers that went out, each with its link, and the idea is marked done.

**Pause** stops it at once and **Change** sets new numbers. If X turns an answer down, the series pauses itself and the card says so, so nothing keeps trying.

On Outflare Cloud, with **Draft answers for me** on, the answers drafted through the day are handed in for you, so they go out without a click. Without it, an agent or you hand each one in.

### Limits on answer drafts

Answers are where an account starts to look automated, so each brand sets limits on the drafts agents may write. They are in the same **What to read** form:

- **Answer drafts a day**: the most drafts agents may write for one account in a day, 10 unless you change it. 0 means agents draft no answers.
- **A draft needs a fact of ours**: a draft must rest on a fact of the brand's own, so it adds something.
- **No two drafts alike**: a draft that reads like another one from the last days is refused.

The limits count for every agent, your own included. They never limit what you write yourself.

### What to read

Reading other people's posts is off until you turn it on. Press **What to read** and choose:

- **Read replies and mentions**: replies under your posts and posts that mention the account.
- **Read posts with a phrase**: up to 20 phrases, one per line. Use the words people use for the problem, such as "trail closed again", not your product's name.
- **Posts read a day**: the most posts read in a day for the brand, 2,000 unless you change it (10 to 5,000). When the day's limit is used up, reading stops until the next day.

The posts are read through the account's own [X connection](/docs/guides/social/), about once an hour, and each post is read once. X bills the owner of that connection for each post it returns, so the daily limit is also your spend limit. **Read now** reads straight away.

## People to follow

The people who reply to you and mention you, the ones who do it most often first, with their name, followers and how many times they wrote. They are the people most likely to follow back and keep talking to you. It shows once **What to read** reads replies and mentions.

- **Follow on X** opens X's own follow page for that person. You press Follow there, and the page remembers it.
- **I follow them already** and **Not now** take the person off the list.

Nothing follows anyone for you.

## Message these

A few of the people who write to you often, each with why they are on the list. A private message to someone who already talks to you is how a reply turns into a relationship.

- **Write it myself** opens an empty message to fill in. On Outflare Cloud, **Draft a message** writes one from what they said to you, with the brand's own AI connection, and keeps to the brand's [rules for writing](/docs/guides/social-playbook/#rules-for-writing).
- Edit the words, then **Approve and message on X** opens X with the message ready. You press send there, then **Done, I sent it**.
- **Reject** takes the person off the list.

Each person gets one message per account, and the list stays short on purpose: how often someone must have written and how many drafts a day are `messages_after` and `messages_per_day` in the brand's growth settings. Nothing is sent for you.

## Launches

When you ship something, tell it from every account at once, each in its own words. Under **Launches**, start a launch: say what is launching, the facts every piece draws on, the day, and who tells it. **Start from a release** fills that in from one of the brand's [releases](/docs/guides/release-notes/) that is ready to announce.

One account posts the launch itself, usually the company's. Every other account gets a short line to write above their quote of that post, so each follower hears it from someone they follow. An account can sit a launch out.

Write each piece by hand or have an agent draft them. **Approve the set** says yes to every piece at once. It refuses a set with no launch post, a piece with no words, or a piece that breaks one of the brand's [rules for writing](/docs/guides/social-playbook/#rules-for-writing). Changing an approved piece takes the set back to a draft.

Then everyone posts their own piece by hand: the launch post first, and once it has its link, the others quote it with **Quote on X**. Nothing is posted for you.

## Fill the page every morning

<span class="pill cloud">Outflare Cloud</span>

Turn on **Fill this page every morning** and each of the brand's own X and LinkedIn accounts gets its ideas at the start of the day, written for that network and its length. X accounts also get their posts worth a reply. Each person's account also gets a company or teammate post to quote, with a draft line, and one thing to fix on the profile when there is one. Under the switch, choose how many quotes of a teammate's post each account gets (none, or 1 to 3), and turn **Tips to fix my profile** off if you don't want them. **Fill it now** runs it straight away.

The ideas follow the account's [mix of kinds of post](/docs/guides/social-playbook/#kinds-of-post-and-the-mix) and reuse what your [saved posts](/docs/guides/social-library/#saved-posts) teach, never their words.

**What shipped.** When the brand has a release that is ready to announce, one of a person's ideas can be about it, told from where that person stands and using only the release's checked facts.

**Learning from your edits.** When you change a draft that was written for you, Outflare keeps both versions. Later drafts read how you rewrote the last ones and write more like you did.

**Draft answers for me.** Choose **Mentions and replies** or **Everything read** and answer drafts are written through the day for new conversations, inside the [limits](#limits-on-answer-drafts) you set. A reply under one of your own posts gets a draft too, written with your post and the person in mind, so you can answer everyone in your threads quickly. It is off until you choose. Each draft waits for you on this page, and you post it yourself, unless you turned on [Post answers for me](#post-answers-for-me) for that account.

Cloud also adds seven buttons:

- **Write the full post** drafts the post from the starting point, in the way the account writes.
- **Try another angle** gives the same subject a different starting point.
- **Give feedback** rewrites the draft from what you say, such as "shorter" or "lead with the number". The new draft waits for your yes again, and later ideas follow what you said.
- **Change it in one click** sits under the draft: **Stronger**, **Shorter**, **More personal**, **Different opening**, **Add an emoji** and **No emoji**. Each rewrites the draft that way, with no typing.
- **Draft a reply** writes a short reply under a post worth replying to. The morning run drafts these for you too. A draft takes the rest of the thread and the replies under it into account once they are read, and the morning run writes a draft again when they arrive after it, as long as you haven't changed or approved it.
- **Draft an answer** writes an answer to a reply, a mention or a post with one of your phrases. It adds something useful and never pitches, flatters or links.
- **Draft the pieces** on a [launch](#launches) writes each account's piece in that person's own way, never the same words for two accounts.
- **Redraft** sits under every reply and answer draft, beside a box. Say what should change, such as "shorter" or "friendlier", and the draft is written again. It waits for your yes again.

### Write a post

When you already know what you want to say, use the **Write a post** box at the top of the page:

1. In **What do you want to say?**, write the idea in your own words.
2. In **Posts to write it like**, paste the text of posts you like, or the link to a post in your [Library](/docs/guides/social-library/), with an empty line between posts. Yours gets the same shape, never the same words. This box is optional.
3. Press **Write two versions**.

Pick one with **Use this**. It is saved as an idea and the page opens that idea, where you approve it, edit it or say what should change, like any other. The version stays in the box, marked as saved. When the account has results to learn from, the versions come with the strongest first, marked **Best bet**, and each has a line on how it may do for your account and why, such as an opening like your two best posts. It is a judgment from your own posts and weekly learnings, never a promise. If neither is right, say what should change and press **Write two more**. The same one-click buttons under the versions write two more that way. A post's page in the Library has **Write one like this**, which opens this box with that post filled in.

All of this runs on your own AI model, connected under **AI model**. Until you connect one, the page says so and nothing is written. Ideas use the brand's context, the account's plan and its own recent posts, and never invent numbers, customers or events.

## API and agents

- `GET` and `POST /v1/brands/{brand}/social/ideas`, `GET` and `PATCH /v1/brands/{brand}/social/ideas/{id}`
- `GET /v1/brands/{brand}/social/reply-candidates?account_id=`
- `POST /v1/brands/{brand}/social/posts/{post_id}/thread/read`
- `GET` and `POST /v1/brands/{brand}/browser-profiles`, `GET`, `PATCH` and `DELETE .../browser-profiles/{id}`, `POST .../{id}/sign-in`, `GET .../{id}/view`, `POST .../{id}/check` (a person only, except reading), then `POST /v1/brands/{brand}/social/publications` with `reply_to_post_id` and `POST .../publications/{id}/approve` by a person; `GET .../publications/{id}/recording`
- `GET` and `POST /v1/brands/{brand}/social/open-calls`, `GET /v1/brands/{brand}/social/open-call-candidates`, `POST /v1/brands/{brand}/social/watch-accounts/{id}/read`; what an account shares is `share` on its growth plan
- `GET /v1/brands/{brand}/social/quote-candidates?account_id=`
- `GET /v1/brands/{brand}/social/conversations?account_id=` and `POST /v1/brands/{brand}/social/conversations/read`
- `GET /v1/brands/{brand}/social/growth-plans/{account_id}/progress`
- `GET /v1/brands/{brand}/social/follow-suggestions?account_id=`, `GET` and `POST /v1/brands/{brand}/social/follow-marks`, `DELETE .../follow-marks/{id}`
- `POST /v1/brands/{brand}/social/series` with `answers: true`, `daily_limit` and `min_gap_seconds`, approved by a person, then `POST /v1/brands/{brand}/social/series/{id}/posts` with `conversation_id` and the text
- `GET /v1/brands/{brand}/social/message-candidates?account_id=`, `GET` and `POST /v1/brands/{brand}/social/messages`, `PATCH .../messages/{id}`
- `GET` and `POST /v1/brands/{brand}/social/launch-sets`, `GET` and `PATCH /v1/brands/{brand}/social/launch-sets/{id}`, `POST .../launch-sets/{id}/approve` (a person only), `PUT` and `DELETE .../launch-sets/{id}/pieces/{account_id}`

Reading needs the scope `social.read`; changes need `social.manage`. Agents use `list_social_ideas`, `get_social_idea`, `add_social_ideas`, `update_social_idea`, `list_social_reply_candidates`, `list_social_quote_candidates`, `list_social_open_calls`, `list_social_open_call_candidates`, `check_social_open_calls`, `read_social_watch_account`, `list_social_conversations`, `read_social_conversations`, `read_social_post_thread`, `get_social_growth_progress`, `list_social_follow_suggestions`, `list_social_follow_marks`, `mark_social_follow`, `unmark_social_follow`, `list_social_message_candidates`, `list_social_messages`, `draft_social_message` and `update_social_message`. `list_browser_profiles` lists the browsers for replies and whether each is signed in (scope `integrations.read`). For launches they use `list_social_launch_sets`, `get_social_launch_set`, `create_social_launch_set`, `update_social_launch_set`, `save_social_launch_piece` and `remove_social_launch_piece`. An agent can add ideas and draft pieces and messages; only a person approves one or marks a message sent. An idea's text is checked against the brand's rules for writing, and `list_social_ideas` with `edited` gives the drafts a person rewrote, each with the text as drafted. What to read is `conversations` in the brand's growth settings. In SQL the tables are `social_ideas`, `social_conversations`, `social_follow_marks`, `social_messages`, `social_launch_sets`, `social_launch_pieces`, `social_open_calls` and `browser_profiles`.
