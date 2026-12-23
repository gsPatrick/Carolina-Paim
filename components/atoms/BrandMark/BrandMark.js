import Link from "next/link";
import styles from "./BrandMark.module.css";

/**
 * Marca Carolina Paim: anel champanhe + unha amendoada + esmalte.
 * Três primitivas concêntricas, viewBox quadrado, tamanho em 1em.
 */
export function Symbol({ title, className }) {
  return (
    <svg
      className={[styles.symbol, className].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <circle className={styles.ring} cx="12" cy="12" r="10.6" />
      <ellipse className={styles.nail} cx="12" cy="12" rx="4.3" ry="7" />
      <ellipse className={styles.polish} cx="12" cy="12.6" rx="2.1" ry="3.5" />
    </svg>
  );
}

export default function BrandMark({ size = "md", tone = "dark", showTagline = false, compact = false, href }) {
  const content = (
    <span className={[styles.root, styles[size], styles[tone], compact && styles.compact].filter(Boolean).join(" ")}>
      <Symbol />
      <span className={styles.text}>
        <span className={styles.word}>
          Carolina <em>Paim</em>
        </span>
        {showTagline ? <span className={styles.tagline}>Unhas impecáveis</span> : null}
      </span>
    </span>
  );
  if (!href) return content;
  return (
    <Link href={href} className={styles.link} aria-label="Carolina Paim, página inicial">
      {content}
    </Link>
  );
}
