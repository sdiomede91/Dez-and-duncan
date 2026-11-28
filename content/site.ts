// ─────────────────────────────────────────────────────────────
// All site copy and the work gallery live here.
// Edit this file to change words, add work, or add social links.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Dez & Duncan",
  email: "dezandduncan@gmail.com",
  description:
    "Dez & Duncan makes images, ads and short videos for small businesses, with the polish the big brands pay for.",
  // Add a URL to make a link appear in the footer. Empty ones stay hidden.
  social: [
    { label: "Instagram", url: "" },
    { label: "Facebook", url: "" },
    { label: "TikTok", url: "" },
  ],
};

// ── Selected Work ────────────────────────────────────────────
// To add real work:
//   1. Upload the image (or .mp4 video) to /public/work/
//   2. Set `src` to "/work/your-file.jpg" and update title, client and alt.
// Items without a `src` show as labeled placeholders.
// `size` controls the layout: "wide" | "tall" | "square".

export type WorkItem = {
  title: string;
  kind: "Product image" | "Lifestyle image" | "Social ad" | "Short-form video";
  client?: string;
  src?: string;
  alt?: string;
  size: "wide" | "tall" | "square";
};

export const work: WorkItem[] = [
  { title: "Signature product, styled for the menu", kind: "Product image", size: "wide" },
  { title: "Weekend promo for Instagram Stories", kind: "Social ad", size: "tall" },
  { title: "Your shop on a busy Saturday", kind: "Lifestyle image", size: "square" },
  { title: "15-second Reel for a new arrival", kind: "Short-form video", size: "square" },
  { title: "Holiday offer, sized for every feed", kind: "Social ad", size: "square" },
];

// ── Services ─────────────────────────────────────────────────

export const services = [
  {
    label: "Images",
    title: "Product & lifestyle images",
    body: "Clean product shots and natural, lived-in scenes, built from the photos you already have. Use them on your website, menu, signs and listings.",
    goodFor: ["New products and menus", "Online shops and delivery apps", "Seasonal refreshes"],
  },
  {
    label: "Ads",
    title: "Social ads",
    body: "Ads sized for Instagram, Facebook and Google, with short, clear copy that sounds like you. Made to stop the scroll without looking loud.",
    goodFor: ["Sales and promotions", "Openings and events", "Holiday pushes"],
  },
  {
    label: "Video",
    title: "Short-form video",
    body: "Quick videos for Reels, TikTok and Stories. Movement gets noticed, and you don't need a film crew or a free afternoon to get it.",
    goodFor: ["Showing off what you make", "Announcing something new", "Keeping your feed alive"],
  },
];

// ── How it works ─────────────────────────────────────────────

export const steps = [
  {
    title: "Share your business",
    body: "Tell us what you sell and send a link to your website or Instagram. A few phone photos help, but they aren't required.",
  },
  {
    title: "We create",
    body: "AI tools do the heavy lifting on the first drafts. Then a person with a trained eye picks, fixes and finishes every piece. Nothing goes out that we wouldn't put our name on.",
  },
  {
    title: "You decide",
    body: "Look over the work. Keep what you like, ask for changes, or pass. The first samples are free, with no obligation.",
  },
];
