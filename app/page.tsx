import type { Metadata, Viewport } from "next";
import { ConsultationCta } from "@/components/consultation-cta";
import { CopyEmail } from "@/components/copy-email";
import { MarkGlyph } from "@/components/mark";
import { NewsletterCta } from "@/components/newsletter-cta";
import { PixelArrow } from "@/components/pixel-icons";
import { QueryBar } from "@/components/query-bar";
import { ScrambleText } from "@/components/scramble-text";
import { homepage, site } from "@/lib/content";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#080808" };

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: site.url,
        jobTitle: "Head of Growth",
        description: homepage.description,
        email: `mailto:${site.email}`,
        worksFor: {
          "@type": "Organization",
          name: "PIXELUP LABS",
          url: site.pixelupUrl,
        },
        knowsAbout: ["SEO", "AI Search", "Organic growth for B2B startups"],
        sameAs: [site.linkedinUrl, site.twitterUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };

  return (
    <main id="main" className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className={styles.column}>
        <header className={styles.hero}>
          <span className={styles.avatar}>
            <MarkGlyph />
          </span>
          <div>
            <p className={styles.name}>{site.name}</p>
            <h1 className={styles.tagline}>
              <span className={styles.mono}>Head of Growth</span> at PIXELUP
              LABS{" "}
              <span className={styles.dim}>
                helping B2B startups get found on Google and AI Search, and
                turn that visibility into client conversations.
              </span>
            </h1>
          </div>
        </header>

        <div className={`${styles.section} ${styles.querySection}`}>
          <QueryBar queries={homepage.queries} />
        </div>

        <section className={styles.section}>
          <div className={styles.columns}>
            <div>
              <h2 className={styles.label}>
                <ScrambleText text="Work" />
              </h2>
              <ul className={styles.list}>
                <li>
                  <a href={site.pixelupLink} target="_blank" rel="noopener noreferrer">
                    <span>PIXELUP LABS</span>
                    <PixelArrow />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>
                    <span>{site.email}</span>
                    <PixelArrow />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className={styles.label}>
                <ScrambleText text="How can I help?" />
              </h2>
              <ul className={styles.list}>
                {homepage.help.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <ConsultationCta />
        </section>

        <section className={styles.section}>
          <h2 className={styles.label}>
            <ScrambleText text="AI Search Memo" />
          </h2>
          <p>
            My newsletter on getting found on Google and AI Search, and turning
            that into clients.
          </p>
          <NewsletterCta />
        </section>

        <section className={styles.section}>
          <h2 className={styles.label}>
            <ScrambleText text="Channels" />
          </h2>
          <ul className={styles.channels}>
            <li>
              <a href={site.twitterUrl} target="_blank" rel="noopener noreferrer">
                x.com
              </a>
            </li>
            <li>
              <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer">
                linkedin
              </a>
            </li>
            <li>
              <a href={site.substackChannelLink} target="_blank" rel="noopener noreferrer">
                substack
              </a>
            </li>
          </ul>
        </section>

        <footer className={`${styles.section} ${styles.footer}`}>
          <div className={styles.meta}>
            <p>© {new Date().getFullYear()}</p>
            <nav aria-label="Crawler files">
              <a href="/llms.txt">llms.txt</a>
              <a href="/sitemap.xml">sitemap.xml</a>
              <a href="/robots.txt">robots.txt</a>
            </nav>
          </div>
          <CopyEmail email={site.email} />
        </footer>
      </div>
    </main>
  );
}
