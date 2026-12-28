"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { flavors, type Flavor } from "@/lib/flavors";
import { ImageLightbox } from "@/components/ImageLightbox";

const metrics: { key: keyof Flavor["profile"]; label: string }[] = [
  { key: "heat", label: "Heat" },
  { key: "smokiness", label: "Smoke" },
  { key: "tang", label: "Tang" },
  { key: "savory", label: "Savory" },
];

export function FlavorStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState<Flavor | null>(null);

  const active = flavors[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex((idx + flavors.length) % flavors.length);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleSelect(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleSelect(activeIndex - 1);
    }
  };

  const totalCount =
    active.base.length + active.seasoning.length + active.finish.length;

  return (
    <section
      className="stage-section"
      id="flavours"
      aria-labelledby="stage-heading"
      style={
        {
          ["--accent" as string]: active.accent,
          ["--accent-soft" as string]: active.accentSoft,
          ["--accent-ink" as string]: active.accentInk,
          ["--surface-tint" as string]: active.surfaceTint,
        } as CSSProperties
      }
    >
      <div className="stage-header">
        <div>
          <p className="kicker">
            <span className="kicker-dot" aria-hidden="true" />
            Interactive Lineup · 04 Editions
          </p>
          <h2 id="stage-heading">Pick your tin.</h2>
        </div>
        <div className="stage-controls">
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => handleSelect(activeIndex - 1)}
            aria-label="Previous flavour"
          >
            ←
          </button>
          <span className="ctrl-counter">
            {active.index} / 0{flavors.length}
          </span>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => handleSelect(activeIndex + 1)}
            aria-label="Next flavour"
          >
            →
          </button>
        </div>
      </div>

      <div
        className="stage-tabs"
        role="tablist"
        aria-label="Select flavour"
        onKeyDown={handleTabKeyDown}
      >
        {flavors.map((flavor, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={flavor.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${flavor.id}`}
              id={`tab-${flavor.id}`}
              className={isActive ? "stage-tab active" : "stage-tab"}
              onClick={() => setActiveIndex(idx)}
              style={{ ["--tab-accent" as string]: flavor.accent } as CSSProperties}
            >
              <span className="tab-num">{flavor.index}</span>
              <span className="tab-name">{flavor.name}</span>
            </button>
          );
        })}
      </div>

      <div
        className="stage-grid"
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        key={active.id}
      >
        <div className="stage-media-wrap">
          <div className="stage-media-frame">
            <span className="corner tl" aria-hidden="true" />
            <span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
            <button
              type="button"
              className="media-zoom-btn"
              onClick={() => setZoomed(active)}
              aria-label={`Inspect ${active.name} artwork fullscreen`}
            >
              <Image
                src={active.image}
                alt={active.alt}
                fill
                sizes="(max-width: 980px) 100vw, 48vw"
                priority={activeIndex === 0}
              />
              <span className="zoom-hint">Inspect +</span>
            </button>
          </div>
          <div className="stage-media-meta">
            <span>NET WT. {active.netWeight}</span>
            <span>{totalCount} DECLARED ITEMS</span>
          </div>
        </div>

        <div className="stage-info">
          <div className="stage-info-top">
            <span className="edition-pill">Edition {active.index}</span>
            <span className="veg-pill">
              <span className="veg-dot" aria-hidden="true" />
              Vegetarian
            </span>
          </div>

          <h3>{active.name}</h3>
          <p className="stage-tagline">{active.tagline}</p>
          <p className="stage-summary">{active.summary}</p>

          <div className="profile-bars" aria-label="Flavour profile cues">
            {metrics.map((metric) => {
              const score = active.profile[metric.key];
              return (
                <div className="profile-row" key={metric.key}>
                  <span className="profile-label">{metric.label}</span>
                  <div className="profile-segments" aria-label={`${score} of 5`}>
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span
                        key={step}
                        className={step <= score ? "seg on" : "seg"}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="stage-ing-box">
            <div className="stage-ing-block">
              <div className="ing-head">
                <h4>Seasoning Blend</h4>
                <span>{active.seasoning.length} items</span>
              </div>
              <div className="chip-cloud">
                {active.seasoning.map((item) => (
                  <span className="chip accent-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="stage-ing-split">
              <div className="stage-ing-block">
                <div className="ing-head">
                  <h4>Base Crisp</h4>
                  <span>{active.base.length} items</span>
                </div>
                <p className="ing-inline">{active.base.join(" · ")}</p>
              </div>
              <div className="stage-ing-block">
                <div className="ing-head">
                  <h4>Finish</h4>
                  <span>{active.finish.length} items</span>
                </div>
                <p className="ing-inline">{active.finish.join(" · ")}</p>
              </div>
            </div>
          </div>

          <div className="stage-bottom-row">
            <div className="allergen-flag">
              <span className="flag-label">Allergen Advisory</span>
              <strong>Contains {active.allergens.join(", ")}</strong>
            </div>
            <a className="dossier-link" href={`#dossier-${active.id}`}>
              Full dossier ↓
            </a>
          </div>
        </div>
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
