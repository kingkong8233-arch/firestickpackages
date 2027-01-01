/** Blog categories — each gets its own page at /blog/category/<slug>/ */
export const categories = [
  {
    name: 'Tutorials',
    slug: 'tutorials',
    description:
      'Step-by-step Firestick and IPTV tutorials: setup guides, installation walkthroughs and fixes for common streaming problems.',
  },
  {
    name: 'News',
    slug: 'news',
    description:
      'The latest Firestick, IPTV and UK streaming news, updates and announcements from Firestick Packages.',
  },
  {
    name: 'Reviews',
    slug: 'reviews',
    description:
      'Honest Firestick and IPTV reviews and comparisons: devices, apps, channels and packages tested for UK viewers.',
  },
  {
    name: 'Education',
    slug: 'education',
    description:
      'Learn how IPTV and Firestick streaming work: plain-English explainers on quality, legality, VPNs and getting the best picture.',
  },
  {
    name: 'Politics',
    slug: 'politics',
    description:
      'UK streaming policy, regulation and industry politics affecting Firestick and IPTV viewers.',
  },
] as const;

export type Category = (typeof categories)[number];

export const categorySlug = (name: string) =>
  categories.find((c) => c.name === name)?.slug ?? name.toLowerCase().replace(/\s+/g, '-');
