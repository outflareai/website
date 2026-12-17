---
title: Every page of your site in one list
description: Site pages lists every page of your site with its title, language, page type, target keyword, whether Google indexed it, its search traffic and the file it comes from, beside the pages you plan to write.
sidebar:
  order: 14
---

<span class="pill shipped">Shipped</span> The Site pages list, planned pages, checking a plan with live data, who ranks for a planned page, and page files from your repository, in the app, through the API and for agents.

**Site pages** (under SEO) is the one place that says what is on your site and what you want to be on it. Every page your [site crawl](/docs/guides/site-audits/) reads gets a row that stays between crawls, so people, agents and the rest of Outflare (content, internal links, fixes) all read the same list.

## What a row tells you

- **The page**: its full address (a click opens it in a new tab), title, language, word count, the dates it gives for when it was published and last changed, its canonical address, whether it asks not to be indexed and whether a sitemap lists it.
- **Its history**: when a crawl first read it, when its words last changed (a new menu or footer does not count), and when the site stopped serving it. A page that comes back is live again.
- **What it is**: a page type read from the address and the page's structured data (home, post, landing page, comparison, docs and so on). Change it when Outflare guessed wrong; your choice stays.
- **Indexed by Google**: indexed, likely indexed, not indexed or unknown. Allowing indexing and being in the index are different things.
- **What you want from it**: its [target keyword](/docs/guides/keywords/#a-target-keyword-for-each-page) and how many keywords are suggested for its group.
- **How it does**: clicks, impressions and its top search over the last 28 days from your own Search Console, and how fast it loads for real visitors.

The list is as complete as your crawl: a crawl that stops at its page limit lists the pages it reached. Search numbers need your own Search Console connection.

## Pages you plan to write

The **Proposed** tab holds the pages you mean to write: research from an agency, a list of keywords with the address each page should get, or a list built by hand. A plan comes in through the API or an agent, never a file upload:

```sh
curl -X POST -H "Authorization: Bearer $TOKEN" "https://app.outflare.ai/v1/brands/$BRAND/content/plans" \
  -d '{"name": "Spring plan", "rows": [{"query": "how to choose hiking boots", "planned_url": "https://northpeak.example/guides/hiking-boots", "section": "How-to guides", "page_type": "post"}]}'
```

Each row needs the search the page is planned for, and can carry the planned address, a page type, the section of the site it belongs to, a priority, a working title and the plan's own figures. A row that cannot be taken is named in the answer with the reason, and the rest still come in. A planned page turns live by itself once a crawl finds a page at its address. Rejecting a planned page asks for a reason.

### Check a plan with live data

A plan's figures are as old as the plan. **Check with live data** puts today's beside them without changing what the plan said:

- how often your site already shows and gets clicked for each search, from your stored Search Console days (free);
- monthly searches for each search, from your own SEO data connection such as DataForSEO or Ahrefs, which pays for the call.

The app shows what a check will read and cost before it runs. Nothing is estimated: a search no source knows gets no figure.

### See who ranks before you write

Open a planned page to read the results page for its search, on your own search connection, with the cost shown first. You see how many results are articles, lists, shop pages, forum threads, videos or tools (this needs your own AI model), which results belong to your tracked competitors, and where your own site stands. Set the page type from what ranks; Outflare never changes it for you.

## The file behind each page

A crawl sees a page as visitors do. Your repository says where it is written, so each row can also name its file.

1. Connect your code host under [Connectors](/docs/integrations/connectors/) with your own account. For GitHub, a fine-grained token limited to the one repository with read-only Contents and Metadata is enough. Outflare never writes to the repository.
2. In Site pages, **Page files are read from** says which repository holds the website. A brand often has several connected: press **Change** to pick the right one and, if you like, the folder that holds the pages.

Only file names are read, on the default branch, after each deploy and whenever you change the setting. A page finds its file when the file's path spells its address (`/blog/trails` is `blog/trails.md`). A page built from a template or a database finds none.

## The CMS entry behind each page

A page written in a CMS has an entry there. When your CMS connection can list its entries (Strapi today), each row also names the entry it comes from, with a link that opens it in the CMS.

1. Connect Strapi under [Connectors](/docs/integrations/connectors/) with your own API token. To only read, `find` and `findOne` on each collection are enough.
2. On the connection's row, press **Collections**. Tick the collections that hold pages of your site (the list comes from your Strapi, with how many entries each holds; if your token can't list them, type each one's API id), choose where new posts go, and press **Save**. Your key is not asked for again.

Outflare reads the published entries of those collections once a day, and right after you save. An entry finds its page by its public address, or by its slug and language. When two could match, it is left unmatched rather than guessed. A change you accept for that page goes back to its entry as a draft: never a second entry, and nothing is published until you publish it in Strapi.

## Over the API and MCP

| What | API | MCP tool |
| --- | --- | --- |
| List pages, with filters | `GET /v1/brands/{brand}/site-pages` | `list_site_pages` |
| Give a page a page type | `PATCH /v1/brands/{brand}/site-pages/{page}` | `set_site_page_type` |
| Bring a plan in, add rows | `POST /v1/brands/{brand}/content/plans`, `POST .../plans/{id}/rows` | `create_content_plan`, `add_content_plan_rows` |
| Check a plan | `POST /v1/brands/{brand}/content/plans/{id}/checks` | `check_content_plan` |
| Read a repository's page files | `POST /v1/brands/{brand}/deploy-targets/{target}/files` | `read_site_page_files` |
| List a CMS connection's collections | `GET /v1/workspaces/{ws}/integrations/{id}/options?setting=collections` | `list_integration_options` |
| Pick collections, keeping the key | `PATCH /v1/workspaces/{ws}/integrations/{id}` with `settings` | `update_integration` |
| Read a CMS's entries now | `POST /v1/workspaces/{ws}/integrations/{id}/entries-read` | `read_integration_entries` |

In SQL the list is `query.site_pages`, described in the data catalog.
