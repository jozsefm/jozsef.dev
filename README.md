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
```

## How it is published

- A pull request runs the checks in `.github/workflows/checks.yml`, and Cloudflare builds a preview address for it.
- A merge to `main` is built and published by Cloudflare's Git integration (Workers Builds). No deploy secret is stored in this repository.
- `wrangler.jsonc` tells Cloudflare to serve the `dist/` folder as static files.
- `public/_headers` sets the security headers, including the content security policy. The policy allows no inline styles or scripts and nothing from other origins, so fonts and images are served from the site itself.

In the Cloudflare dashboard the build command is `npm run build` and the deploy command is `npx wrangler deploy`.

## Layout

| Path | Holds |
| --- | --- |
| `src/pages` | Pages, the RSS feed and the homepage's animation values |
| `src/layouts`, `src/components` | The shared page frame, button and text link |
| `src/content/articles` | Articles, one Markdown file each |
| `src/styles/app.css` | The Tailwind theme: the brand's colors, type styles, spacing and breakpoints |
| `src/styles/drawing.css` | Rules for the classes inside the generated drawings, which cannot carry utilities |
| `src/brand` | The brand kit's drawing code and the build step that uses it |
| `src/site.js` | Name, slogan and contact details |
| `public` | Files served as they are: logo, favicon, headers, the theme and scroll motion scripts |

## Styling

Pages are styled with Tailwind utilities. Only the brand's values exist: `bg-paper`, `text-ink`, `text-blue`, the type styles `text-title`, `text-heading`, `text-subheading`, `text-lead`, `text-body`, `text-label`, `text-caption`, and the page column `wrap`. The dark theme follows the visitor's system setting through the color variables, so pages rarely need `dark:`.

## Scroll motion

`public/motion.js` puts the class `motion` on the page and adds `is-in` to a part the first time it scrolls into view. It only changes classes, so it fits the security policy; the movement is in the stylesheet.

- Mark a part with `data-reveal` and style its waiting state with the `pre:` variant, for example `pre:translate-y-4 pre:opacity-0` with a transition. `in-pre:` styles what is inside a waiting part.
- A building (`.jz-tower`) goes up floor by floor on its own. The rules are in `src/styles/drawing.css`.
- The approach section is the one place that follows the scroll: `data-story` holds steps (`data-step`), the buildings they raise (`data-plot`) and the figure that stays pinned (`data-pin`, with the `pin:` variant).
- Without scripts, in print, and for visitors who ask their device for less motion, nothing waits and every part shows complete. `npm run check:build` fails if a waiting state does not depend on the `motion` class.

## Writing an article

Add a Markdown file to `src/content/articles`. Its fields are `title` (up to 90 characters), `focus` (one to three words from the title, most important first), `note` (up to 15 words), `description`, `date` and `draft`. The build stops if a field breaks a limit or a focus word is not in the title. A draft shows with `npm run dev` and is left out of the published site. Remember that a draft pushed to this repository is still public.

## This repository is public

Do not commit secrets, client names, unpublished results or drafts that are not ready to be read by anyone.

## License

The code is licensed under Apache 2.0, see `LICENSE`.

The logo, the brand drawings, and the articles and other written content are not covered by that license. They remain the property of the site owner, all rights reserved.
