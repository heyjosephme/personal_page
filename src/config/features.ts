// Section/page feature toggles.
//
// Flip a flag to `false` to hide a section from the whole site: its nav +
// footer links disappear, home sections stop rendering, the page redirects to
// home, its dynamic detail pages aren't generated, and it's dropped from the
// sitemap. Flip back to `true` to restore it — no other edits needed.
export const features = {
  projects: false, // /projects (+ /projects/[id]), nav/footer links, home "Featured Projects"
  meet: true, // /meet (Cal.com booking link), footer link
  reading: true, // /reading (books from NeoDB, needs the NEODB_TOKEN secret), nav/footer links
  // Local dev only for now (`import.meta.env` is undefined when
  // astro.config.mjs imports this file, so these are off there too):
  sponsor: import.meta.env?.DEV ?? false, // /sponsor, footer link; waiting on the sponsor accounts
} as const;

export type Feature = keyof typeof features;
