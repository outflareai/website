---
title: Content
description: Posts and pages written for your own website, approved by you, and sent to your site through a webhook or copied and downloaded, without giving Outflare access to your code or CMS.
sidebar:
  order: 16
---

<span class="pill shipped">Shipped</span> The Content page, the `content.approved` and `content.delivered` webhook events, the GitHub Action, and reporting a page live, in the app, through the API and for agents.

**Content** (under SEO, `/<workspace>/<brand>/content`) lists the posts and pages written for a brand's website: drafts, approved ones and the ones that are live. Outflare writes them from your brand's context and knowledge base, and a person approves each one before it can go anywhere.

You stay in charge of your site. Outflare never needs access to your repository, your hosting or your CMS. An approved page reaches your site in one of two ways:

- **A pull request.** If your site lives in a GitHub repository, the Outflare content GitHub Action runs in that repository and opens a pull request for each approved page. You review and merge it like any other change.
- **A webhook.** Your site, an automation tool (Zapier, Make, n8n) or a coding agent receives the whole page, puts it in place under your own review, and tells Outflare where it went live.
- **By hand.** Open the page in Content, copy it as Markdown (with front matter) or HTML, or download it as a `.md` file, and add it to your site yourself. Then press **Mark live** and paste its address.

Sites on WordPress or Ghost can also take content straight from a [connection](/docs/integrations/connectors/), as a draft there or live.

## Approve a page

Open a draft and press **Approve**. Only people who can manage content (the `content.manage` scope) can. Approving sends the `content.approved` webhook to every endpoint that listens for content events. Approving the same page again after an edit sends it again with a higher `revision`, so your receiver always knows which version is newest.

Before you approve, read the **Check before it goes live** box: facts the writer wants a person to confirm, such as a competitor's price.

## Send pages to your site

1. In **Settings → Webhooks**, add your receiver's URL and pick the **Content** events (or `content.*` over the API). See [Webhooks](/docs/api/webhooks/) for signatures and retries.
2. Approve a page. Your receiver gets `content.approved` with everything it needs (below).
3. When the page is live, report its address: `POST /v1/brands/{brand}/content/{id}/delivered` with `{"url": "https://acme.example/blog/a-post", "revision": 2}`. Agents use the `deliver_content` MCP tool. The page shows as **Live**, and Outflare starts measuring it. A `revision` older than the latest approval is refused, so an old version is never reported live.

```sh
curl -X POST "https://app.outflare.ai/v1/brands/$BRAND/content/$ID/delivered" \
  -H "Authorization: Bearer $OUTFLARE_TOKEN" -H "Content-Type: application/json" \
  -d '{"url": "https://acme.example/blog/acme-vs-northpeak", "revision": 2}'
```

## Pull requests in your repository

For sites built from a GitHub repository (Astro, Next.js, Hugo, Eleventy, Jekyll, Docusaurus and the like). The action runs in your repository, on your schedule, with an Outflare token you keep in your own secrets, so Outflare never gets access to the repository.

1. Make an API token with the `content.read` and `content.manage` scopes (**Settings → API tokens**) and add it to your repository as the secret `OUTFLARE_TOKEN`.
2. Add `.github/workflows/outflare-content.yml`, with your brand's id, where page files go, and your site's address:

```yaml
name: Outflare content
on:
  schedule:
    - cron: "*/30 * * * *"
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: write
  pull-requests: write

concurrency: outflare-content

jobs:
  content:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: outflareai/outflare/integrations/github-action/content@main
        with:
          outflare-token: ${{ secrets.OUTFLARE_TOKEN }}
          brand: 00000000-0000-0000-0000-000000000000
          path: src/content/blog/{slug}.md
          site-url: https://acme.example
          url: /blog/{slug}/
```

Each run:

- **Opens a pull request** for each approved page. The page is a Markdown file with front matter (title, description, language, keyword, image and more), on its own branch. The pull request lists what to check before it goes live, where the page goes, which of your pages should link to it, and its images.
- **Updates that pull request** when the page is approved again in Outflare. A pull request you close isn't opened again until the page is approved again.
- **Reports the page live** at its address once the pull request is merged.

