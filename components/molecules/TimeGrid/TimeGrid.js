import { SLOT_LABEL } from "@/lib/mock/availability";
import styles from "./TimeGrid.module.css";

/**
 * Todos os horários do dia, por período. Livres dá para tocar;
 * os outros ficam riscados com o motivo escrito embaixo.
 */
export default function TimeGrid({ groups, value, onChange }) {
  return (
    <div className={styles.root}>
      {groups.map((g) => {
        const free = g.items.filter((s) => s.status === "free").length;
        return (
          <section key={g.id} className={styles.group} aria-labelledby={`tg-${g.id}`}>
            <h3 id={`tg-${g.id}`} className={styles.title}>
              {g.title}
              <span>{free ? `${free} livre${free > 1 ? "s" : ""}` : "sem horário livre"}</span>
            </h3>
            <div className={styles.grid}>
              {g.items.map((s) => {
                const ok = s.status === "free";
                const sel = ok && s.time === value;
                return (
                  <button
                    key={s.time}
                    type="button"
                    disabled={!ok}
                    aria-pressed={sel}
                    aria-label={ok ? `${s.time}, livre` : `${s.time}, ${SLOT_LABEL[s.status].toLowerCase()}`}
                    className={[styles.slot, styles[s.status], sel && styles.sel].filter(Boolean).join(" ")}
                    onClick={() => onChange(s.time)}
                  >
                    {s.status === "now" ? <span className={styles.live} aria-hidden="true" /> : null}
                    <span className={styles.time}>{s.time}</span>
                    {!ok ? <span className={styles.why}>{SLOT_LABEL[s.status]}</span> : null}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
