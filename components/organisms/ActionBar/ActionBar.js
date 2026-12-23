import Button from "@/components/atoms/Button/Button";
import styles from "./ActionBar.module.css";

/** Barra inferior fixa, na área do polegar. Mostra o que foi escolhido + a ação. */
export default function ActionBar({ summary, hint, label = "Continuar", variant = "primary", icon, disabled, onAction }) {
  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        <p className={[styles.line, summary ? styles.ready : ""].join(" ")} aria-live="polite">
          {summary || hint}
        </p>
        <Button variant={variant} icon={icon} iconRight={icon ? undefined : "next"} disabled={disabled} onClick={onAction}>
          {label}
        </Button>
      </div>
    </div>
  );
}
