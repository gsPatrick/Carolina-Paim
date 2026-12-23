import Icon from "@/components/atoms/Icon/Icon";
import styles from "./Stars.module.css";

/** Estrelas de avaliação (0–5), douradas. */
export default function Stars({ value = 5, size = 22 }) {
  return (
    <span className={styles.root} role="img" aria-label={`${value} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={size} strokeWidth={1.4} className={n <= value ? styles.on : styles.off} />
      ))}
    </span>
  );
}
