/** All page content, pre-rendered to static HTML at build time (SSG). */

export const features = [
  { title: 'Instant Activation', icon: 'bolt' },
  { title: 'Access ability', icon: 'access' },
  { title: 'Top Value', icon: 'tag' },
  { title: 'Premium IPTV & TV Streaming', icon: 'tv' },
  { title: 'UK-Based Support', icon: 'support' },
  { title: 'Premium Icons', icon: 'crown' },
  { title: 'Ad-Free Viewing', icon: 'adfree' },
  { title: 'Offline Viewing', icon: 'download' },
] as const;

export const plans = [
  {
    name: 'Trial',
    price: 'Free',
    priceValue: '0',
    duration: '24 Hours Free Trial',
    cta: 'Start Trial',
    features: ['HD Streaming', 'All Channels Access', 'Simultaneous Screens'],
  },
  {
    name: 'Basic',
    price: '£19',
    priceValue: '19',
    duration: '1 Month Subscription',
    cta: 'Subscribe Now',
    features: ['HD Streaming', '4K Ultra HD', 'Simultaneous Screens', 'Mobile Downloads'],
  },
  {
    name: 'Standard',
    price: '£34',
    priceValue: '34',
    duration: '6 Months Subscription',
    cta: 'Subscribe Now',
    tag: 'Most Popular',
    popular: true,
    features: ['HD Streaming', '4K Ultra HD', 'Simultaneous Screens', 'Mobile Downloads'],
  },
  {
    name: 'Premium',
    price: '£58',
    priceValue: '58',
    duration: '1 Year Subscription',
    cta: 'Subscribe Now',
    tag: 'Special Offer',
    tagClass: 'offer',
    fine: '* If any buy 1 year subscription 1st time 2 month subscription is free',
    features: ['HD Streaming', '4K Ultra HD', 'Simultaneous Screens', 'Mobile Downloads'],
  },
] as const;

export const devices = ['Smart TV', 'Web Player', 'iOS', 'Android', 'Consoles', 'Windows'] as const;

export interface Post {
  slug: string;
  img: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  description: string;
  text: string;
  body: string[];
}

export const posts: Post[] = [
  {
    slug: 'premium-iptv-tiers-guide',
    img: '/images/blog-tiers.jpg',
    alt: 'Person watching streaming tiers on a TV',
    width: 1000,
    height: 667,
    title: 'The Ultimate Guide to Premium IPTV Tiers 2026',
    description:
      'Everything you need to know about premium IPTV pricing tiers, streaming quality and new features — from the free 24-hour trial to the £58 yearly plan.',
    text: 'Everything you need to know about pricing, quality, and new features.',
    body: [
      'Premium IPTV tiers differ mainly in subscription length, picture quality and how many screens you can use at once. On this site the Trial gives you 24 hours free, Basic is £19 for 1 month, Standard is £34 for 6 months and Premium is £58 for a full year — with 2 extra months free the first time you buy the yearly plan.',
      'Every paid plan includes HD and 4K Ultra HD streaming, simultaneous screens and mobile downloads, so the longer plans simply bring the monthly cost down.',
    ],
  },
  {
    slug: 'discover-hidden-gems-premium-iptv',
    img: '/images/blog-gems.jpg',
    alt: 'Cinema screen showing a film',
    width: 1000,
    height: 667,
    title: 'Discover Hidden Gems on Premium IPTV',
    description:
      'Top underrated movies and series to stream this month from 28,000+ live channels, movies and international content in HD and 4K Ultra HD.',
    text: 'Top underrated movies and series you simply have to stream this month.',
    body: [
      'With 28,000+ live channels plus movies and international content, the best finds are often outside the obvious categories. Browse international movie channels late in the evening, check classic film sections for restored favourites, and use the guide to spot underrated series repeats.',
      'Ad-free, offline viewing on mobile makes it easy to catch up anywhere.',
    ],
  },
  {
    slug: '4k-ultra-hd-streaming-is-your-tv-ready',
    img: '/images/blog-4k.jpg',
    alt: 'Gaming and streaming setup in 4K',
    width: 1000,
    height: 667,
    title: '4K Ultra HD Streaming: Is Your TV Ready?',
    description:
      'The technical requirements you need to enjoy IPTV streams in perfect 4K Ultra HD quality — TV, HDMI and broadband checks explained.',
    text: 'The technical requirements you need to enjoy our streams in perfect 4K quality.',
    body: [
      'For perfect 4K you need a 4K TV or monitor, an HDMI port that supports HDCP 2.2, and a steady broadband connection — around 25 Mbps or faster is a good target.',
      'The Amazon Fire Stick 4K turns any TV into a smart entertainment hub, and every paid package here includes 4K Ultra HD alongside HD streaming.',
    ],
  },
];

/** Visible FAQ section — the same Q&As are emitted as FAQPage JSON-LD. */
export const faqs = [
  {
    q: 'How do I start the free trial?',
    a: 'Message us on WhatsApp and ask for the free 24-hour trial. Activation is instant, and the trial includes HD streaming with access to all channels.',
  },
  {
    q: 'How much do the Firestick packages cost?',
    a: 'Basic is £19 for 1 month, Standard is £34 for 6 months and Premium is £58 for 1 year. If you buy the 1 year subscription for the first time, 2 months are free.',
  },
  {
    q: 'Which devices can I watch on?',
    a: 'You can stream on Smart TV, Web Player, iOS, Android, consoles and Windows, as well as with the Amazon Fire Stick 4K on any TV.',
  },
  {
    q: 'What picture quality do I get?',
    a: 'Every paid plan includes HD streaming and 4K Ultra HD, with simultaneous screens and mobile downloads for offline viewing.',
  },
  {
    q: 'How many channels are included?',
    a: 'The subscription includes 28,000+ live channels, including sports, movies and international content, with 99.9% uptime servers and UK-based support.',
  },
] as const;
