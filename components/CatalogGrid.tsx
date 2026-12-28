"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { flavors, type Flavor } from "@/lib/flavors";
import { ImageLightbox } from "@/components/ImageLightbox";

export function CatalogGrid() {
  const [zoomed, setZoomed] = useState<Flavor | null>(null);

  return (
    <section
      className="catalog-section"
      id="catalog"
      aria-labelledby="catalog-heading"
    >
      <div className="section-head">
        <div>
          <p className="kicker">
            <span className="kicker-dot yellow" aria-hidden="true" />
            Complete Range · Full Declaration
          </p>
          <h2 id="catalog-heading">All four flavours. Nothing hidden.</h2>
        </div>
        <p className="section-lead">
          Every tin in the VattalZ lineup shares our palm-oil-free rice bran oil
          crisp base — paired with its own balanced natural spice formula.
        </p>
      </div>

      <div className="catalog-grid">
        {flavors.map((flavor) => (
          <article
            key={flavor.id}
            id={`dossier-${flavor.id}`}
            className="dossier-card"
            style={
              {
                ["--accent" as string]: flavor.accent,
                ["--accent-soft" as string]: flavor.accentSoft,
                ["--accent-ink" as string]: flavor.accentInk,
              } as CSSProperties
            }
          >
            <div className="dossier-media">
              <button
                type="button"
                className="media-zoom-btn"
                onClick={() => setZoomed(flavor)}
                aria-label={`Enlarge ${flavor.name} image`}
              >
                <Image
                  src={flavor.image}
                  alt={flavor.alt}
                  fill
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
                <span className="zoom-hint">Zoom +</span>
              </button>
              <div className="dossier-badges">
                <span className="wt-badge">{flavor.netWeight}</span>
              </div>
            </div>

            <div className="dossier-body">
              <div className="dossier-title-row">
                <div>
                  <span className="dossier-num">FLAVOUR {flavor.index}</span>
                  <h3>{flavor.name}</h3>
                </div>
                <span className="veg-mini" title="Vegetarian">
                  <span className="veg-dot" aria-hidden="true" />
                  VEG
                </span>
              </div>

              <p className="dossier-summary">{flavor.summary}</p>

              <div className="dossier-lists">
                <div className="list-group">
                  <h4>Base Crisp</h4>
                  <ul>
                    {flavor.base.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="list-group">
                  <h4>Seasoning</h4>
                  <ul>
                    {flavor.seasoning.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="finish-strip">
                <span className="finish-label">Finish</span>
                <span className="finish-text">
                  {flavor.finish.join(" · ")}
                </span>
              </div>

              <div className="dossier-footer">
                <div className="allergen-pill">
                  <span>Allergen:</span> Contains {flavor.allergens.join(", ")}
                </div>
                {flavor.labelNote ? (
                  <span className="label-note">{flavor.labelNote}</span>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      {zoomed ? (
        <ImageLightbox
          src={zoomed.image}
          alt={zoomed.alt}
          title={zoomed.name}
          onClose={() => setZoomed(null)}
        />
      ) : null}
    </section>
  );
}
