"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectPhoto } from "./project-data";
import styles from "./source-pages.module.css";

export function ProjectPhotos({ photos, title }: { photos: readonly ProjectPhoto[]; title: string }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const photo = photos[index];

  function step(offset: number) {
    setIndex((current) => (current + offset + photos.length) % photos.length);
  }

  return (
    <section aria-label={`${title} photo gallery`}>
      <ul className={styles.photoGrid}>
        {photos.map((item, position) => (
          <li key={item.src}>
            <a href={item.full} onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              trigger.current = event.currentTarget;
              setIndex(position);
              dialog.current?.showModal();
            }}>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 90vw, (max-width: 980px) 45vw, 370px"
              />
            </a>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={`${title} photo viewer`}
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
          if (direction) {
            event.preventDefault();
            step(direction);
          }
        }}
      >
        <div className={styles.viewerContent}>
          <button className={styles.closeViewer} aria-label="Close photo" onClick={() => dialog.current?.close()}>×</button>
          {/* The lightbox delivers the original image without cropping it to the thumbnail ratio. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.full} alt={photo.alt} loading="lazy" />
          <div className={styles.viewerControls}>
            <button aria-label="Previous photo" onClick={() => step(-1)}>←</button>
            <p aria-live="polite">{photo.title} <span>{index + 1} of {photos.length}</span></p>
            <button aria-label="Next photo" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
