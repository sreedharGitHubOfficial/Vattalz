import { CatalogGrid } from "@/components/CatalogGrid";
import { FlavorStage } from "@/components/FlavorStage";
import { HeroShowcase } from "@/components/HeroShowcase";
import { SpecSheet } from "@/components/SpecSheet";
import { brandKpis, flavors, standards } from "@/lib/flavors";

const tickerItems = [
  "FRIED IN RICE BRAN OIL",
  "PALM OIL FREE",
  "NO ARTIFICIAL FLAVOURS",
  "NO ADDED FLAVOUR ENHANCER",
  "NATURAL INGREDIENTS",
  "REAL FINGER-LICKING CRISPINESS",
  "100% VEGETARIAN",
];

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#flavours">
        Skip to flavours
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Discibrix VattalZ home">
          <span className="brand-parent">Discibrix®</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-main">
            Vattal<span className="bolt-z">Z</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#flavours">Lineup</a>
          <a href="#catalog">Info</a>
          <a href="#standards">Standards</a>
          <a href="#ingredients">Ingredients</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-meta">
                <span className="meta-badge">Discibrix®</span>
              </div>

              <h1 id="hero-title">
                <span className="title-main">
                  Vattal<span className="bolt-z">Z</span>
                </span>
              </h1>

              <p className="hero-lede">
                We want real taste — not an artificial hit that just feels like
                it. Natural ingredients, fried in rice bran oil and seasoned in
                balanced proportions.
              </p>

              <div className="hero-promise">
                <span className="promise-mark" aria-hidden="true">
                  Z
                </span>
                <p>
                  No compromise on you.
                  <br />
                  No compromise on your taste.
                </p>
              </div>

              <div className="hero-actions">
                <a className="btn-primary" href="#flavours">
                  Explore 4 Flavours →
                </a>
                <a className="btn-ghost" href="#ingredients">
                  View Ingredients
                </a>
              </div>

              <dl className="hero-kpis">
                {brandKpis.map((item) => (
                  <div className="kpi-cell" key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="hero-visual">
              <HeroShowcase />
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div className="ticker-group" key={dup}>
                {tickerItems.map((item) => (
                  <span className="ticker-item" key={`${dup}-${item}`}>
                    <span className="ticker-sep">✦</span>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <FlavorStage />

        <CatalogGrid />

        <section
          className="standards-section"
          id="standards"
          aria-labelledby="standards-heading"
        >
          <div className="section-head">
            <div>
              <p className="kicker">
                <span className="kicker-dot yellow" aria-hidden="true" />
                Why VattalZ · Formulation Pillars
              </p>
              <h2 id="standards-heading">
                Built like an enterprise product.
                <br />
                Seasoned with attitude.
              </h2>
            </div>
            <p className="section-lead">
              Pop the tin and enjoy the real finger-licking crispiness. Four
              non-negotiable standards govern every batch.
            </p>
          </div>

          <div className="standards-grid">
            {standards.map((item) => (
              <article className="standard-card" key={item.code}>
                <div className="std-top">
                  <span className="std-num">{item.index}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <SpecSheet />

        <section className="manifesto-band" aria-label="Brand promise">
          <div className="manifesto-inner">
            <span className="manifesto-kicker">DISCIBRIX® · VATTALZ</span>
            <p className="manifesto-quote">
              No compromise on you.
              <span>No compromise on your taste.</span>
            </p>
            <div className="manifesto-links">
              {flavors.map((flavor) => (
                <a
                  key={flavor.id}
                  href={`#dossier-${flavor.id}`}
                  className="manifesto-pill"
                >
                  <span>{flavor.index}</span>
                  {flavor.shortName}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-left">
          <strong>
            Discibrix® · Vattal<span className="bolt-z">Z</span>
          </strong>
          <span>Potato Crisps — Complete Flavour &amp; Ingredient Dossier</span>
        </div>
        <div className="footer-right">
          <a href="#top">Back to top ↑</a>
          <span>© 2026 Discibrix</span>
        </div>
      </footer>
    </>
  );
}
