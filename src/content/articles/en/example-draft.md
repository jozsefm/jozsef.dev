---
title: Measure the work before the tool
focus: [Measure, work]
note: An example article that shows the layout. It is a draft and is never published.
description: An example article that shows how articles are written and laid out on this site.
date: 2026-12-27
draft: true
---

This is an example. It is marked `draft: true`, so it appears while working on the site locally and is left out of the published site.

## How an article is written

An article is one Markdown file in `src/content/articles/en`. Its Hungarian version has the same file name in the `hu` folder. The block at the top carries its fields:

- `title`: up to 90 characters, best under 40.
- `focus`: one to three words from the title, most important first. They become the buildings.
- `note`: one sentence of up to 15 words, for the LinkedIn image.
- `description`: the summary shown in the article list and in link previews.
- `date`: the publishing date.

The build stops with a clear message if a field is missing, or a focus word is not in the title.

## What the text can hold

Paragraphs keep to a comfortable line length. Technical terms are explained the first time they appear.

> A quotation is set apart like this.

Code is set in Geist Mono:

```rego
deny if agent.approver == null
```

1. Numbered steps
2. look like this.
