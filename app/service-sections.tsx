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
  video?: string;
  afterVideo?: ReactNode;
}) {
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
          <iframe
            className={styles.video}
            title="Commercial New Build video"
            src={video}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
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
