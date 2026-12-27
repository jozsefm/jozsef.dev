# Brand kit files

`headlines.cjs` is the brand kit's `js/headlines.js`, copied unchanged and renamed so Node loads it as CommonJS. Do not edit it here. Change the kit, then copy the new file in.

The kit's stylesheets are not copied. The site is styled with Tailwind: the kit's tokens are the theme in `src/styles/app.css`, and the rules for the classes that `headlines.cjs` writes into its drawings are in `src/styles/drawing.css`. When the kit's `components.css` changes, carry the change over by hand.
