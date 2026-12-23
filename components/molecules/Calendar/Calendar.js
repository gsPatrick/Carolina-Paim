"use client";

import { useMemo, useState } from "react";
import IconButton from "@/components/atoms/IconButton/IconButton";
import { canGoToMonth, dayStatus, today } from "@/lib/mock/availability";
import { monthTitle, toISODate, weekdayLetters, longDate } from "@/lib/format";
import styles from "./Calendar.module.css";

const STATUS_TEXT = {
  free: "tem horário",
  full: "lotado",
  closed: "fechado",
  past: "já passou",
  ended: "hoje já encerrou",
  out: "ainda não abriu a agenda",
};

/**
 * Calendário de mês inteiro em quadradinhos, como uma folhinha de papel.
 * Todos os dias aparecem; os sem horário ficam apagados e não dá para tocar.
 */
export default function Calendar({ value, minutes, onChange }) {
  const t = today();
  const [view, setView] = useState(() =>
    value ? new Date(Number(value.slice(0, 4)), Number(value.slice(5, 7)) - 1, 1) : new Date(t.getFullYear(), t.getMonth(), 1)
  );
  const y = view.getFullYear();
  const m = view.getMonth();

  const cells = useMemo(() => {
    const first = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    const out = Array.from({ length: first }, () => null);
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d);
      out.push({ date, iso: toISODate(date), status: dayStatus(date, minutes) });
    }
    return out;
  }, [y, m, minutes]);

  const todayIso = toISODate(t);

  return (
    <div className={styles.root}>
      <div className={styles.head}>
        <p className={styles.month} aria-live="polite">
          {monthTitle(y, m)}
        </p>
        <div className={styles.navs}>
          <IconButton icon="back" label="Mês anterior" disabled={!canGoToMonth(y, m - 1)} onClick={() => setView(new Date(y, m - 1, 1))} />
          <IconButton icon="next" label="Próximo mês" disabled={!canGoToMonth(y, m + 1)} onClick={() => setView(new Date(y, m + 1, 1))} />
        </div>
      </div>

      <div className={styles.grid}>
        {weekdayLetters.map((l, i) => (
          <span key={i} className={styles.wd} aria-hidden="true">
            {l}
          </span>
        ))}
        {cells.map((c, i) => {
          if (!c) return <span key={`e${i}`} />;
          const ok = c.status === "free";
          const sel = c.iso === value;
          return (
            <button
              key={c.iso}
              type="button"
              disabled={!ok}
              aria-pressed={sel}
              aria-label={`${longDate(c.iso)}, ${STATUS_TEXT[c.status]}`}
              className={[styles.day, styles[c.status], sel && styles.sel, c.iso === todayIso && styles.today].filter(Boolean).join(" ")}
              onClick={() => onChange(c.iso)}
            >
              {c.date.getDate()}
            </button>
          );
        })}
      </div>

      <ul className={styles.legend} aria-hidden="true">
        <li><span className={[styles.swatch, styles.free].join(" ")} />Livre</li>
        <li><span className={[styles.swatch, styles.full].join(" ")} />Lotado</li>
        <li><span className={[styles.swatch, styles.closed].join(" ")} />Fechado</li>
        <li><span className={[styles.swatch, styles.free, styles.today].join(" ")} />Hoje</li>
      </ul>
    </div>
  );
}
