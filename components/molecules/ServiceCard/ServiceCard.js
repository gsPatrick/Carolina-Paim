import Icon from "@/components/atoms/Icon/Icon";
import { money } from "@/lib/format";
import styles from "./ServiceCard.module.css";

/** Cartão de serviço com marcação: dá para escolher vários. */
export default function ServiceCard({ service, selected, onToggle, index = 0 }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      className={[styles.card, selected && styles.selected].filter(Boolean).join(" ")}
      style={{ animationDelay: `${index * 55}ms` }}
      onClick={() => onToggle(service.id)}
    >
      <span className={styles.icon}>
        <Icon name={service.icon} size={26} strokeWidth={1.6} />
      </span>
      <span className={styles.body}>
        <span className={styles.name}>{service.name}</span>
        <span className={styles.note}>{service.note}</span>
      </span>
      <span className={styles.side}>
        <span className={styles.price}>
          {service.priceFrom ? <small>a partir de</small> : null}
          {money(service.price)}
        </span>
        <span className={styles.radio} aria-hidden="true">
          {selected ? <Icon name="check" size={16} strokeWidth={3} /> : null}
        </span>
      </span>
    </button>
  );
}
