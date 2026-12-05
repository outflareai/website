---
title: FAQ
description: "Common questions about Outflare: who it is for, what it costs, hosted or self-hosted, sending email, mailboxes and warm-up, AI keys and licensing."
---

**What is Outflare?**
The open-source operating system for an online business: all your data in one place, AI agents do the work, and you approve. It starts with growth, bringing your website analytics, SEO, customer records, email, social and paid media into one company, with money, people and goals coming next, and gives your agents one API to work through. See the [introduction](/docs/).

**Who is it for?**
Founders of online businesses, and the teams around them, who want their company's data in one place, in their own database if they choose, and agents doing the work through a real API while they approve.

**How much does it cost?**
Nothing. Self-hosting is free, and Outflare Cloud is free during early access. You bring your own API keys and pay those providers directly. See [Pricing](/pricing/).

**Is there a hosted version?**
Yes: Outflare Cloud at [app.outflare.ai](https://app.outflare.ai/), free during early access. Or self-host the same engine with Docker Compose. [Open source and Cloud](/docs/project/open-source-and-cloud/) explains the difference.

**Can I send email with it?**
Yes. Cold email runs as [sequences](/docs/guides/sequences/) across your mailboxes, and product email such as receipts and onboarding goes out through your own Amazon SES, Postmark or Resend account ([lifecycle email](/docs/guides/lifecycle-email/)). Every email passes the [policy check](/docs/concepts/policy-check/) first.

**Does Outflare give me an AI or data provider key?**
No. Every company connects its own accounts for AI models, data providers and every other service, on Cloud and self-hosted alike, and pays those providers directly. A feature stays off until you connect what it needs. See [Connectors](/docs/integrations/connectors/).

**Which mailbox providers work?**
Google Workspace and Microsoft 365 are detected automatically. Any provider with SMTP and IMAP works if you give its servers in the CSV. Google Workspace and Microsoft 365 can also connect without passwords, through [OAuth or an admin connection](/docs/integrations/google-and-microsoft/). Mailboxes bought from Cheap Inboxes [import straight from your account](/docs/integrations/cheap-inboxes/), no CSV needed.

**How many mailboxes can it handle?**
One import takes up to 5000 mailboxes, and you can run as many imports as you like. The engine is a Go binary built for thousands of concurrent SMTP and IMAP connections, with Postgres as its only dependency.

**Does it warm up mailboxes?**
Through your sequencer. Outflare doesn't send warm-up mail itself: connect EmailBison, Instantly or Smartlead, and Outflare turns their [warm-up](/docs/guides/warmup/) on for your mailboxes and shows each one's warm-up score.

**Is it legal to send cold email with it?**
Outflare is a tool; the law depends on where you and your recipients are. Many jurisdictions, such as the US (CAN-SPAM), the EU and UK (GDPR and PECR) and Australia (Spam Act 2003), have rules about consent, identification and unsubscribing. The [opt-out list, contact basis](/docs/guides/who-can-be-emailed/), unsubscribe handling and policy check are there to help you comply, not to decide for you.

**How is it licensed?**
The engine and web app are AGPL-3.0; the SDKs and MCP server are Apache-2.0. See [Open source and licensing](/docs/project/license/).
