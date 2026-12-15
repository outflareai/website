---
title: A/B tests
description: Find out which version of a page wins. Pick a page (no code needed) or a feature flag, say what counts as success, and Outflare shows how likely each version is to beat the original, by how much, and when it's safe to stop.
sidebar:
  order: 9.75
---

<span class="pill shipped">Shipped</span> In the web app (**Analytics → A/B tests**), the REST API and the MCP server.

An A/B test asks a [feature flag](/docs/guides/feature-flags/) a question: which of its versions does best? The flag splits your visitors between versions; the test says which version is the original (the control), what counts as success, and when it measured. Outflare then shows how each version is doing, with numbers you can trust even if you check every day.

A/B tests compare versions shown to visitors. To compare groups of pages for search, use [SEO experiments](/docs/guides/seo-experiments/).

## Test a page, no code

The quickest test needs nothing from a developer once the [tracking script](/docs/guides/website-tracking/) is on your site.

1. In **Analytics → A/B tests**, choose **New test → Test a page**. Enter the page (end it with `*` for every page under it, such as `/blog/*`), how many new versions to compare with today's page (one to four), and the goal. This makes a draft, and the test gets its own page and link, which you can share with your team.
2. **Make the versions.** On the test's **Versions** step, describe what you want, such as "make the headline shorter and add a Start free button", and your own AI model writes the changes to your page ([AI help](#ai-help)); **Keep** puts them on a version. Or choose **Edit on your page** on a version: your page opens with an editor over it, where you click anything to change it, type on the page, drag parts around, switch between versions, and ask the AI to change the page or the part you picked ([the editor](/docs/guides/feature-flags/#change-a-page-without-code)). **Describe a change** on a version asks the AI for more changes to that one. Today's page, the control, stays as it is. Each version has **Preview** and **On a phone** links.
3. **Where it runs.** Outflare reads your site and suggests the pages the change fits. Accept it, or choose yourself ([below](#where-a-page-test-runs)).
4. **Goal, then review and start.** Add more goals or guardrails if you like, check each version ([below](#preview-and-check-each-version)) and start the test. Until the first visitor arrives, the test's overview shows how to check it's counting: open the page in a private window, and your visit appears within a minute.

Once a test starts, its page has tabs for the **Overview** (a plain sentence saying which version is winning, then the details), **Versions**, **Setup**, **Activity** and what it taught (**Learnings**). A finished test with a winner also has **Deploy** ([put the winner into your site's code](#put-the-winner-into-your-sites-code)). Each tab has its own link.

Outflare makes a flag for the test behind the scenes: off until the test starts, shown only on that page, split evenly between the control and the new versions. Developers see it under Feature flags like any other.

**Split URL tests.** When the new versions are whole other pages, tick **The versions are other pages** and enter a page for each, such as `/pricing-b`. Visitors who land on the test's page are sent to their version's page, keeping the address's parameters, and count in the test as they're sent. Pages must be on the brand's own domains.

**When the page changes.** If some of a version's changes no longer find their spot (the page was redesigned since), the test's checklist and its page say which version, page and parts to pick again in the editor.

## Where a page test runs

A test made for a page starts on that page alone. Often the part you changed, such as a button, is on other pages too, because they share a template. The **Where it runs** step, after Versions, settles which of them join the test.

**Outflare picks for you.** Once a version changes something, Outflare reads your site's busiest pages, finds the ones that have the part you changed, and asks your own AI model what each of those pages sells and whether the new wording fits there. A wording that names one product, plan or audience fits only the pages about it: "Start your Team plan" fits the Team plan page and the pricing page, not the Solo plan page. You see the pick in one sentence, with the change before and after, and **Looks right, continue** accepts it.

**You stay in control.** **Change where it runs** opens the pages Outflare found, each with what it sells, its visitors and, for a page it left out, why.

- Tick or untick any page.
- Or choose **Only this page**, **A section of the site** (every page whose address starts with, say, `/plans/`) or **Whole site**.
- **More control** adds pages by address, and pages the test must never run on.
- Click what a page sells to correct it. Outflare keeps your correction when it reads the site again.
- **Back to Outflare's pick** returns to its suggestion.

To limit a test by anything else, such as a country or a device, add rules to the test's flag under Feature flags. Where a test runs is fixed once it starts, so its results can't be reshaped afterwards. To run it elsewhere, duplicate it.

The pick runs on your own AI model, so it needs one connected (**Settings → AI model**). Without one, or on a page that is built entirely in the browser, choose the pages yourself.

## Set one up from a flag

1. Make a flag with two or more versions, such as `control` and `faster`, and show them on your pages: in code, in CSS, or with the [visual editor](/docs/guides/feature-flags/#change-a-page-without-code).
2. In **Analytics → A/B tests**, choose **New test → Use a feature flag**, or choose **A/B test it** from the flag's menu in **Feature flags**. Pick:
   - **The control.** The version the others are compared with, usually what visitors see today.
   - **Goals.** One to five. The first goal decides the winner; the rest are watched alongside it for learning. See [What a goal measures](#what-a-goal-measures).
   - **Guardrails**, if you like: things the winner mustn't make worse ([below](#guardrails)).
   - **The smallest change worth finding.** +10% for small tweaks on a busy site, +25% for most tests (the default), +50% for bold changes on a small site. The test is tuned to spot changes of about that size.
   - A name and a **hypothesis**: what you expect and why.
3. Work through the [checklist](#before-you-start) and check [how long it will take](#how-long-it-will-take), then **start** it. If the flag is off, starting turns it on. A flag runs one test at a time. Starting [registers the test](#registered-at-start): its hypothesis, control, goals, guardrails and smallest change are fixed from here on, so the results can't be reshaped after the fact.
4. Watch the results.
5. **Ship** the winner to everyone, or **end** the test choosing the version you'll keep (or none). The results are kept as they were.

## What a goal measures

A goal is an event, such as `signup_started`; a page being viewed, such as `/thanks` (`/docs/*` counts every page under `/docs`); or a won deal. Each goal measures one of three things per visitor:

- **Conversion** (the default): did they reach it? Versions are compared on the rate.
- **Count**: how many times did they reach it? Compared on times per visitor.
- **Value**: the total of a number, such as the `revenue` on an order event or a won deal's value. Compared on value per visitor, such as revenue per visitor.

Two settings keep a goal honest:

- **A window**, such as a week: only what happens within that long of a visitor first seeing their version counts.
- **A cap**, for counts and values: the most one visitor can add, so a few huge orders can't swing the result.

**Deal goals** count won deals of the person a visitor belongs to, closed after they first saw their version, in US dollars for value. Outflare knows who a visitor is once they sign in or click a tracked link in one of your emails.

## Before you start

A draft test has a **Before you start** checklist of anything that would stop it measuring something useful:

- the flag: archived, one version or a missing control can't start;
- another test of the same flag still running, which must end first, and tests of other flags running at the same time ([below](#tests-at-the-same-time));
- whether pages showed the flag's versions in the last week, so visitors will join;
- how long visitors waited for their version: a warning when one in ten waited too long and may have seen the original first, with how to [stop the flicker](/docs/guides/feature-flags/#no-flicker);
- whether visitors reach the first goal, and how long the test is likely to take;
- whether someone has checked every version (below);
- guardrails, if there are none.

Anything that fails stops the test starting; warnings let it start.

### Preview and check each version

**Preview** gives a link for each version on the pages that showed the flag most in the last 28 days, or on any page you choose. A link opens the page with that version for the rest of your visit, and counts nothing, so previewing never changes the results.

Open each version, then mark it **Looks right** or **Broken**, with a note if something is off. A version marked broken stops the test starting. A check holds for the version as it was: change its content and someone needs to look again.

## How long it will take

Before you start, the test shows how long it's likely to take on your real traffic. It reads the last 28 days of visits (on the pages the test runs on) and how those visitors did on the goal. Then it shows how many visitors each version needs, and how many weeks that is, if your change truly moves the goal by 5%, 10%, 25% or 50%. It also says the smallest change it can find in 4 and in 8 weeks, and warns you when the test is unlikely to finish within 8 weeks.

Small sites can only find big changes. At 2,000 visitors a week per version and a 4% sign-up rate, a 25% lift takes about four weeks; a 10% lift takes over half a year. Revenue varies more from visitor to visitor than a yes or no, so a revenue goal usually needs more visitors than the sign-ups behind it, and each extra version needs more visitors too. These are typical times: half of tests finish sooner, half later.

## Who is counted

A visitor joins the test the first time a page **shows them** their version, not just when it loads the flag. That way, pages that never show the change don't water down the results. Outflare's [tracking script](/docs/guides/website-tracking/) sends an *Experiment Viewed* event, once per visit for each flag:

- when your page reads the flag with `outflare.flag("key")` or `outflare.flagPayload("key")`, or reads it from what `outflare.onFlags(fn)` gives;
- with `data-flags` on the script's tag, for every flag whose class (`of-flag-<flag>-<version>`) goes on the page, since a test done in CSS shows its version that way. Leave `data-flags` off pages that don't show a test, if you want those visitors left out;
- when the [visual editor's](/docs/guides/feature-flags/#change-a-page-without-code) changes for the visitor's version go onto the page.

Previews (`?of_flag=key:version`) don't count: that's you looking, not a visitor.

If your server shows the version itself (a server-rendered page, an email, an app screen), send the same event through the API with the visitor's id from the page (`outflare.anonymousId()`):

```json
{ "type": "track", "event": "Experiment Viewed", "anonymousId": "the visitor's id", "properties": { "flag": "pricing-headline", "variant": "faster" } }
```

to `POST /v1/workspaces/{ws}/customer-events`. A visitor keeps the first version they saw. They convert when they reach a goal after seeing it, before the test ends.

## Reading the results

For each goal, each version shows:

- **Visitors and conversions**, and the rate; for a count or value goal, the total and the average per visitor.
- **Chance to beat the control.** How likely it truly does better than the control. "97% likely to beat Control" means what it says.
- **Lift.** How much better or worse it does than the control, with a range: "+18% (range +4% to +33%)". The range stays honest however often you look, and it leaves out zero exactly when the result is safe to stop.
- **Safe to stop.** A version gets this badge once its result is unlikely to be luck. A classic significance test turns up false winners when people look every day and stop at the first good-looking number; this check stays honest however often you look, and once a version is safe to stop it stays so. The price is that it needs two to three times the visitors of a test you only look at once.
- **Day by day.** Charts of each version's rate and its lift over the control through the test, so you can see whether a lead is steady.

Above the table, a sentence says what it means: "faster is 97% likely to beat control: +18% signups (range +4% to +33%). Safe to stop", or "No clear winner yet".

The **winner** is a version at least 95% likely to beat the control and safe to stop, on the first goal. If every other version is that likely to be worse, the control wins.

- **Several versions.** Each extra version against the control is another chance of a false winner, so the results correct for it: each comparison needs stronger proof, and its range is wider.
- **Other goals** are for learning. Checking many goals turns up chance differences, so they never decide the winner.
- **A warning about the split.** If visitors split between versions very differently from the flag's weights, something is losing or double-counting them, such as a redirect, a cache or bots. The page shows a red warning, and there is no winner until it's fixed.

### Breakdowns

**Breakdown** shows the first goal within groups of visitors: by device, by where they came from, by country, or new against returning. Use it to learn where a change works, such as on phones only. Every group is another chance of a lucky difference, so each one needs stronger proof than the whole test, and the winner is always decided on everyone.


**In funnels and trends.** In [Funnels](/docs/guides/funnels/) and Trends, choose **Break down by → A/B test version** to see where each version wins or loses people across every step, or filter a trend to one version.
## Variance reduction

Tests adjust for what each visitor did before they joined: how they did on the goal in the 28 days before they first saw a version. People who signed up or bought a lot before tend to do so again whatever version they see, and taking that predictable part out leaves the same expected lift with a tighter range and an earlier answer. How much sooner depends on how many of your visitors come back; a site of mostly first-time visitors gains little. The results say how much of the noise was taken out.

It's part of how a test is registered, so a test uses it for its whole life. Tests started before it was added keep their original maths, and breakdowns aren't adjusted.

## Registered at start

When a test starts, Outflare keeps what it set out to show, under **Registered when it started** on the test's page: the hypothesis, control, goals, guardrails, smallest change, the plan (about how many weeks and visitors it was likely to need), and the flag as it was, with each version's share and content and the rollout. It never changes, so anyone reading the results later can see the test was judged by rules set before it ran.

Changing the flag while its test runs mixes two experiments into one. The page lists each change since the start (a version's share or content changed, a version added or removed, the rollout changed, or the flag turned off) and keeps judging the split against the shares it started with. To measure the new setup cleanly, end the test and duplicate it.

## Guardrails

A test can watch up to five **guardrails**: things a winner mustn't hurt, such as errors, refunds, unsubscribes or won deals. Each is a goal with the direction that's good, higher or lower. The results show each guardrail like a goal and call out any version that clearly makes one worse. A guardrail never decides the winner, but a winner that hurts one is flagged, and the summary suggests weighing the trade instead of shipping it.

## Alerts

Outflare checks each running test every few hours and raises an [alert](/docs/guides/alerts/), once, when it becomes safe to stop, when its split breaks, and when a version clearly hurts a guardrail. Alerts go to owners and admins by email or Slack. Outflare only tells you: ending a test and shipping the winner stay yours.

## Follow a running test

A running test's Overview is made to be read at a glance:

- **Versions have letters.** A is always today's page, then B, C and so on, each with a line saying what it changes and the same colour in the chart and the table.
- **How long is left.** A progress card says which day the test is on, how many visitors each version has of the number it needs, and about how many days are left at the traffic it really gets. It warns when that traffic is far below what the test was planned with.
- **One chart.** Every version's rate day by day, or its difference from A. Hover over a day and a card names every line.
- **Plain statuses.** Each version says too early, too close to call, probably better or worse, or better or worse than A, and a range that is still too wide to mean anything says so instead of showing numbers.

## Stop one version

When a test has several versions and one is clearly behind, choose **Stop showing** on its row. The others then get its visitors and the test finishes sooner.

Changing who sees what in the middle of a test usually spoils its results. Stopping a version here doesn't:

- New visitors who would have seen the stopped version are shared between the versions still shown, in the proportions those already have. Nobody who has another version moves, so comparing the remaining versions stays fair.
- The stopped version's results stay on the page as they stood when you stopped it. It can't win.
- People who had seen it see one of the others from then on, and still count only for the stopped version.
- A stop can't be undone within the test. You can't stop today's page or the last version against it: end the test instead.

## Ship, freeze, duplicate

- **Ship** a version to show it to everyone: the flag gives it all the traffic, and a running test ends with it as the decision, keeping its results. You can also ship the version you chose after a test ended. Nothing ships on its own.
- **Freeze** a running test to stop new visitors joining while those already in keep counting, such as before a launch that would change your traffic. Unfreeze to let them join again.
- **Duplicate** a test to get a new draft with the same flag, control, goals, guardrails and hypothesis.

## Put the winner into your site's code

Shipping shows the winner to every visitor through the tracking script. To make it part of the site itself, open the **Deploy** tab of a finished test with a winner. It has three steps.

1. **Copy the prompt.** It is written for your AI coding tool (Claude Code, Cursor, Codex or another one). It holds the exact change (the element, what it said before, what it says now), the pages the test ran on, and the pages that have the same part but weren't tested, with what each one sells. **See what it says** shows the text before you copy it.
2. **Paste it into your coding tool**, opened in your site's code. Before it edits anything, the prompt has the tool find out where the element comes from (one page, or a shared component or template), list every page that shared code reaches, and check that the wording fits each one. If the change would land on a page it doesn't fit, or you ask for a wider rollout than was tested, the tool tells you and proposes a way to limit it, then waits for your answer. So a button that won as "Start your Team plan" doesn't end up on the Solo plan page by accident.
3. **Check your site.** **Check my site now** looks at each tested page and says whether your own code has the change yet. When every page has it, Outflare stops changing the page itself, because your site no longer needs it. Until then it checks again once a day. For a change it can't read from a page, such as a colour, look at the page yourself and choose **Say it's in our code**.

Outflare never edits your site's code: your coding tool does, with you watching.

Your coding tool can also read the test and its results itself. Give it a read-only API key with the analytics read permission (**Settings → API keys**) and the [MCP server](/docs/agents/mcp/), and it calls `get_ab_test_deploy`. The prompt works without a key.

## Multivariate tests

To test two or three parts of a page together, such as a headline, a button and an image, give each its own [flag](/docs/guides/feature-flags/) and add up to two of them to a test with **Also test** in the new-test form. Each flag splits visitors on its own, so every combination of versions gets visitors: two flags with two versions each make four combinations, three make eight. The flags can't share an [exclusion group](/docs/guides/feature-flags/#exclusion-groups), since no visitor would see both, and while the test runs none of them can be in another running test.

The test's own results stay as they are. **Every combination** shows the first goal among visitors who saw a version of every flag:

- each combination against the one where every flag shows its control, and the best combination;
- each flag's own effect, averaged over the others' versions;
- whether the flags change each other's effect. When they do, ship the best combination, not each flag's winner on its own.

Each combination gets a share of your visitors, so a multivariate test needs several times the traffic of a simple one. Keep it to the changes you expect to matter.

## Tests at the same time

Two tests running at once on the same pages can share visitors, and one change can alter the other's effect: a bolder button that only helps with the new headline, say. The checklist warns when another test is running on a flag outside this one's [exclusion group](/docs/guides/feature-flags/#exclusion-groups). Either put the flags in one group, so no visitor is in both, or let them overlap and check them.

**Tests at the same time** on a test's page checks it against each other test that ran alongside it: how many visitors saw both, and each version's effect within each of the other test's versions. When the effects differ by more than chance allows, the version **interacts**: its effect depends on the other change. Read the effects before shipping either, and ship the combination that did best.

## Clean data

- **Your own team is left out.** Visitors from the companies you exclude on the Visitors page, such as your own, don't count in any test.
- **Bots** never reach a test: the tracking script doesn't send their events.
- **Crossovers.** Visitors who saw more than one version count under the first. Many of them means something, such as a cache, shows versions inconsistently.

## AI help

With your own AI model connected (Settings, AI model), Outflare can help at each step. It only proposes: nothing changes until you apply it.

- **Suggest tests.** Ideas from your busiest pages, the goals visitors reach, your brand and the tests you've already run. Each comes with a hypothesis, the page, the change and the goal, plus how long it would take on that page. **Use this** fills in a new test.
- **Write versions.** Describe what to change, such as "a shorter, more urgent headline for agencies", and get new versions of the flag's headline, call to action or other copy, in your brand's voice. **Add to flag** puts the ones you like into the split.
- **Change the page.** For a test of a page, describe a change, such as "add a line about premium plans and a Try it button under the header". Your AI model reads the page and writes real changes to it (new text, a button, a style, hiding or moving a part). **Keep** puts them on a version, or discard them. In the editor, you can pick one part of the page first and ask about just that part.
- **Summarise.** A running or finished test's results in plain English, with next steps. What it recommends is decided by Outflare from the numbers: ship the winner, weigh a guardrail it hurts, keep the original, fix the split, keep it running, stop and try something bolder, or wait. The AI only puts it into words.
- **Learnings.** When a test ends, Outflare writes what it taught in a headline and a short paragraph, with tags such as `headline` or `pricing`. A test without a clear winner taught that the change made no large difference, and says so.
- **Ask about past tests.** On the **Learnings** page, ask a question such as "what have we learned about headlines on the pricing page?" and get an answer from your finished tests, with the tests it drew on. The Learnings library of finished tests, and searching it, works without an AI model too.

While the AI works, you see how long it has taken and can **Stop** it; it keeps going if you leave the page, and you pick up where it is when you come back. A run that takes longer than two minutes stops by itself and says so. The AI is told never to invent facts, numbers, testimonials or prices. Check generated copy before visitors see it. AI calls are billed to your own AI provider account and appear under AI usage as **A/B tests**.

## API and agents

**Agents build, people decide.** An agent can make a no-code test and build its versions (`PUT .../ab-tests/{test}/versions/{version}`, MCP `set_ab_test_version`), with the same changes the editor makes, and check them with previews. Anything visitors would see waits for a person, whatever the agent is allowed to do: starting or shipping a test, turning a flag on, and changing a version while it's live. The agent's request is held, and a person approves it under **Actions**.

Everything here is in the REST API, under `/v1/brands/{brand}/ab-tests`: creating and changing tests, the checklist, previews and checks, starting, freezing, ending, shipping and duplicating, results, breakdowns, every combination of a multivariate test, tests at the same time, the planner, learnings and AI help. Where a page test runs is the test's `scope`, set with `update_ab_test` or picked by Outflare with `pick_ab_test_scope`; a winner's deploy is `get_ab_test_deploy`, `check_ab_test_deploy` and `finish_ab_test_deploy`. Agents use the matching MCP tools, such as `create_ab_test`, `get_ab_test_checklist`, `start_ab_test`, `get_ab_test_results`, `get_ab_test_breakdown`, `get_ab_test_interactions`, `get_ab_test_factorial` and `ship_ab_test`. See the [API reference](/docs/api/).

## Who can change them

Anyone with `analytics.read` sees tests, their results and plans; adding, changing, starting, ending and shipping them, checking versions, and AI help need `analytics.manage` (owners, admins and operators by default), as for flags. Every change is in the audit log.
