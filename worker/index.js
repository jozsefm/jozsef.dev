// Cloudflare serves the built files itself and asks this Worker only when no
// file matches the address. The answer is the usual "not found" page, marked
// as not to be kept. Without that, the year-long lifetime that public/_headers
// gives /_astro/* also covers a missing file: a picture requested in the
// moment a new version goes live would stay missing in browsers and in
// Cloudflare's cache long after it is there.
export default {
  async fetch(request, env) {
    const page = await env.ASSETS.fetch(request);
    if (page.ok) return page;
    const answer = new Response(page.body, page);
    answer.headers.set('Cache-Control', 'no-store');
    return answer;
  },
};
