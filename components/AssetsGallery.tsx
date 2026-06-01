"use client";

import { useEffect, useRef, useState } from "react";

type ImagePlaceholder = {
  title: string;
  type: string;
  src?: string;
};

type ProductLink = {
  label: string;
  href: string;
};

type Props = {
  imagePlaceholders?: ImagePlaceholder[];
  productLinks?: ProductLink[];
  visualImage?: { src: string; alt?: string };
};

function isImageHref(href?: string) {
  if (!href) return false;
  return /\.(png|jpe?g|webp|gif|avif|svg)(\?.*)?$/i.test(href);
}

export default function AssetsGallery({ imagePlaceholders, productLinks, visualImage }: Props) {
  const [openSrc, setOpenSrc] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenSrc(null);
    }
    if (openSrc) {
      document.addEventListener("keydown", onKey);
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = prev;
      };
    }
  }, [openSrc]);

  const getAssetIcon = (href?: string, type?: string) => {
    if (type === "Slide Deck") return "📽️";
    if (href) {
      if (href.includes(".mermaid") || href.includes("/diagrams/")) return "📊";
      if (href.includes(".ppt") || href.includes(".pptx")) return "📽️";
      if (href.includes(".pdf")) return "📋";
      if (href.includes(".png") || href.includes(".jpg") || href.includes(".jpeg")) return "🖼️";
    } else {
      if (type === "Diagram") return "📊";
      if (type === "PRD") return "📋";
      if (type === "UX flow") return "🎞️";
    }
    return "📄";
  };

  return (
    <section className="mt-10 rounded-[1.5rem] border border-ink/10 bg-white/70 p-6 dark:border-white/10 dark:bg-white/10">
      <h2 className="text-2xl font-black text-ink dark:text-white">Assets & Visuals</h2>
      <p className="mt-3 text-ink/70 dark:text-white/70">
        {visualImage ? "Key diagrams, documents, and reference materials." : "Temporary in-body visuals for UX examples and workflow diagrams."}
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {imagePlaceholders?.map((image, index) => {
          const productLink = productLinks?.[index];
          const href = productLink?.href ?? image.src;
          const isImg = isImageHref(href);

          const handleClick = (e: React.MouseEvent) => {
            e.preventDefault();
            if (isImg) setOpenSrc(href ?? null);
            else if (href) window.open(href, "_blank", "noopener,noreferrer");
          };

          return (
            <figure
              className="rounded-2xl border border-ink/10 bg-gradient-to-br from-accent/15 to-copper/10 p-4 dark:border-white/10 dark:from-cyan-200/15 dark:to-orange-200/10"
              key={image.title}
            >
              {href ? (
                <button onClick={handleClick} className="group block w-full text-left">
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-solid border-ink/15 bg-white/80 transition hover:bg-accent/10 dark:border-white/20 dark:bg-white/10 dark:hover:bg-accent/20">
                    <span className="text-5xl">{getAssetIcon(href, image.type)}</span>
                    <span className="mt-2 text-xs font-bold uppercase tracking-wide text-ink/70 dark:text-white/70">{image.type}</span>
                  </div>
                </button>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-solid border-ink/15 bg-white/80 dark:border-white/20 dark:bg-white/10">
                  <span className="text-5xl">{getAssetIcon(undefined, image.type)}</span>
                  <span className="mt-2 text-xs font-bold uppercase tracking-wide text-ink/70 dark:text-white/70">{image.type}</span>
                </div>
              )}

              <figcaption className="mt-3 text-sm font-semibold text-ink/80 dark:text-white/80">
                {href ? (
                  <button onClick={handleClick} className="text-accent transition hover:text-copper">
                    {image.title}
                  </button>
                ) : (
                  image.title
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {openSrc ? (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpenSrc(null)}
        >
          <div className="relative max-h-full max-w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setOpenSrc(null)}
              className="absolute right-2 top-2 z-50 rounded-full bg-white/90 p-2 text-ink shadow dark:bg-ink/90 dark:text-white"
              aria-label="Close"
            >
              ✕
            </button>
            <img src={openSrc ?? undefined} alt="Asset preview" className="max-h-[80vh] max-w-[90vw] rounded-lg object-contain" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
