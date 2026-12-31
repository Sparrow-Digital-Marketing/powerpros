import Image from "next/image";
import type { ReactNode } from "react";
import { serviceGallery, serviceSourceCopy } from "./service-content";
import styles from "./commercial-services/commercial.module.css";

export function ServiceHero({
  title,
  image,
  titleBand = false,
}: {
  title: string;
  image: string | null;
  titleBand?: boolean;
}) {
  return (
    <div className={titleBand ? styles.hero : styles.serviceHero}>
      {image && <Image src={image} alt="" fill sizes="100vw" preload />}
      <div className={styles.heroTitle}><h1>{title}</h1></div>
    </div>
  );
}

export function ServiceCopy({
  children,
  video,
  afterVideo,
}: {
  children?: ReactNode;
  video?: { src: string; title: string; tiktokUrl?: string; autoplay?: boolean };
  afterVideo?: ReactNode;
}) {
  const permissions = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
  return (
    <div className={styles.copy}>
      {children ?? (
        <div>
          <p>{serviceSourceCopy}</p>
          {video && <p>{serviceSourceCopy}</p>}
        </div>
      )}
      <div>
        {video ? (
          <>
            <iframe
              className={video.tiktokUrl ? `${styles.video} ${styles.tiktokVideo}` : styles.video}
              title={video.title}
              src={video.src}
              loading="lazy"
              allow={video.autoplay ? `autoplay; ${permissions}` : permissions}
              allowFullScreen
            />
            {video.tiktokUrl && (
              <a
                className={styles.tiktokLink}
                href={video.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on TikTok
              </a>
            )}
          </>
        ) : (
          <p>{serviceSourceCopy}</p>
        )}
        {afterVideo}
      </div>
    </div>
  );
}

export function ServiceGallery({ label }: { label: string }) {
  return (
    <section className="et_pb_fullwidth_section">
      <div className="metaslider" role="region" aria-label={label} tabIndex={0}>
        <ul className="slides" aria-live="off">
          {serviceGallery.map(([image, alt], index) => (
            <li key={`${index}-${image}`}>
              <Image src={`/media/${image}`} alt={alt} width={380} height={380} sizes="(max-width: 760px) 50vw, 380px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
