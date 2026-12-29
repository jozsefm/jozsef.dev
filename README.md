# jozsef.dev

The source of [jozsef.dev](https://jozsef.dev), a static site built with [Astro](https://astro.build), styled with [Tailwind CSS 4](https://tailwindcss.com) and served by Cloudflare Workers.

## Work on it

Node 22 is required.

```sh
npm ci
npm run dev      # local site at http://localhost:4321
npm run check    # type and template checks
npm test         # tests of the brand drawing
npm run build    # writes the site to dist/
npm run check:build   # checks the built pages against the security policy
npm run pdf      # makes the PDFs of the case studies again
```

## How it is published

- A pull request runs the checks in `.github/workflows/checks.yml`, and Cloudflare builds a preview address for it.
- A merge to `main` is built and published by Cloudflare's Git integration (Workers Builds). No deploy secret is stored in this repository.
- `wrangler.jsonc` tells Cloudflare to serve the `dist/` folder as static files.
- `worker/index.js` answers only when no file matches the address. It sends the not-found page marked as not to be kept, so a file asked for in the moment of a deploy does not stay missing in browsers.
- `public/_headers` sets the security headers, including the content security policy. The policy allows no inline styles or scripts and nothing from other origins, so fonts and images are served from the site itself.

In the Cloudflare dashboard the build command is `npm run build` and the deploy command is `npx wrangler deploy`.

## Layout

| Path | Holds |
| --- | --- |
| `src/pages/[...locale]` | Pages, the RSS feed and the homepage's animation values, built once per language |
| `src/i18n` | Every word the site shows, one file per language |
| `src/layouts`, `src/components` | The shared page frame, button and text link |
| `src/content/articles` | Articles, one Markdown file each, in a folder per language |
| `src/content/cases` | The example case studies, one Markdown file each, in a folder per language |
| `src/components/case` | The infographics of the case studies and their rows on the homepage |
| `src/print` | The page the PDF of the case studies is printed from, not part of the site |
| `src/illustrations` | The illustrations of the articles and case studies, each in a light and a dark version, with their descriptions |
| `src/styles/app.css` | The Tailwind theme: the brand's colors, type styles, spacing and breakpoints |
| `src/styles/drawing.css` | Rules for the classes inside the generated drawings, which cannot carry utilities |
| `src/brand` | The brand kit's drawing code and the build step that uses it |
| `src/site.js` | Name and contact details |
| `public` | Files served as they are: logo, favicon, headers, the theme, scroll motion and reading position scripts, and the rules for fetching pages early |

## Styling

Pages are styled with Tailwind utilities. Only the brand's values exist: `bg-paper`, `text-ink`, `text-blue`, the type styles `text-title`, `text-heading`, `text-subheading`, `text-lead`, `text-body`, `text-label`, `text-caption`, and the page column `wrap`. The dark theme follows the visitor's system setting through the color variables, so pages rarely need `dark:`.

## Languages

The site is in English (at the root) and Hungarian (under `/hu`). It uses Astro's own i18n routing, set in `astro.config.mjs`, with no extra package.

- The words are in `src/i18n/en.ts` and `src/i18n/hu.ts`. English sets the shape; `npm run check` fails when the Hungarian file misses an entry. Pages read them with `useCopy(locale)` and build links with `localUrl(locale, '/articles')`.
- A page in `src/pages/[...locale]` is built once per language. Each page names its other language to search engines (`hreflang`, also in the sitemap), and the header carries the switch.
- The slogan is not translated word for word. Each language names its own `focus` words, in the order plan, work, result, with its own captions and labels for the drawing. `npm test` draws both.
- A hyphenated word such as "AI-t" never breaks across lines: `src/i18n/index.ts` adds an invisible joiner. `astro.config.mjs` does the same for the short endings in Hungarian articles and case studies.
- An article is written per language: `src/content/articles/en/name.md` and `src/content/articles/hu/name.md` with the same file name are one article. An article in one language only is fine: the Hungarian article list and homepage also list an article written only in English, marked "English", and link to its English page. The language switch on such an article leads to the other language's article list.
- To add a language: add its code to `languages` in `astro.config.mjs`, to the sitemap options there, to `src/i18n/index.ts` and to `scripts/check-build.mjs`, and write its file in `src/i18n`.

## Scroll motion

`public/motion.js` puts the class `motion` on the page and adds `is-in` to a part the first time it scrolls into view. It only changes classes, so it fits the security policy; the movement is in the stylesheet.

- Mark a part with `data-reveal` and style its waiting state with the `pre:` variant, for example `pre:translate-y-4 pre:opacity-0` with a transition. `in-pre:` styles what is inside a waiting part.
- A building (`.jz-tower`) goes up floor by floor on its own. The rules are in `src/styles/drawing.css`.
- The approach section is the one place that follows the scroll: `data-story` holds steps (`data-step`), the buildings they raise (`data-plot`) and the figure that stays pinned (`data-pin`, with the `pin:` variant).
- Without scripts, in print, and for visitors who ask their device for less motion, nothing waits and every part shows complete. `npm run check:build` fails if a waiting state does not depend on the `motion` class.

## Page changes

Every page is a separate file, and a link loads the next one in full. The browser hides that: it blends the old page into the new one while the header stays still. There is no client-side router, so scripts run once per page as usual.

- The blend is the browser's own cross-document view transition, set under "Page changes" in `src/styles/app.css`. A browser without it, or a visitor who asks for less motion, gets a plain page change.
- `public/speculation-rules.json`, named in a header in `public/_headers`, tells Chrome and Edge to fetch a page when the visitor points at its link. It only fetches; the page's scripts do not run until the visit, so it adds nothing to the analytics.
- The logo, the theme, motion and reading scripts and `home-motion.css` have fixed names and are cached for a short while. A change to them can take up to ten minutes (a day for the logo) to reach a returning visitor.
- A link from another page to a part of the homepage lands there at once: the first drawing waits for the whole page down to the footer (`rel="expect"` in the layout), and `public/motion.js` makes the jump just before it. Smooth scrolling starts after loading, when the same script adds the class `settled`.
- In the header, links to parts of the homepage stand together, and links to other pages stand apart after the thin line. Keep new entries on the right side of it.

## Writing an article

Add a Markdown file to `src/content/articles/en` (and, for Hungarian, one with the same name to `src/content/articles/hu`). Its fields are `title` (up to 90 characters), `focus` (one to three words from the title, most important first), `note` (up to 15 words), `description`, `date` and `draft`. When two articles share a day, give the newer one a time as well (`2026-12-28T14:00:00Z`), so that it opens the list. The build stops if a field breaks a limit or a focus word is not in the title. A draft shows with `npm run dev` and is left out of the published site. Remember that a draft pushed to this repository is still public.

The article list at `/articles` opens with the newest article and shows the others in three columns; the homepage shows the newest three. Both use `src/components/ArticleCard.astro`. The menu entry and the homepage block appear once one article is published.

The table of contents and the reading line at the top of the window need no markup either. The contents list the `##` headings, from three up, so keep those short; deeper headings are left out. From 1280px wide the list stands beside the text (`src/components/TableOfContents.astro`), and below that it is a bar that opens. `public/reading.js` marks the section being read; without scripts the links still work.

A Markdown table needs no extra markup. It may be wider than the text, and on a narrow screen it scrolls sideways on its own. The reading time is counted from the text at 220 words a minute.

### Its illustration

Each article has its own illustration, shown beside the title on its page and on every card. Add two pictures of 1920 by 1200 pixels to `src/illustrations`, named after the article's file: `name.light.avif` and `name.dark.avif`. Then describe the picture in each language in `src/illustrations/index.ts`. The build makes the smaller sizes, and stops if one of the three is missing. An article without an illustration shows the drawing of its title.

## The example case studies

Three invented companies show how the method on the homepage works. They have a section on the homepage (`#case-studies`), a page that lists them (`/case-studies`), a page each, and one PDF per language with all three.

- Each is a Markdown file in `src/content/cases/en` and one with the same name in `src/content/cases/hu`. The fields hold everything the infographics show, and `src/content.config.ts` says what each one means. The text says where an infographic stands with a line of its own: `{{steps}}`, `{{messages}}`, `{{figures}}`, `{{results}}` or `{{published}}`.
- The companies and their figures are invented, and it has to stay visible. The disclaimer stands at the top of each page and in the PDF, and every infographic with invented figures carries the label "Invented for this example" inside its frame. Only `published` has no label: it holds real figures, each with its source.
- Each needs an illustration, as an article does. The list page uses the pictures named `case-studies`.
- After a change to the text or the infographics, run `npm run pdf` and commit the new files in `public`. It prints `src/print/case-studies.astro` with Chromium and needs Playwright (`npm install --no-save playwright && npx playwright install chromium`). `npm run check:build` fails when the text has changed since the PDF was made. It does not notice a change to the infographics alone.

## This repository is public

Do not commit secrets, client names, unpublished results or drafts that are not ready to be read by anyone.

## License

The code is licensed under Apache 2.0, see `LICENSE`.

The logo, the brand drawings, the illustrations, and the articles, case studies, PDFs and other written content are not covered by that license. They remain the property of the site owner, all rights reserved.