`path` and `url` take `{slug}`, `{id}`, `{language}`, `{collection}` and `{target}`; `url` also takes `{path}`, the page's placement path. Set `report-live: false` to report from your own deploy instead. Pull requests opened with the default GitHub token don't start your other workflows; pass a GitHub App or fine-grained token as `github-token` if your checks should run on them. The action's README in the [Outflare repository](https://github.com/outflareai/outflare/tree/main/integrations/github-action/content) lists every input.

## What the webhook carries

Fields a page doesn't have are left out.

| Field | What it is |
| --- | --- |
| `content_id`, `revision` | The page, and how many times it has been approved. Replace the version you have when the revision goes up. |
| `target`, `slug`, `brand` | Post or page, its slug, and the brand's id, name, handle and website. |
| `language` | A language tag such as `en-AU`. The page is written in it, with matching spelling, currency and units. |
| `placement` | Where it goes: `type` (post, page, landing, comparison, docs, glossary, faq, other), `collection`, `path`, `parent`, `template_hint` (an existing page whose layout to follow) and `nav_label`. |
| `content` | `title`, `excerpt`, the body as `markdown` and as `html` (raw HTML left out, unsafe links dropped), `tags`, `word_count` and `reading_minutes`. |
| `seo` | `meta_title`, `meta_description`, `primary_keyword`, `secondary_keywords`, `intent`, `robots`, `canonical`, Open Graph fields and `schema` (JSON-LD). |
| `links` | `internal` links to other pages on your site, `external` links (sources), and `add_links_from`: existing pages that should link to this one, with the text the link goes after. |
| `media` | Images, each with a `url`, `role` (featured, inline, social), `alt`, `caption`, size, `filename` and `credit`. Copy them onto your own storage. |
| `author`, `reviewer` | Who wrote the page and who checked it, each with `name`, `job_title`, `bio`, `expertise`, `url` (their author page on your site) and `same_as` (their public profiles). Enough to print a byline and the page's author markup. See [Authors](#authors). |
| `brief` | `goal`, `opportunity` (why the page exists), `measure`, `check_before_live`, `overlaps` (your pages competing for the same search, and what to do) and `redirects`. |
| `review`, `callback` | Who approved it and when, and the path and scope to report the live address to. |

## Score a draft

A draft score says how a draft compares with the pages that rank for the search it is written for, and exactly what it lacks. It is a writing aid, not a prediction: a high score means the draft covers what readers of those pages get, says something of its own and names where its figures come from. It does not mean the page will rank.

Open a draft under **Content**. The first time, the **Draft** tab asks for the search and the country, shows what reading that results page costs on your own search connection, reads the pages, and scores the draft on your own AI model. The feature stays off until both are connected ([Connectors](/docs/integrations/connectors/)).

The score has six parts, each shown as a count you can open to see every item it looked for:

