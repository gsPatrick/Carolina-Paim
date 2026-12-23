import Icon from "@/components/atoms/Icon/Icon";
import styles from "./SummaryList.module.css";

/** Linhas do resumo. Cada linha pode ter um botão "Alterar" que volta à etapa. */
export default function SummaryList({ rows }) {
  return (
    <dl className={styles.root}>
      {rows.map((r) => (
        <div key={r.label} className={styles.row}>
          <span className={styles.icon}>
            <Icon name={r.icon} size={20} />
          </span>
          <div className={styles.text}>
            <dt>{r.label}</dt>
            <dd className={r.value ? "" : styles.empty}>{r.value || "Ainda não escolhido"}</dd>
          </div>
          {r.onEdit && r.value ? (
            <button type="button" className={styles.edit} onClick={r.onEdit} aria-label={`Alterar ${r.label.toLowerCase()}`}>
              Alterar
            </button>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
