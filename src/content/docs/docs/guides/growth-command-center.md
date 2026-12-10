---
title: Growth command center
description: One page per brand, and one for every brand together, that shows what growth is working on, how each initiative is doing and what is in the way, with a read-only link to share.
sidebar:
  order: 1.47
---

<span class="pill shipped">Shipped</span> The Growth command center, in the web app, the REST API, the MCP server and SQL.

**Growth → Command center** answers the questions leadership asks about growth in under a minute: what are we doing, is it working, what is next and what is in the way. Pick a brand at the top, or **All brands** to see every brand you may see together.

## Initiatives

An initiative is one thing growth is doing to bring in customers, such as *Reddit posting* or *Paid ads on Google Ads*. It is a [project](/docs/guides/goals/) with a stage, so everything a project has (who can see it, its owner, its goals) applies. Each one has:

- **An owner**, always shown. An initiative without one is marked *No owner*.
- **One stage:** *Planning* (not launched yet), *Proving* (running small to find out whether it works), *Scaling* (it works, more goes into it), *Maintaining* (kept running as it is) or *Shut down*. The stages are the company's own list: rename them or add one under the goals settings.
- **A platform**, shown with its logo, and a **channel type** (product-led, community, outbound, paid ads, SEO and content, partnerships; also the company's own list).
- **A goal**, **what is moving forward**, whether you **intend to scale it** and why, and a **priority**: *Now*, *Next* or *Later*.
- **Blockers** and **next steps.** Both are [tasks](/docs/guides/goals/#tasks) on the initiative, so they have a person, a due date and show up in that person's tasks. A blocker says how many days it has been open.
- **Metrics**, one of them the headline number; **phases** for a larger project; and dated **updates**.

## A brand's page

From top to bottom:

1. **The numbers** for the days you pick, against the same number of days before: unique users, sign-ups, new customers, new revenue, growth spend and return on spend ((new revenue − spend) ÷ spend).
2. **The short version:** four short answers in the growth lead's own words. What is working, what is not, what is next, what we need.
3. **Initiative cards:** platform, owner, stage, the headline number with its change and trend, the next step and anything blocking it. Filter by stage and owner.
4. **Where users came from:** organic search, direct, paid ads, referral, AI assistants, Reddit, email outreach and other.
5. **What we are building:** every initiative under Now, Next or Later.
6. **Open blockers**, the oldest first.
7. **The scorecard:** one row per initiative with its goal, metric, latest value, change and what is moving forward.

## One initiative

An initiative's page shows its stage on a stepper, blockers to scaling, whether you intend to scale it, next steps, the phases on a timeline, every metric against the time before, a chart of any metric month on month (and day by day for a number Outflare counts), the months as a table, a funnel when you pick a [saved funnel](/docs/guides/funnels/), and the updates. **Edit** opens everything on one page; nothing changes until you save.

## All brands

The same top numbers added up, then a priorities board (Now, Next, Later with brand, owner and stage), every open blocker across brands, the stage of every initiative by brand, and **Gaps**: channel types against brands, each cell *Running*, *Planned* or *Nothing*, so a brand with nothing planned for a channel stands out.

## Where each number comes from

Every number says where it is from and when it was refreshed.

- **Counted by Outflare.** A metric that follows a [saved trend](/docs/guides/trends/) is counted live from the brand's own data (visits, events, payments, connected ad accounts): the last 30 days against the 30 before.
- **Typed in.** A number Outflare can't read yet is typed in by month. It shows its latest month against the month before, and a month still running is marked *so far*.
- **Sample data.** When typed numbers stand in for a connection the brand hasn't added yet, say which one: they are marked *sample* everywhere they show, until that connection is connected in the brand's own account. Sample numbers are never shown as results.

## Share a brand's report by link

**Share link** on a brand's page makes one link to a read-only copy of that brand's report, for someone without an account. They see that brand only, with no menu and nothing to edit, and only the initiatives the whole company may see. Pick when it expires, make a new one to replace it, or take it back at any time. It is shown once, so copy it when you make it.

## Who sees what

Signed in, you see every brand your role lets you see, and All brands adds up those. Changing initiatives, the short version and the share link needs the right to manage goals; adding blockers and next steps the right to work on tasks. Someone who can't read analytics sees the initiatives without the counted numbers.

## For agents and developers

Agents read the report with the MCP tool `get_growth_report` and an initiative's numbers with `get_company_project_metrics`; `get_growth_brief` and `set_growth_brief` read and write the short version. The same data is in the API (`GET /v1/workspaces/{ws}/growth-report`) and in SQL (`work_projects`, `work_tasks`, `growth_briefs`).