| Part | What it looks for |
| --- | --- |
| Covers what ranking pages cover | The topics two or more of the ranking pages explain. What only one page says is not asked of you. |
| Says something new | Points only your draft makes: your own numbers, tests, experience or a reasoned opinion. |
| Facts have a source | Each figure a careful reader would want a source for, and whether the text names one. |
| Answers what ranking pages answer | The questions those pages answer. |
| Follows your wording rules | The words your brand never writes. |
| Keeps your content rules | The [content rules](#content-rules) a program can check, such as a title and a search description of a sensible length. |

Repeating a word does not raise the score: it counts what a reader gets. The number runs from 0 to 100, and a draft is called ready from 85. A content rule you hold as a must stops a draft from being ready while it is broken, whatever the number: the score says so, and marks the rule "Must fix". You change that, how many points of its own a draft should make and how much each part weighs under `score` in the content settings.

The **Ranking pages** tab lists the pages your draft is measured against. Articles and lists count to start with; shop pages, forum threads, videos and tools rank for another reason and are left out. Tick a page to count it in or leave it out, then score the draft again. Below it, each topic and question shows how many of the pages carry it and whether your draft has it.

**New page** takes a title and a search, reads the results page and makes the page with a brief from what the ranking pages share.

Over the API: `POST /v1/brands/{brand}/content/scores` with a `content_id` and, the first time, a `comparison_id`; `GET /v1/brands/{brand}/content/scores?content_id=` lists a page's scores. MCP tools: `score_content`, `list_content_scores` and `choose_comparison_pages`.

### Changes written for you

<span class="pill cloud">Outflare Cloud</span> On Outflare Cloud the agent writes the changes that would raise the score, on your own AI model, and shows each one in the draft where it would go, with its reason: a new part the ranking pages cover and yours does not, a figure given its source, a word your brand never writes replaced. The top of the page says where the draft stands and where it would stand with the changes.

- **Approve** puts one change on the page as your own edit. **Approve all** takes every change at once.
- **Reject** asks for a reason.
- What only you can say is asked, never made up: the agent writes the question, and your answer is the text that goes in.

Nothing is published by any of this: the page is still a draft, and approving it works as before. Once every change is decided, the draft is scored again.

Before it writes, the agent reads what your company already knows: the passages of your knowledge base written for customers, and your own live pages on the same subject. It uses them for facts and links to your own pages where they fit, and the page shows what it drew on.

**New page** on Outflare Cloud takes one sentence about the page. The agent picks the search to aim for, which you can change, then reads the ranking pages, writes the brief and a first draft, scores it and writes its changes. Keep the page open while it works.

## Bring a live page in

A page that is already live on your site can become a draft, so you edit, score and check it like one written in Outflare. On **New page**, paste the page's address. Outflare reads the page once, obeying robots.txt, and keeps the article (headings, paragraphs, lists, tables, links and images) without the menus and footers around it. The page on your site is not changed.

Only pages on your brand's own domains can be brought in, and a page has one working draft: bringing it in again opens the draft it has. When a read fails, the draft says why (the site does not let OutflareBot read it, the page did not answer, or no article was found) and you can try again. Over the API: `POST /v1/brands/{brand}/content/imports` with the page's `url`; MCP tool `import_content`.

## Pages to refresh

Most of a site's search traffic comes from pages that already exist. **Content**, **Pages to refresh** lists the live pages worth working on again, each with the reason and the numbers behind it. It reads what Outflare already holds: your [site pages](/docs/guides/site-pages/), your Search Console days and your [target keywords](/docs/guides/keywords/). It calls no outside service, uses no AI model and changes nothing on your site. **Check all pages again** runs it.

A page is listed for one or more reasons, the strongest first:

| Reason | What it means |
| --- | --- |
| Competing with another page | Another of your pages is after the same keyword and gets more clicks. Suggested: merge it into that page. |
| Losing clicks | Fewer clicks from Google in the last 28 days than in the 28 before. |
| Just off page one | The search it is shown for most ranks just below the first page. |
| Out of date | Not changed in a long time and still visited. |
| No traffic | An old post Google hardly shows and nobody clicks. Suggested: retire it and redirect its address. |

Every row shows what was measured at the last check. Nothing is an estimate: a row never says what a refresh would be worth. Until Search Console is connected to the brand nothing can be measured, so nothing is listed ([Connectors](/docs/integrations/connectors/)).

Each row has a suggested action: refresh, merge, or retire and redirect. It is a suggestion you confirm, change or dismiss. **Start** [brings the live page in](#bring-a-live-page-in) as a draft for a refresh or a merge, so you score, rewrite and approve it like any page; for a page to retire, no draft is made. **Start the top 5** does it for the strongest suggestions at once. A page being worked on moves to **Being refreshed**, and the next check marks it **Refreshed** once the live page has changed or gone. A refreshed page is left alone for a while before it can be suggested again, and what you dismiss stays dismissed.

Open a row to see the searches the page is shown for, with their clicks now and before, impressions and rank. <span class="pill cloud">Outflare Cloud</span> On Outflare Cloud, opening a row has your own AI model write a short plan for that page from those numbers (**Write it again** asks for a new one): what to do and why, the steps, the searches to aim for and the questions only you can answer. It is a suggestion; nothing changes until you act on it.

The limits are your brand's own, under `refresh` in the content settings, each with a default: `decline_percent` (30) and `decline_min_clicks` (50) for losing clicks, `near_from` (8), `near_to` (20) and `near_min_impressions` (100) for just off page one, `stale_days` (365) and `stale_min_clicks` (10) for out of date, `quiet_days` (180) for no traffic, and `settle_days` (90) before a refreshed page can come back.

Over the API: `GET /v1/brands/{brand}/content/refreshes`, `POST .../content/refreshes/checks`, `GET` and `PATCH .../content/refreshes/{id}` (with `action`, `state` or `note`) and `POST .../content/refreshes/{id}/start`. MCP tools: `list_content_refreshes`, `get_content_refresh`, `check_content_refreshes`, `update_content_refresh` and `start_content_refresh`.

## Change a live page

A page you [brought in](#bring-a-live-page-in) keeps the words it had when it was read. Once you edit the draft, the card **The live page** shows exactly what your draft changes on the page that is live: the heading as it was and as it is now, and the text line by line with what is added and taken out. It also says where the page lives: the file in your site's repository when a repository is tied to the site.

Outflare never writes to your repository. For a page that lives in a file, the card gives the change written out for whoever applies it, a person or a coding agent, with the instruction to change nothing else. For a page in a connected CMS, publishing the draft updates that page's own entry as a draft, found by its address: a second entry is never made, and a person reviews and publishes it in the CMS. Today Strapi works this way. A page whose entry Outflare matched on [Site pages](/docs/guides/site-pages/) goes to that entry directly, in whichever collection it is. When the CMS has no entry for the page, the publication fails and says so.

When the change is live, the next check of [Pages to refresh](#pages-to-refresh) sees the new words and marks the page **Refreshed**. Over the API: `GET /v1/brands/{brand}/content/source-change?content_id=`; MCP tool `get_content_source_change`.

## Topics

A topic is a group of searches about one subject, with the pages you have for them. **Content**, **Topics** groups your searches for you and shows the one thing to do next in each topic, starting with the topic that has the most searches without a page.

**Build my topics** reads the searches your brand already knows (your target keywords, what Search Console shows your pages for, and searches competitors rank for), measures each from your Search Console data and, when you have one, your own keyword data connection, then groups them with your own AI model and suggests each topic's main page: the page the others should link to. It runs on your own accounts and says what it costs. Without an AI model chosen it says which connection to add.

Open a topic to see its searches, the suggestions first: a page to write, two of your pages competing for the same search, or a page that does not link to the main page yet. A page and its translation (`/es/blog/x` beside `/blog/x`) never count as two pages competing, and neither do the pages a search for one of your brands shows. When a guide, such as a blog post, and a product page both show for the same search, the suggestion is a link from the guide to the product page rather than a merge, since they answer different needs. Main pages are the ones in your site's own language, and a translated page counts a link to the main page in its own language. A search in another language than most of its topic's carries a small language tag. Each topic is one subject: after grouping, Outflare checks the topics once more and joins two that cover the same subject under different names. Searches for another of your company's brands stay with that brand. Each suggestion is only that:

- **Add to the plan** turns the searches you tick into planned pages, with the suggested title and page type or your own. Nothing is written or published.
- **Not for us** sets a search aside, and a search can move to another topic.
- Confirm the suggested main page, or pick another.

A later build keeps what you decided, and the numbers are read again after each Search Console sync with no AI. Over the API: `GET` and `POST /v1/brands/{brand}/content/topics`, `POST .../content/topics/builds`, `GET`, `PATCH` and `DELETE .../content/topics/{id}`, `POST .../content/topics/{id}/planned-pages` and `PATCH .../content/topics/{id}/searches/{search}`. MCP tools: `list_content_topics`, `build_content_topics`, `get_content_topic`, `update_content_topic`, `plan_content_topic_pages`, `update_content_topic_search`, `create_content_topic` and `delete_content_topic`.

## Opportunities

**Content**, **Opportunities** lists the pages worth writing or improving, with tabs for new pages, pages to improve, in progress, done and dismissed. Each opportunity has a page of its own that says:

- whether it is a **new page** or an **update** to one you have, and why it was suggested;
- how often it is searched each month and where you rank today;
- your pages that already show for the search, and the results ranking above you, with what they cover that you don't.

Over the API: `GET /v1/brands/{brand}/content/opportunities` (with `?kind=`) and `GET .../content/opportunities/{id}/evidence`. MCP tool: `get_content_opportunity_evidence`.

## Copy check

Before you approve a draft, **Check for copying** on its score screen looks for its words elsewhere:

- on your own site's pages and your other drafts;
- on the web, where a few of its sentences are searched word for word on your own search results connection, within its budget, in the results of the country the draft was written for (or one you choose). It says what the searches cost before it runs.
- on the whole web, when you have connected [Copyscape](/docs/integrations/seo/) with your own account: the whole draft is compared with the web, within that connection's monthly budget, leaving out your own domains.

It shows the largest share of the draft found in one place and where, with the passages. A brand can require the check before approval and choose the share it fails at. There is no AI writing detector. Over the API: `POST` and `GET /v1/brands/{brand}/content/copy-checks`. MCP tools: `check_content_copying` and `list_content_copy_checks`.

## What your site already has

Two pages that go after the same search split it between them, and a page nobody links to is hard to find. So a draft shows **On your site already**, read from your [site pages](/docs/guides/site-pages/) and their [target keywords](/docs/guides/keywords/):

- **Pages after the same keyword**: your live pages and other drafts whose main or secondary keyword is this draft's, so you can change the keyword, merge the two or carry on knowingly. Singular and plural count as one keyword.
- **Pages you could link to**: your pages the text already names, by their keyword or their title, and whether the text links to them yet. **Add link** puts the link on those words; nothing is saved until you save the draft.

No AI model and no paid connection is used for this, so it costs nothing. Pages that are gone or kept out of search are left out. Over the API: `GET /v1/brands/{brand}/content/site-context?content_id=`; MCP tool `get_content_site_context`.

## Writing styles

A docs page and a landing page are not written the same way. In the content settings, **How each page type is written** holds a style for each of your page types, in your own words: who reads it, how technical it is, what to leave out. Each type shows a suggestion you can take with one click and then edit. One page can carry a style of its own in its brief, which wins over its type's.

Whoever writes the page, a person or an agent, reads the style from there. <span class="pill cloud">Outflare Cloud</span> On Outflare Cloud the content writer follows it when it writes a draft, fixes one and writes its changes. Over the API: `page_types.<type>.writing_style` in the content settings and `brief.writing_style` on a page.

## Authors

A page is easier to trust when it says who wrote it and why that person knows the subject. **Content**, **Authors** is the list of people your brand's pages are written and reviewed by.

- **An author is a real person.** Each one is a person from your company's team directory, so a name and a job title are kept in one place. Someone who is not on the team, such as a guest expert or a freelancer, is added to the directory first. There is no way to make an author up, and an agent writing for your brand never invents one, a credential or a profile.
- **What you say about them**: a short bio, why readers can trust them on what they write about (experience, training, work), their author page on your site, their public profiles elsewhere, and the topics they write about.
- **They agreed to it.** No page can name an author until someone confirms the person agreed to be named on your brand's pages. When that is taken back, no new page can name them and the drafts that named them no longer do. A page that is approved or live keeps its text: a person takes the name off the site.

A draft shows **Who wrote it**, with a place for the author and for a reviewer. Outflare suggests who could write the page: the authors whose topics the draft's title, keywords or tags name, the closest first. It is a suggestion you confirm or change, it reads only what your brand wrote, and it costs nothing.

An approved page reaches your site with its `author` and `reviewer` ([What the webhook carries](#what-the-webhook-carries)). Author markup helps a search engine tell which person is meant; it is not a way to rank higher. One [content rule](#content-rules) goes with the list, "The page says who wrote it": a suggestion, and only asked once your brand has an author who agreed.

Over the API: `GET` and `POST /v1/brands/{brand}/content/authors`, then `GET`, `PATCH` and `DELETE .../content/authors/{id}`; `GET .../content/authors/suggestions?content_id=` for the suggestion; `author_id` and `reviewer_id` when you create or update a page, refused while the author has not agreed. Removing an author leaves the person in the directory, and the pages that named them name nobody. MCP tools: `list_content_authors`, `get_content_author`, `suggest_content_authors`, `add_content_author`, `update_content_author` and `remove_content_author`.

## Content rules

**Content**, **Rules** is the one list of on-page rules your pages are checked against, so whatever writes a page and whatever checks it never disagree. Each rule shows:

- **How firm it is**: *Must* (the page is not ready while it is broken), *Suggestion* (a person confirms or leaves it) or *Never* (something a page must not do).
- **Who checks it**: a program that reads the text, your own AI model, or a person.
- **What backs it**: the search engine's own documentation, a controlled test, agreement among practitioners, or an opinion, with a link to the source, the day the source was last updated and the day the rule was last compared with it.

You start with rules Google documents itself: a title that says what the page is about, the keyword in the title once and not as a list of terms, one main heading, a search description, link text that describes where it leads, alt text on images, and no lists or unnatural repeats of keywords. None of them counts words, headings or how often a term appears. Google's documentation says those do not matter, and chasing them is how pages end up stuffed.

Switch a rule off, hold it more or less firmly, or add a rule of your own with the question that says whether a page keeps it. Changes are saved together. Over the API: `GET` and `PUT /v1/brands/{brand}/content/rules`, and `GET /v1/brands/{brand}/content/rules/findings?content_id=` to read a draft against every rule. MCP tools: `list_content_rules`, `check_content_rules`, `set_content_rule` and `remove_content_rule`.

**Say a rule in your own words**: write one sentence, such as "Every guide names the plan it needs", and your own AI model drafts the rule: its title, how firm it is, the question a page is checked with and who checks it. The draft is switched off until you confirm it, as it is or edited; discard it if it is wrong. Over the API: `POST /v1/brands/{brand}/content/rules/drafts` with `sentence`; MCP tool `draft_content_rule`.

### Researched rules, kept current

<span class="pill cloud">Outflare Cloud</span> On Outflare Cloud the list also carries rules from our own research into what search engines document and what controlled tests show, each with its source and how well it is backed. Outflare reads those sources again every day. When one changes, the rule is marked **Source changed** so you know it is being reviewed; a rule is never rewritten on its own.

<span class="pill cloud">Outflare Cloud</span> When a Google ranking update is rolling out, the top of **Rules** says so, with the recent updates behind a link, so you can wait for it to finish before reading a change in traffic.

## Over the API and MCP

Routes are under `/v1/brands/{brand}/content`. `content.read` lists and reads pages; `content.manage` writes, approves and reports them live. Set the delivery fields above with `language`, `placement`, `seo`, `links`, `media` and `brief` when you create or update a page. MCP tools: `list_content`, `get_content`, `create_content`, `update_content`, `publish_content` and `deliver_content`.

## Measuring

A page that is live has a **Results** tab: one report for the last 7 to 90 days against the same number of days before. It shows the page's clicks, impressions and rank from Search Console, the visits your website tracking saw land on it (and how many came from AI answers), the [AI visibility](/docs/guides/ai-visibility/) answers that cite it, and the sign-ups and revenue [attributed](/docs/guides/attribution/) to those visits.

Under it, every change to the page (published, a refresh finished, or new words found by a crawl) gets its own check: clicks before and after, set against your site's other pages whose words did not change over the same days (those of about the page's size when there are enough of them), so a rise the whole site had is not read as the change's doing. Each check says whether the page went up, down or stayed flat, or why it cannot tell yet (too early, too few clicks). The other pages are a comparison, not an experiment: they were not picked at random.

Over the API: `GET /v1/brands/{brand}/content/results?content_id=&days=`; MCP tool `get_content_results`.
