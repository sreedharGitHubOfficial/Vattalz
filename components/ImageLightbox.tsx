"use client";

import { useEffect } from "react";
import Image from "next/image";

type LightboxProps = {
  src: string;
  alt: string;
  title: string;
  sku?: string;
  onClose: () => void;
};

export function ImageLightbox({
  src,
  alt,
  title,
  sku,
  onClose,
}: LightboxProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} artwork preview`}
      onClick={onClose}
    >
      <div
        className="lightbox-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-bar">
          <div>
            {sku ? <span className="mono-tag">{sku}</span> : null}
            <strong>{title}</strong>
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close preview"
          >
            CLOSE ×
          </button>
        </div>
        <div className="lightbox-media">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 900px) 94vw, 820px"
            priority
          />
        </div>
      </div>
    </div>
  );
}
