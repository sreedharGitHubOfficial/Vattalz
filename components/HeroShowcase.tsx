"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageLightbox } from "@/components/ImageLightbox";

export function HeroShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="hero-frame">
        <span className="corner tl" aria-hidden="true" />
        <span className="corner tr" aria-hidden="true" />
        <span className="corner bl" aria-hidden="true" />
        <span className="corner br" aria-hidden="true" />

        <button
          type="button"
          className="hero-media-btn"
          onClick={() => setOpen(true)}
          aria-label="Inspect full VattalZ four-tin lineup image"
        >
          <Image
            src="/images/tins.png"
            alt="Discibrix VattalZ complete range of four potato crisp tins: Barbeque, Sour Cream & Onion, Tomato Chilli, and Peri Peri"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
          />
          <span className="zoom-hint">Inspect Lineup +</span>
        </button>

        <div className="hero-frame-bar">
          <span className="mono-pill">CRISPY · CRUNCHY · AUTHENTIC</span>
          <span className="mono-muted">04 × 40G TINS</span>
        </div>
      </div>

      {open ? (
        <ImageLightbox
          src="/images/tins.png"
          alt="Discibrix VattalZ complete range of four potato crisp tins: Barbeque, Sour Cream & Onion, Tomato Chilli, and Peri Peri"
          title="Complete 4-Tin Lineup"
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
