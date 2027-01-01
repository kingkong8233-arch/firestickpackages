import Hero3D from "@/components/Hero3D";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE_CONFIG } from "@/config/site";

const FEATURES = [
  "Instant Activation",
  "Access ability",
  "Top Value",
  "Premium IPTV & TV Streaming",
  "UK-Based Support",
  "Premium Icons",
  "Ad-Free Viewing",
  "Offline Viewing",
];

const PLANS = [
  {
    name: "Trial", price: "Free", duration: "24 Hours Free Trial", cta: "Start Trial",
    features: ["HD Streaming", "All Channels Access", "Simultaneous Screens"],
  },
  {
    name: "Basic", price: "£19", duration: "1 Month Subscription", cta: "Subscribe Now",
    features: ["HD Streaming", "4K Ultra HD", "Simultaneous Screens", "Mobile Downloads"],
  },
  {
    name: "Standard", price: "£34", duration: "6 Months Subscription", cta: "Subscribe Now",
    tag: "Most Popular", popular: true,
    features: ["HD Streaming", "4K Ultra HD", "Simultaneous Screens", "Mobile Downloads"],
  },
  {
    name: "Premium", price: "£58", duration: "1 Year Subscription", cta: "Subscribe Now",
    tag: "Special Offer", offer: true,
    fine: "* If any buy 1 year subscription 1st time 2 month subscription is free",
    features: ["HD Streaming", "4K Ultra HD", "Simultaneous Screens", "Mobile Downloads"],
  },
];

const POSTS = [
  {
    img: "/images/blog-tiers.jpg", alt: "Person watching streaming tiers on a TV",
    title: "The Ultimate Guide to Premium IPTV Tiers 2026",
    text: "Everything you need to know about pricing, quality, and new features.",
  },
  {
    img: "/images/blog-gems.jpg", alt: "Cinema screen showing a film",
    title: "Discover Hidden Gems on Premium IPTV",
    text: "Top underrated movies and series you simply have to stream this month.",
  },
  {
    img: "/images/blog-4k.jpg", alt: "Gaming and streaming setup in 4K",
    title: "4K Ultra HD Streaming: Is Your TV Ready?",
    text: "The technical requirements you need to enjoy our streams in perfect 4K quality.",
  },
];

const DEVICES = ["Smart TV", "Web Player", "iOS", "Android", "Consoles", "Windows"];

export default function Home() {
  return (
    <main id="home">
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="badge">Great service Available Now!</span>
            <h1>Stream Your Favorites, <em>Your Way.</em></h1>
            <div className="hero-actions">
              <a className="btn btn-white" href="#pricing">View Packages</a>
              <WhatsAppButton className="btn btn-outline" message="Hi, I would like to start the free 24-hour trial.">
                Start Free Trial
              </WhatsAppButton>
            </div>
            <p className="hero-note">
              28,000+ live channels, sports &amp; movies in HD and 4K Ultra HD — instant activation, UK-based support.
            </p>
          </div>
          <Hero3D />
        </div>
      </div>

      <section className="features" aria-labelledby="features-title">
        <div className="wrap">
          <p className="kicker">Why choose us</p>
          <h2 id="features-title">Key Features</h2>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div className="feature" key={f}>
                <div className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" /></svg>
                </div>
                <h3>{f}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="firestick-title">
        <div className="wrap split">
          <div className="device-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/firestick.png" alt="Amazon Fire TV Stick 4K" />
          </div>
          <div>
            <p className="kicker">Fire Stick Packages in UK</p>
            <h2 id="firestick-title">Amazon Fire Stick 4K</h2>
            <p className="lead">
              Convert Any TV Into a Smart Entertainment Hub. Enjoy crystal-clear HD, Full HD, and 4K
              quality for the ultimate viewing experience.
            </p>
            <WhatsAppButton message="Hi, I would like to buy the Amazon Fire Stick 4K package.">Buy Now</WhatsAppButton>
            <div className="stats">
              <div className="stat"><b>100%</b><span>UK Based</span></div>
              <div className="stat"><b>28,000+</b><span>Live TV Channels</span></div>
              <div className="stat"><b>99.9%</b><span>Uptime Servers</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="best" aria-labelledby="best-title">
        <div className="wrap split">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sports.jpg" alt="Football stadium during a live match" />
          <div>
            <p className="kicker">Premium UK IPTV Subscription · Fire Stick Packages in UK</p>
            <h2 id="best-title">Best UK IPTV Subscription</h2>
            <p className="channels">28,000+ CHANNELS</p>
            <p className="lead">
              Welcome to firestickpackagesstore.uk, the UK&apos;s leading IPTV provider. Stream 28,000+
              live channels including Sky Sports, BT Sport, movies, and international content in 4K
              Ultra HD quality with 99.9% uptime and zero buffering.
            </p>
            <ul className="devices" aria-label="Supported devices">
              {DEVICES.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <WhatsAppButton message="Hi, I would like to buy a UK IPTV subscription.">● Buy Now ●</WhatsAppButton>
          </div>
        </div>
      </section>

      <section id="pricing" aria-labelledby="pricing-title">
        <div className="wrap">
          <p className="kicker">Pricing Plans</p>
          <h2 id="pricing-title">Best Prices you&apos;ll get for 24/7 Live Channels</h2>
          <div className="pricing-grid">
            {PLANS.map((p) => (
              <article className={`plan${p.popular ? " popular" : ""}`} key={p.name}>
                {p.tag && <span className={`tag${p.offer ? " offer" : ""}`}>{p.tag}</span>}
                <h3>{p.name}</h3>
                <div className="price">{p.price}</div>
                <p className="duration">{p.duration}</p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                {p.fine && <p className="fine">{p.fine}</p>}
                <WhatsAppButton message={`Hi, I would like the ${p.name} (${p.price}, ${p.duration}) package.`}>
                  {p.cta}
                </WhatsAppButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="blog" id="blog" aria-labelledby="blog-title">
        <div className="wrap">
          <p className="kicker">Guides &amp; tips</p>
          <h2 id="blog-title">Blog &amp; Articles</h2>
          <div className="blog-grid">
            {POSTS.map((p) => (
              <article className="post" key={p.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.alt} />
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact-box">
            <div>
              <p className="kicker">Get started today</p>
              <h2 id="contact-title">Contact Us</h2>
              <p className="lead">
                Message us on WhatsApp for instant activation, or email us and we will get back to you.
              </p>
              <p className="contact-lines">
                WhatsApp / Phone: <b>{SITE_CONFIG.phoneDisplay}</b><br />
                Email: <b>{SITE_CONFIG.email}</b>
              </p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <WhatsAppButton className="btn btn-green" message="Hi, I have a question about your Firestick packages.">
                Chat on WhatsApp
              </WhatsAppButton>
              {SITE_CONFIG.email.includes("@") ? (
                <a className="btn btn-outline" href={`mailto:${SITE_CONFIG.email}`}>Send an Email</a>
              ) : (
                <span className="btn btn-outline" aria-disabled="true">Email: {SITE_CONFIG.email}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton className="wa-float" message="Hi, I have a question about your Firestick packages.">
        ✆
      </WhatsAppButton>
    </main>
  );
}
