# Public discovery: SEO and AEO/GEO

Treat discoverability as product quality for public-facing applications and websites. Identify the public pages intended for discovery, their audiences, canonical identities, and the questions or tasks their content serves. Record deliberately excluded routes and their purpose.

## Publish useful, accessible content

Provide meaningful public text, clear headings, descriptive titles and metadata, canonical URLs, internal links, and appropriate sitemap and crawl/index configuration. Use the framework's supported rendering so important content is available to the intended crawlers and readers. Preserve responsive page experience, accessibility, and performance.

Make entities and answers clear: explain the subject, provide direct useful information, organize related facts, and include accurate attribution or supporting sources where the content needs them. Keep visible content and machine-readable representations consistent.

Read current guidance for the target search and answer surfaces. [Google's AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) builds on SEO fundamentals, crawlable text, page experience, and accurate structured data. Select requirements from authoritative guidance and measure actual discovery separately from technical readiness.

## Schema.org JSON-LD

Include appropriate Schema.org JSON-LD on public-facing pages. Choose types that accurately describe the page and its visible entities, with stable identifiers and URLs. Use richer types when the actual content supports them.

Use [Schema.org](https://schema.org) for vocabulary and the search service's documentation for its supported rich-result requirements. For Google, read the [structured-data guide](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) and the relevant feature's required and recommended properties.

Generate structured data from the same authoritative content as the visible page. Preserve factual accuracy and use the framework's supported safe serialization. Keep page-specific data scoped to the correct canonical page.

## Verify and observe

Check served or rendered pages for expected content, metadata, links, canonical URLs, intended indexability, and valid JSON-LD. Exercise templates with relevant missing and variable content. Validate vocabulary with the [Schema.org validator](https://validator.schema.org) and applicable Google features with the [Rich Results Test](https://search.google.com/test/rich-results).

Use actual search-service observations for crawling, indexing, rich-result appearance, and answer-engine citations. Report those outcomes separately from local markup and rendering checks. Where deployment serving affects the claim, inspect the deployed page under the project's authorization.

Completion: public content is useful and technically discoverable, its structured data accurately matches the page, relevant validators and checks were exercised, and reported discovery outcomes reflect actual observations.
