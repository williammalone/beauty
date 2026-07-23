/**
 * Every person-specific string on the site lives here.
 * Swap these values and the whole site re-skins — no component edits needed.
 *
 * TODO: replace placeholder copy once subject details are confirmed.
 */

/**
 * Flip to true when the real copy, links, and photos are in.
 *
 * While false the site sends `noindex` — it can be deployed and shared, but
 * search engines won't index placeholder copy under her name. That's the part
 * that's hard to undo later: a cached "Hi, I'm Your Name" outranking the real
 * site for months.
 */
export const SITE_READY = false;

export const site = {
  name: "Your Name",
  shortName: "YN",
  tagline: "Nothing fancy. Just good.",
  role: "TODO — what she actually does",
  location: "TODO — city",
  email: "hello@example.com",

  meta: {
    title: "Your Name",
    description: "TODO — one honest line about who she is and what she makes.",
  },

  hero: {
    eyebrow: "TODO — role",
    heading: ["Nothing fancy.", "Just good."],
    body: "TODO — two sentences, plainspoken. What she wears, where she finds it, why anyone should care. Write it the way she'd say it out loud.",
    primaryCta: { label: "Shop the looks", href: "/looks" },
    secondaryCta: { label: "Straight from her", href: "/shop" },
  },

  about: {
    heading: "Hi, I'm Your Name",
    body: [
      "TODO — the short version. Where she's from, what she does, how she got into it.",
      "TODO — the part with personality. One specific, slightly odd detail beats three generic ones.",
    ],
    stats: [
      { value: "—", label: "TODO" },
      { value: "—", label: "TODO" },
      { value: "—", label: "TODO" },
    ],
  },

  contact: {
    heading: "Let's make something.",
    body: "For work, press, or just to say hi — the inbox is open.",
    cta: "Say hello",
  },

  socials: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "YouTube", href: "#" },
  ],

  // Hash links are prefixed with "/" so they also work from /looks and /shop.
  nav: [
    { label: "Looks", href: "/looks" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

export type Site = typeof site;
