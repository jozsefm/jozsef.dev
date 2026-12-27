# jozsef.dev

The source of [jozsef.dev](https://jozsef.dev), a static site built with [Astro](https://astro.build) and served by Cloudflare Workers.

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
| `src/pages` | Pages |
| `src/layouts` | The shared page frame |
| `src/styles` | Brand tokens and site layout |
| `src/brand` | The brand kit's drawing code and component styles, and the build step that uses them |
| `public` | Files served as they are: logo, favicon, headers |

## This repository is public

Do not commit secrets, client names, unpublished results or drafts that are not ready to be read by anyone.

## License

The code is licensed under Apache 2.0, see `LICENSE`.

The logo, the brand drawings, and the articles and other written content are not covered by that license. They remain the property of the site owner, all rights reserved.
