import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: "Firestick Packages - Unlock 1000+ Channels, Sports & Movies",
  description:
    "Premium UK IPTV subscription with 28,000+ live channels including Sky Sports, BT Sport, movies and international content in 4K Ultra HD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header>
          <div className="wrap nav">
            <a className="logo logo-row" href="#home" aria-label="IP TV Packages Amazon Firestick — home">
              <span className="flame" aria-hidden="true"><i /></span>
              <span>
                <small>IP TV PACKAGES</small>
                <strong>AMAZON FIRESTICK</strong>
              </span>
            </a>
            <nav className="main" aria-label="Main">
              <a className="active" href="#home">Home</a>
              <a href="#pricing">Pricing</a>
              <a href="#blog">Blog</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="head-contact" aria-label="Contact details">
              <span>WhatsApp: <b>{SITE_CONFIG.phoneDisplay}</b></span>
              <span>Email: <b>{SITE_CONFIG.email}</b></span>
            </div>
            <a className="btn btn-blue" href="#contact">Contact</a>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap foot">
            <span>© {new Date().getFullYear()} Firestick Packages Store — IP TV Packages, Amazon Firestick.</span>
            <span>WhatsApp: <b>{SITE_CONFIG.phoneDisplay}</b> · Email: <b>{SITE_CONFIG.email}</b></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
