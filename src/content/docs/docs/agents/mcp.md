---
title: Agents and MCP
description: The Outflare MCP server's tools, and how to run it on your own computer with an API token. To connect Claude, ChatGPT or Cursor, see Connect your AI.
sidebar:
  order: 1
---

Outflare is built so that an AI agent can do anything a person can, through the same API, with the same limits. Agents are a first-class client, not an afterthought bolted onto a UI.

There are two ways in. The MCP server is the quickest one for Claude, ChatGPT, Cursor and other MCP apps. Any other agent framework can use the API directly.

**Just want to connect your AI?** Use the hosted server at `https://app.outflare.ai/mcp`: no install, you sign in and approve the app. [Connect your AI](/docs/agents/connect/) has the steps for each app.

## The MCP server <span class="pill shipped">Shipped</span>

[`@outflare/mcp`](https://github.com/outflareai/outflare/tree/main/mcp) is an [MCP](https://modelcontextprotocol.io) server that gives an agent more than 1,100 tools over the API: run [playbooks](/docs/agents/playbooks/) with approvals, read and update the context of the brand it works on, check sending domains and mailbox warm-up, import leads, check them against the suppression list, build, preview and start sequences, see and change which mailboxes each sequence sends from, and read and answer replies.

It calls the same API with a scoped token, so:

- the agent can do only what its token's scopes allow;
- every email still goes through the [policy check](/docs/concepts/policy-check/), however the agent is prompted;
- every change is in the audit log under the token's name.

### Which tools your app sees

Outflare has well over a thousand tools, and apps cap or struggle with long lists: ChatGPT keeps only the first 200, and every listed tool takes room in the model's context on every message. So by default your app lists about 55 core tools (context, leads and records, sequences and the inbox, lifecycle email, reports and dashboards, connectors and playbooks) and three that reach everything else:

| Tool | What it does |
| --- | --- |
| `find_tools` | Search every Outflare tool by what you want to do, such as "check rankings". Each match says whether it only reads (`read_only`) |
| `call_read_tool` | Run any tool that only reads. It is marked read-only, so apps that ask before every change (such as Claude when your organization requires approval) run it without asking. It refuses tools that change things |
| `call_tool` | Run any tool, including ones that change things. Apps may ask you before each call |

A tool marked read-only can never change anything: Outflare refuses any request from one that isn't a read, a preview or a query, so letting reads run without asking is safe.

To list a whole area's tools up front as well, add groups to the address, separated by commas: `https://app.outflare.ai/mcp?tools=core,analytics,seo`. Each group with the core set stays under 180 tools, so it fits in every app. When running the server yourself, set `OUTFLARE_MCP_TOOLS=core,analytics,seo` instead.

| Group | Tools |
| --- | --- |
| `analytics` | Dashboards, insights (trends, funnels, retention, paths), saved queries and site analytics |
| `events` | Events and their plan, destinations, website visitors, recordings, heatmaps, errors and the consent banner |
| `experiments` | A/B tests and feature flags |
| `seo` | SEO sites, crawls, fixes, rankings, Search Console, page targets and SEO experiments |
| `ai_visibility` | How AI answers mention the brand: prompts, runs, samples and pages |
| `links` | Backlinks, link prospects, link building and link orders |
| `competitors` | Competitors, their pricing and search gaps |
| `ads` | Ad accounts, campaigns, keywords, conversions, audiences and ad findings |
| `tracking` | Attribution, tracking links, offers, landers, flows, traffic sources and postbacks |
| `email` | Lifecycle email: templates, broadcasts, topics, email domains and providers, journeys and kits |
| `outreach` | Cold email: sequences, the inbox, mailboxes, domains, senders, allocation, warm-up and suppressions |
| `leads` | Leads, lead lists, smart lists, ideal customer profiles and email finding and verification |
| `crm` | Customer records, fields, imports, merges, bulk edits, deals and meetings |
| `revenue` | Revenue, sales team, commissions, metrics, scores, routing, signals, rules, products and spend |
| `product` | The Product module: feedback and roadmap items, what shipped, release notes and where each release goes, and ship messages |
| `support` | Knowledge, help centres, the support inbox and assistant, chat widgets and review requests |
| `social` | Social accounts and posts, Reddit and reviews |
| `pr` | Digital PR: stories, pitches, journalists and news searches |
| `coverage` | Coverage: publishers, placements, agreements, invoices and reports |
| `partners` | Partners and affiliates: programs, rewards, payouts and portals |

To list every tool, use `?tools=all` (or `OUTFLARE_MCP_TOOLS=all`), for apps that search tools themselves, such as Claude Code.

### Run it on your computer

The hosted server at `/mcp` is the easy way ([Connect your AI](/docs/agents/connect/)). Run the server yourself instead when your app only starts local servers, or to pin it to one brand. It is not on npm yet. Build it from the repository (Node 18 or later):

```sh
git clone https://github.com/outflareai/outflare.git
cd outflare
pnpm install
pnpm --filter @outflare/sdk build && pnpm --filter @outflare/mcp build
```

Then configure it:

1. In the web app, open **API tokens** and create a token for the agent:
    - A reporting agent needs `workspace.read`, `mailboxes.read`, `leads.read`, `sequences.read` and `inbox.read`.
    - An agent that runs outreach also needs `leads.manage`, `sequences.manage` and `inbox.manage`, and `mailboxes.manage` to pause domains or change their limits.
    - An agent that works in Support needs `support.read`, and `support.manage` to answer customers.
    - To keep an agent inside one brand, choose that brand under **Which brands** when you create the token. It sees that brand's records plus anything shared, and changes only its brand's. See [Brands](/docs/guides/brands/#keep-people-and-tokens-to-some-brands).
    - To let it start [playbook runs](/docs/agents/playbooks/), add `agents.read` and `agents.run`. Never give it `actions.approve`: an agent doesn't approve changes.
    - For an outreach agent, also set its **sending limits**: a daily send budget across all the sequences it creates, the highest priority it may give a sequence, and whether it may take mailboxes from other sequences (off by default). See [Mailbox allocation](/docs/guides/mailbox-allocation/#agents).
2. Add the server to your client. The token already says which company it belongs to.

**Claude Code:**

```sh
claude mcp add outflare \
  -e OUTFLARE_URL=https://outflare.example.com \
  -e OUTFLARE_TOKEN=oft_... \
  -- node /path/to/outflare/mcp/dist/index.js
```

**Claude Desktop, Cursor and other clients** (for Claude Desktop, in `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "outflare": {
      "command": "node",
      "args": ["/path/to/outflare/mcp/dist/index.js"],
      "env": {
        "OUTFLARE_URL": "https://outflare.example.com",
        "OUTFLARE_TOKEN": "oft_..."
      }
    }
  }
}
```

Set `OUTFLARE_MCP_READ_ONLY=1` as well to register only the tools that change nothing.

### Tools

| Tool | What it does | Changes data |
| --- | --- | --- |
| `get_context` | Start here: what Outflare knows about the company, its memories and brands, and what is blocked. Pass `brand` to add that brand's context and memories. See [Memory and status](/docs/agents/memory/) | |
| `get_onboarding` | The [Get started](/docs/guides/getting-started/) steps (one brand, AI key, goal, website and DNS, tools, star and follow, first playbook, then team), each done or skipped, with the tool that does it | |
| `update_onboarding` | Pick what to do first, skip Get started steps, bring them back, or close the walk-through in the app | Yes |
| `get_status` | Everything stopping the company, worst first, with the tool that fixes each and who must act | |
| `list_memories` | Search the preferences, decisions and facts people and agents saved | |
| `update_context`, `remember`, `update_memory`, `forget` | Save the company context, remember something lasting, correct or forget a memory | Yes |
| `list_brands` | The brands the company markets, each with its website, domains, platforms and what it owns. Empty for a one-brand company | |
| `get_brand_context`, `update_brand_context` | Read or save what is true for one brand: about, audience, goals, voice, rules (added to the company's) and notes | Yes |
| `list_company_projects`, `list_goals`, `list_tasks`, `list_decisions`, their `get_`, `create_`, `update_` and `delete_` tools, `record_decision`, `get_goal_settings` | The company's and each brand's [projects, goals, tasks and decisions](/docs/guides/goals/), with who can see each one; agents see only what their person may see | Yes |
| `list_ideal_customer_profiles`, `get_ideal_customer_profile` | Who the company sells to: each profile's description, filters and brand | |
| `get_outcomes_report` | Cost per reply, meeting and won deal, for the company or by sequence or brand, with what is estimated or unpriced | |
| `list_meetings`, `list_deals` | Meetings and deals, with which sequence each counts for | |
| `list_spend`, `list_recurring_spend`, `list_spend_rates` | The spend ledger, recurring costs, and unit prices with usage still unpriced | |
| `list_outcome_syncs` | Each calendar and CRM source: last run and last error | |
| `get_overview` | Mailbox health and capacity, sends, replies, bounces, unread replies | |
| `list_mailboxes` | Sending mailboxes with status, daily limit, pool, and warm-up with its sequencer's score | |
| `get_mailbox` | One mailbox: status and last error, limits, pool, brand, stage, warm-up and sender | |
| `list_supplier_mailboxes` | A connected supplier's mailboxes (such as Cheap Inboxes), with import progress and why any failed | |
| `list_domains`, `get_domain` | Sending domains with health, issues and their fixes, DNS and blocklist results, settings and sending stats | |
| `list_sending_servers`, `get_sending_server` | Sending servers (shared SMTP host and IPs, such as an SMTP vendor's box or your own mail server) with IP blocklist results, health, shared limit and sending stats | |
| `get_infrastructure` | Mailboxes by stage (warming, ready, resting, retired), the ones not ready with why and until when, plans in progress | |
| `preview_infra_plan` | Try a goal ("10 domains, 30 mailboxes by the 14th") without saving: names, timeline, capacity, warnings | |
| `list_infra_plans`, `get_infra_plan` | Infrastructure plans, and every domain and mailbox in one with what is left to do | |
| `list_leads` | Search leads by email, name or company | |
| `get_lead` | One lead: fields, custom fields, lists, verification and suppression | |
| `list_lead_lists`, `get_lead_list` | Lead lists with sizes, search settings and the latest build | |
| `list_lead_list_members` | A list's leads with their fit score and reasons, best first | |
| `list_smart_lists`, `get_smart_list`, `list_smart_list_members` | Smart lists with their rules and size, and who is in one now | |
| `preview_smart_list` | How many people a smart list's rules pick, with a sample; nothing saved | |
| `list_data_providers` | Connected data providers that search, find emails or enrich, and the filters each understands | |
| `list_list_runs`, `get_list_run` | Builds, refreshes and enrichments: found, added, left out by reason, credits spent | |
| `get_lead_sources` | Which data provider a lead came from | |
| `check_recipients` | Ask the send policy whether addresses may be emailed, without sending | |
| `email_pattern` | The address shape a company domain uses, learned from this company's own data, with a confidence. Free | |
| `find_emails` | Propose the most likely work address for each person (name + company domain), with a confidence and a code. Free; up to 50 a call | |
| `verify_addresses` | Check a small batch cheapest tier first, rolling up to the company's own verifier only when needed; a per-address code matched by ref, up to 50 a call | Yes, *provider* |
| `list_suppressions` | Emails and domains that are never emailed | |
| `list_sequences`, `get_sequence` | Sequences with steps and counts | |
| `preview_sequence` | Render every step for one lead, with missing variables | |
| `list_enrollments` | The leads in a sequence and where each one is | |
| `list_messages` | Every send attempt, including ones the policy blocked and why | |
| `list_inbox`, `get_inbox_message` | Replies from every mailbox and connected sequencer, filtered by label group (hot, later, closed, automatic), source, tag or review, and the whole conversation with a lead | |
| `list_inbox_tags`, `list_inbox_views` | Reply tags with counts, and the inbox views people saved | |
| `get_reply_rules` | What happens when a reply gets a label, for the company or a sequence | |
| `list_webhook_event_types`, `list_webhooks`, `list_webhook_deliveries` | The events webhooks can send; the company's webhooks and their health; what was sent to one and how the receiver answered | |
| `list_events` | What happened since the last call: replies, bounces, opt-outs, paused mailboxes, held changes. Keep `next_after` and pass it back as `after` | |
| `list_logs`, `get_log` | Every API call in the company with status, duration, error code and who made it; filter by level, source, operation, tool and time, or look one up by the `request_id` an error returned. Needs `audit.read`. See [Logs](/docs/api/logs/) | |
| `list_jobs`, `get_job` | Background work (syncs, imports, DNS checks) and how it went; a call that queued work returns `job.id` to follow | |
| `import_supplier_mailboxes` | Import a supplier's mailboxes, named or all, with the same checks as a CSV | Yes |
| `sync_supplier_mailboxes` | Read a supplier account again now | Yes |
| `update_supplier_sync` | Turn automatic import or Google app passwords on or off, or set the daily limit for new imports | Yes |
| `get_sequence_mailboxes` | A sequence's mailboxes and why, sends a day needed versus allocated, and what blocked others | |
| `preview_mailbox_allocation` | Dry run: what the allocator would change now | |
| `get_allocation_attention` | Approvals, suggestions, shortages, follow-ups without a mailbox, unconfirmed senders, sequencer accounts needing a look | |
| `list_platforms` | Connected EmailBison, Instantly and Smartlead accounts: last read, first plan awaiting review, unconfirmed and conflicting mailboxes | |
| `list_allocation_changes` | Mailbox assignment history with reasons | |
| `list_senders`, `list_teams` | Who mailboxes send as, and the teams that own sequences and senders | |
| `list_actions`, `get_action` | [Agent actions](/docs/agents/actions/): every change your agents made, what waits for a person and what was decided | |
| `list_agent_runs`, `get_agent_run` | Runs of Outflare's agent: the goal, what each turn did and what its changes came to | |
| `list_missions`, `get_mission` | Retired [missions](/docs/agents/missions/), as history: goal, progress, limits and the notes on each | |
| `list_mission_actions`, `get_mission_action` | Changes a retired mission held or dry-ran, with decisions and results (history) | |
| `list_mission_calls`, `list_pending_approvals` | Every call made in a retired mission, and what retired missions held (changes waiting now: `list_actions`) | |
| `create_brand`, `update_brand` | Add a brand (a business with its own website), or change or archive one | Yes |
| `add_to_brand` | Move domains, mailboxes, lead lists, sequences or missions to another brand. Everything belongs to one brand, so `remove_from_brand` always refuses | Yes |
| `create_ideal_customer_profile`, `update_ideal_customer_profile` | Describe an ideal customer once (words and filters) for list scoring and the lead finder | Yes |
| `log_meeting`, `update_meeting` | Log a meeting, or correct its status, qualification or which sequence it counts for | Yes |
| `log_deal`, `update_deal` | Log or update a deal (synced deals keep their CRM fields) | Yes |
| `record_spend`, `delete_spend_entry` | Record a charge in money or units, with a `ref` so retries count once; delete one | Yes |
| `set_spend_rate`, `add_recurring_spend` | Price a unit; add a monthly or yearly cost | Yes |
| `sync_outcomes_now` | Read a calendar or CRM now | Yes |
| `set_warmup` | Turn warm-up on or off in a connected sequencer (EmailBison, Instantly, Smartlead) for mailboxes, a pool or all | Yes, sends |
| `add_domain` | Track a domain, such as one just bought, and check its DNS | Yes |
| `update_domain` | Pause or resume a domain, cap its daily sends, or set limits on all its mailboxes | Yes |
| `check_domain` | Re-check a domain's DNS and blocklists after a DNS change | Yes |
| `update_sending_server` | Pause or resume a sending server, cap its daily sends, set its IPs, or turn off the automatic blocklist pause | Yes |
| `check_sending_server` | Re-check a server's IPs against blocklists, for example after a delisting request | Yes |
| `create_infra_plan`, `update_infra_plan` | Draft or change a plan for domains and mailboxes; a draft buys nothing | Yes |
| `approve_infra_plan` | Start buying, on the user's own supplier account (needs `infrastructure.approve`) | Yes, spends |
| `mark_domains_bought`, `cancel_infra_plan` | Tell a manual plan its domains are bought; stop a plan | Yes |
| `move_mailboxes` | Move mailboxes between warming, ready, resting and retired, with a reason | Yes |
| `create_lead`, `import_leads_csv` | Add or update leads, one at a time or from CSV | Yes |
| `update_lead` | Change a lead's fields | Yes |
| `update_mailbox` | Pause or resume a mailbox, or change its name, daily limit, minimum gap or pool | Yes |
| `add_leads_to_list`, `remove_lead_from_list` | Put existing leads in a list, or take one out | Yes |
| `delete_lead` | Delete a lead; with `suppress: true` its address also goes on the suppression list (erasure requests) | Yes |
| `delete_record` | Erase a person or company for good, with their activity (erasure requests); with `suppress: true` their addresses go on the opt-out list first. Needs the record's `version` | Yes |
| `add_suppressions` | Never email these emails or domains again | Yes |
| `preview_lead_search` | One page of a people search at a data provider, nothing saved | Yes, provider |
| `create_lead_list`, `update_lead_list` | A manual list, or one built from a search with an email waterfall, fit scores, dedupe and credit caps | Yes, provider |
| `run_lead_list` | Build, refresh or enrich a list, within its caps | Yes, provider |
| `cancel_list_run` | Stop a run; leads already added stay | Yes |
| `create_smart_list`, `update_smart_list`, `refresh_smart_list` | Make or change a smart list, or update who is in it now | Yes |
| `delete_smart_list` | Delete a smart list; the people stay | Yes |
| `create_sequence`, `replace_sequence_steps` | Build a draft sequence and its steps | Yes |
| `update_sequence` | Change settings, or start, pause or archive | Yes, sends |
| `enroll_leads` | Add leads or a list to a sequence | Yes, sends |
| `stop_enrollment` | Stop emailing one lead in a sequence | Yes |
| `mark_inbox_read` | Mark a message read or unread | Yes |
| `reply_to_inbox_message` | Reply now, from the same mailbox and thread | Yes, sends |
| `create_webhook`, `update_webhook`, `delete_webhook` | Send events to a URL (signed, retried); change its events or turn it off; remove it | Yes |
| `test_webhook`, `redeliver_webhook` | Send a test event, or one delivery again, and see the result | Yes |
| `assign_mailboxes`, `release_mailboxes` | Move mailboxes to a sequence or free them; busy ones finish their follow-ups first | Yes |
| `lock_mailboxes` | Keep mailboxes on a sequence or team, or out of automatic allocation | Yes |
| `run_mailbox_allocation` | Allocate now instead of waiting for the next minute | Yes |
| `sync_platform` | Read a sequencer account now instead of within 5 minutes | Yes |
| `review_platform_plan` | Let allocation change a newly connected sequencer account, once the user agrees with its first plan | Yes |
| `decide_allocation_suggestion`, `undo_allocation_change` | Apply or decline a suggestion; undo a change | Yes |
| `create_sender`, `confirm_mailbox_sender` | Add a sender and confirm which mailboxes send as it | Yes |
| `resolve_orphaned_follow_ups` | Cancel, or hand to another mailbox, follow-ups whose mailbox is gone | Yes, sends |
| `update_ai_settings` | Choose the AI model Outflare's agent uses, its price and the monthly AI limit | Yes |
| `run_playbook` | Start a [playbook](/docs/agents/playbooks/) as a run of Outflare's agent, in copilot, autonomous or dry run mode | Yes |
| `write_to_agent_run`, `pause_agent_run`, `stop_agent_run` | Write instructions to a run, pause it, or end it for good | Yes |
| `list_connectors` | Services the company can connect (verification, sequencers to import from, mailbox suppliers, CRMs, data and more), with the fields each needs | |
| `request_connection`, `get_connection_request` | The usual way to connect anything: a one-time link the user opens to paste a key or sign in, so the agent never sees keys; then its status | Yes |
| `get_oauth_link` | A sign-in link for an OAuth connector | |
| `connect_integration`, `update_integration`, `test_integration`, `disconnect_integration` | Connect with credentials the agent already holds, rename or replace a key, sign in again, or remove an account | Yes |
| `list_integrations` | Connected accounts with status, the account found at sign-in and the last error; never the credentials | |
| `get_ai_settings`, `list_ai_models` | The AI model Outflare's agent uses with this month's AI spend, and the models a connected key can use | |
| `verify_emails` | Verify addresses, a lead list or every lead without a fresh result, with the connected verification service | Yes, *provider* |
| `list_verifications`, `verification_summary` | Verification results, and how many leads are verified, stale or unchecked | |
| `classify_email` | What kind of email domain an address or domain is (free, private, alias, throwaway, school, government, unknown), with the evidence and a suggested sign-up action | |
| `get_verification_settings`, `update_verification_settings` | Which service verifies and what happens to each result | Yes |
| `get_mailbox_activity` | One mailbox's emails sent, replies and bounces by day, with what a connected sequencer sent from it | |
| `get_mailbox_health`, `update_mailbox_health_settings` | Every mailbox graded worst first with the fix, and when mailboxes pause automatically | Yes |
| `preview_import`, `start_import`, `get_import` | Bring campaigns, leads and sending accounts over from Instantly or Smartlead: look first, import, check progress | Yes |
| `get_report` | Sends, contacts, bounces, replies and opt-outs for a period | |
| `list_members`, `triage_inbox_message` | Company members; label, assign, snooze, tag, close or flag a reply for review | Yes |
| `create_inbox_tag`, `update_inbox_tag`, `delete_inbox_tag` | Add, rename, recolour or delete a reply tag | Yes |
| `create_inbox_view`, `update_inbox_view`, `delete_inbox_view` | Save, change or delete a shared set of inbox filters | Yes |
| `set_reply_rules` | Choose what happens for a not now, an out-of-office or a referral, and which deal stage a labelled reply moves its deal to, for the company or a sequence | Yes |
| `add_reply_referral` | Add the person a reply refers you to as a lead, and optionally enrol them | Yes |
| `list_alerts` | What needs someone now: hot replies, hot website visitors, with the page that has each | |
| `get_alert_settings` | Who gets each kind of alert by email, and the kinds you muted | |
| `set_alert_settings` | Choose who gets a kind of alert by email and the Slack channel it posts to, for the workspace or a brand | Yes |
| `list_alert_channels` | The Slack channels your Slack can post alerts to | |
| `mute_alerts` | Mute or unmute a kind of alert for yourself | Yes |
| `list_tracking_domains`, `add_tracking_domain`, `check_tracking_domain` | Optional own domain for unsubscribe and click links, verified by CNAME | Yes |
| `list_analytics`, `get_analytics_summary` | Connected website analytics tools, and traffic across all of them for a period | |
| `get_site_analytics` | Your own tag's traffic for a brand: visitors, visits, page views, by day, with top pages, sources, websites, countries and devices | |
| `get_analytics_report` | One tool's traffic, pages, sources, search queries or events report | |
| `get_analytics_changes`, `get_analytics_catalog` | Start here: what changed on each website (headlines, period on period, movers, unusual days, SEO moves, gaps) and what each website can be asked. See [Analytics for agents](/docs/agents/analytics/) | |
| `get_analytics_overview`, `query_analytics_history`, `compare_analytics_tools` | Stored analytics history: every website across tools, history by day, tool or page/query, and one website's tools day by day | |
| `sync_analytics` | Copy analytics tools' latest numbers into Outflare now | Yes |
| `list_analytics_sites`, `set_analytics_site`, `update_analytics_site` | The sites or properties a connected analytics account can read, the default for live reports, and each site's domain and whether it syncs | Yes |
| `get_seo_overview` | Is each brand growing in search: weekly branded search, visitors, domain rating and links with up, down or flat trends, plus site health and open fixes; free | |
| `list_seo`, `get_seo_history` | DataForSEO and Ahrefs connections with their budget left, and stored weekly SEO snapshots (keywords with their previous position); free | |
| `get_seo_report` | A live SEO report for any domain: overview, keywords, backlinks, competitors or audit. Costs money within the connection's monthly budget (*provider*) | Yes |
| `update_seo_settings`, `sync_seo` | An SEO connection's domains, country, monthly budget and weekly snapshots; take a snapshot now (*provider*) | Yes |
| `list_seo_sites`, `add_seo_site`, `update_seo_site`, `delete_seo_site` | The websites OutflareBot audits: ownership, crawl settings and limits, latest crawl. See [Crawl and audit your sites](/docs/guides/site-audits/) | Yes |
| `verify_seo_site`, `start_crawl`, `get_crawl`, `list_crawls`, `stop_crawl` | Check the DNS record, meta tag or file that proves ownership; crawl a site and follow the crawl | Yes |
| `list_crawl_pages`, `get_crawl_page` | Every URL a crawl found: HTTP status, redirects, noindex, nofollow, robots.txt blocks, title, description, canonical, h1, hreflang, structured data, word count, links in and out | |
| `list_crawl_issues`, `get_crawl_issue` | A crawl's audit: the rules its pages break, by URL template, with why and how to fix each, and the pages behind one rule | |
| `list_fixes`, `update_fix` | The company's shared fixes list (site audits' and AI visibility's fixes): take a fix, mark it done (the next crawl or run checks), ignore it, or leave a note | Yes |
| `list_deploy_options`, `list_deploy_targets`, `add_deploy_target`, `update_deploy_target`, `remove_deploy_target`, `check_deploys`, `list_deploys` | Watch a [GitHub repository or Vercel project](/docs/integrations/deploys/) for production deploys, tied to the site it serves, and see when each website went live | Yes |
| `get_fix_prompt`, `verify_fix` | Hand a fix to a coding agent as a prompt, then report it live so a fresh crawl confirms it or opens it again | Yes |
| `list_fix_tickets`, `get_fix_ticket`, `get_fix_ticket_prompt` | Fixes grouped into tickets, one per problem and site with every page behind it: the AI-written brief (summary, why, the change, done when), search impact, related tickets and guidelines, and the ticket as a Markdown issue for a coding agent. See [Fix tickets](/docs/guides/site-audits/#fix-tickets) | |
| `write_fix_ticket`, `review_fix_ticket` | Have your own AI model write or rewrite a ticket (with feedback), then approve, reject or reopen it, saving the reason as a guideline | Yes |
| `list_fix_guidelines`, `create_fix_guideline`, `delete_fix_guideline` | The rules every ticket follows, for the company, a brand or a site | Yes |
| `get_site_indexability`, `list_indexability_pages` | A site's [indexability](/docs/guides/site-audits/#indexability): every page from the crawl, sitemaps, Search Console and an SEO tool, whether it can be indexed and whether Google indexed it, the issues and 90 days of history | |
| `start_fix`, `get_fix_autonomy`, `update_fix_autonomy` | [Fix autonomy](/docs/guides/fix-autonomy/): take a fix before changing the site, and choose how far agents may go on their own (copilot, rules or autonomous); redirect, canonical, indexing and robots fixes always wait for a person | Yes |
| `get_ai_visibility` | How often AI answers name each brand: mention rate, share of voice against competitors, position, cited pages, by model and week. See [AI visibility](/docs/guides/ai-visibility/) | |
| `get_ai_visibility_settings`, `update_ai_visibility_settings` | Which models AI visibility asks (on your own AI connections), answers per prompt, and its monthly limit | Yes |
| `list_ai_cohorts`, `create_ai_cohort`, `update_ai_cohort`, `delete_ai_cohort` | Prompt cohorts: a brand's questions, other names, competitors, locale and schedule | Yes |
| `list_ai_prompts`, `add_ai_prompts`, `update_ai_prompt`, `delete_ai_prompt` | The questions in a cohort | Yes |
| `run_ai_prompts`, `list_ai_runs`, `get_ai_run`, `stop_ai_run` | Ask every model a cohort's questions now (costs money on your AI key), follow the run, stop it | Yes |
| `list_ai_samples`, `get_ai_sample` | Each AI answer: model, text, brands named, pages cited, and which brand facts it agrees with or contradicts | |
| `list_ai_facts`, `add_ai_fact`, `update_ai_fact`, `delete_ai_fact` | What is true about each brand, and how often AI answers agree with or contradict each fact | Yes |
| `get_crawl_ai_access` | What a crawled site's robots.txt lets each AI search, user and training crawler read, and whether it has an llms.txt | |
| `get_ai_bot_hits` | How often AI crawlers requested each site, per crawler and day, from your own Cloudflare request logs | |
| `get_digest_settings`, `update_digest_settings`, `list_digests`, `preview_digest`, `send_digest` | The company's [daily or weekly digest](/docs/guides/digests/): when it is made, who gets it by email through your own provider, past digests, a preview, and one made now | Yes |
| `list_experiments`, `create_experiment`, `get_experiment`, `list_experiment_pages`, `start_experiment`, `stop_experiment`, `delete_experiment` | [SEO experiments](/docs/guides/seo-experiments/): split a site's pages into matched treatment and control groups, start measuring on the next deploy, and read the lift, p-value and verdict from your own Search Console data | Yes |

The tools that make email go out, the ones that can spend data provider credits (marked *provider*), and `approve_infra_plan`, which spends money, are marked as reaching the outside world in their MCP annotations, so clients that support it can ask you before running them.

A typical run looks like this:

1. `get_context`, with `brand` for the brand it works on
2. `get_overview`
3. `import_leads_csv` into a list
4. `check_recipients`
5. `create_sequence`
6. `preview_sequence` for a real lead
7. `enroll_leads`
8. `update_sequence` with `status: "active"`

## Any agent: the API with scoped tokens <span class="pill shipped">Shipped</span>

Any agent that can make HTTP requests can use Outflare without the MCP server:

1. Create an [API token](/docs/api/authentication/) for the agent with only the scopes it needs.
2. Point the agent at your instance's discovery document and contract:

    ```text
    https://outflare.example.com/.well-known/outflare.json
    https://outflare.example.com/v1/openapi.yaml
    ```

    The OpenAPI file describes every endpoint, parameter and scope, which is enough for an agent framework to generate tools from. The [TypeScript SDK](/docs/sdk/typescript/) is typed from the same file.

3. Read what it did in the audit log, where each action is recorded under the token's name.

For scripts and CI, the [command line client](/docs/agents/cli/) has every API operation as a command.

## Give feedback

If you are building agents for outbound, [open an issue](https://github.com/outflareai/outflare/issues) with the tools you need.
