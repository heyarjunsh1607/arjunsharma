import { site } from "@/lib/content";
import styles from "@/app/home.module.css";
import { PixelArrow } from "@/components/pixel-icons";

export function ConsultationCta() {
  return (
    <a
      href={site.consultationUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.cta} ${styles.book}`}
    >
      <span>Book an AI Search & SEO consultation</span>
      <PixelArrow />
    </a>
  );
}
