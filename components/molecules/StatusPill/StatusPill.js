import Icon from "@/components/atoms/Icon/Icon";
import { STATUS } from "@/lib/mock/bookings";
import styles from "./StatusPill.module.css";

/** Selo do status: "Aguardando confirmação" (âmbar, piscando) ou "Agendado" (verde). */
export default function StatusPill({ status, small }) {
  const ok = status === "agendado";
  return (
    <span className={[styles.pill, ok ? styles.ok : styles.wait, small && styles.small].filter(Boolean).join(" ")}>
      {ok ? <Icon name="check" size={16} strokeWidth={3} /> : <span className={styles.dot} aria-hidden="true" />}
      {STATUS[status] || status}
    </span>
  );
}
