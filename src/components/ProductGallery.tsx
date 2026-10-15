"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Copy } from "@/lib/content";

type GalleryAsset = { src: string; alt: string; caption: string };

export function ProductGallery({ c }: { c: Copy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryAsset | null>(null);
  const assets: GalleryAsset[] = [
    { src: "/images/wavelock-front.png", alt: c.frontImageAlt, caption: c.galleryItems[0] },
    { src: "/images/wavelock-detail.png", alt: c.detailImageAlt, caption: c.galleryItems[1] },
    { src: "/images/wavelock-interior.png", alt: c.interiorImageAlt, caption: c.galleryItems[2] },
    { src: "/images/wavelock-application.png", alt: c.applicationImageAlt, caption: c.galleryItems[3] },
  ];

  useEffect(() => {
    if (active && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [active]);

  return <>
    <div className="gallery-grid">
      {assets.map(asset => <button className="gallery-item" key={asset.src} type="button" onClick={() => setActive(asset)} aria-label={`${c.openImage}: ${asset.caption}`}>
        <span className="gallery-image"><Image src={asset.src} alt={asset.alt} fill sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 560px"/></span>
        <span className="gallery-caption">{asset.caption}<span aria-hidden="true">↗</span></span>
      </button>)}
    </div>
    <dialog className="gallery-dialog" ref={dialog} aria-label={active?.caption} onClose={() => setActive(null)} onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
      {active && <div className="dialog-content"><button className="dialog-close" type="button" onClick={() => dialog.current?.close()} aria-label={c.close}>×</button><div className="dialog-image"><Image src={active.src} alt={active.alt} fill sizes="95vw"/></div><p>{active.caption}</p></div>}
    </dialog>
  </>;
}
