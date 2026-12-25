---
title: "Privacy"
description: "How universalmemoryprotocol.io counts website visits, and what you can turn off."
---

This page is about the documentation website, `universalmemoryprotocol.io` and
`www.universalmemoryprotocol.io`. It describes what we learn from a visit to these
pages, and nothing else.

We count page views with a self-hosted [Umami](https://umami.is) instance that we
run ourselves at `insights.applifyer.com`, so the visit request goes to our own
server rather than to an advertising platform. Each visit contributes one counted
page view: which page was opened, the referring site, and a rough device picture -
browser, screen size, browser language, and an approximate location. We read those
numbers in aggregate to see which pages people actually open and where they came
from, which is how we decide what to write next.

In addition to page views, the counter records only a fixed set of anonymous
conversion clicks on the homepage hero and specification card (for example,
reading the spec or opening the quickstart), each tagged only with its page
location. It does not track form input or any other clicks, and it sends no
event data. It sets no cookies. The tracked page URL
retains only the standard campaign tags `utm_source`, `utm_medium`, `utm_campaign`,
`utm_term`, and `utm_content` for attribution. Other query parameters and the `#`
fragment are removed from tracked page addresses.

You have a choice. If your browser sends a Do Not Track signal, the script stays
off, and blocking `insights.applifyer.com` in a content blocker works just as well.
The documentation is static HTML and needs neither of them, so every page, this one
included, reads exactly the same either way.

This site is operated by Edi Hasaj. Questions about this page are welcome as an
issue on the project's [GitHub](https://github.com/edihasaj/universal-memory-protocol).
