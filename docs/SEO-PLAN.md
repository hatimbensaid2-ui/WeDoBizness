# WeDoBizness SEO launch notes

Canonical domain configured: https://wedobizness.com/. VERIFY this is the Search Console property and actual primary HTTPS domain before relying on the sitemap/canonical tags. The domain could not be fetched from the research environment.

Targets are search-intent hypotheses, NOT measured keyword volumes or rankings. Use Search Console's Queries and Pages reports to refine after Google crawls.

- Homepage: ecommerce agency (commercial)
- services.html: ecommerce growth services (commercial)
- method.html: ecommerce growth method (informational/commercial)
- ecommerce-conversion-rate-optimization.html: conversion rate optimization agency (commercial)
- shopify-funnel-optimization.html: shopify funnel optimization (commercial)
- ecommerce-retention-marketing.html: ecommerce retention marketing (commercial)
- ecommerce-media-buying.html: media buying agency (commercial)
- offers.html: ecommerce agency pricing (transactional)
- results.html: ecommerce growth case studies (evaluation)
- reviews.html: ecommerce agency client reviews (evaluation)
- faq.html: ecommerce growth agency questions (informational)
- apply.html: ecommerce growth support (transactional)
- blog/: ecommerce growth blog (informational hub)
- blog/ecommerce-conversion-rate-optimization-checklist.html: ecommerce conversion rate optimization (informational long tail)
- blog/shopify-sales-funnel-optimization.html: shopify sales funnel optimization (informational long tail)
- blog/ecommerce-retention-email-flows.html: ecommerce retention email flows (informational long tail)

On deployment: verify URLs return HTTP 200, canonical URL resolves, sitemap.xml and robots.txt publicly available. Submit https://wedobizness.com/sitemap.xml in Search Console if canonical host is confirmed. Request indexing for top pages individually as appropriate. Indexing is not guaranteed and search result descriptions may differ from meta descriptions.

Do not submit thank-you.html for indexing. If publicly accessible, consider noindex because it offers post-payment access.

## Keyword map, December 2026

One page per keyword. Before adding a page, check that no page below already targets the same search.

| Keyword | Page |
|---|---|
| meta ads library | blog/meta-ads-library-ecommerce-research.html |
| shopify collabs | shopify-collabs.html |
| ppc agency | ppc-agency.html |
| how much do facebook ads cost | facebook-ads-cost.html |
| aov meaning | aov-meaning.html |
| google ads agency | google-ads-agency.html |
| performance marketing agency | performance-marketing-agency.html |
| creative strategy | creative-strategy.html |
| ugc videos | ugc-videos.html |
| ecommerce agency | index.html (homepage) |
| email marketing agency | email-marketing-agency.html |
| how to calculate conversion rate | how-to-calculate-conversion-rate.html |
| media buying agency | ecommerce-media-buying.html |
| how to calculate roas | how-to-calculate-roas.html |
| upsell vs cross sell | blog/cross-sell-vs-upsell-ecommerce-guide.html |
| klaviyo email marketing | klaviyo-email-marketing.html |
| paid social | paid-social.html |
| product page | product-page-optimization.html |
| conversion rate optimization agency | ecommerce-conversion-rate-optimization.html |
| what is a good roas | what-is-a-good-roas.html |

The 20 question posts added on 2026-12-28 are listed by topic in `blog/index.html`.

## Article and landing page assets

- `assets/editorial.css`: layout and content blocks for articles, guides and landing pages (`<body class="ed">`).
- `assets/tools.js`: calculators, quizzes and the "On this page" highlight.
- `assets/art/*.svg`: illustrations. `assets/og/*.jpg`: 1200x630 share images with the same names.
- Benchmarks in the articles link to their source. Recheck them once a year.
