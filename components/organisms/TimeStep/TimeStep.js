import { useMemo } from "react";
import TimeGrid from "@/components/molecules/TimeGrid/TimeGrid";
import LiveStatus from "@/components/molecules/LiveStatus/LiveStatus";
import Button from "@/components/atoms/Button/Button";
import { daySchedule, groupByPeriod, today } from "@/lib/mock/availability";
import { longDate, toISODate } from "@/lib/format";
import s from "@/components/organisms/BookingFlow/step.module.css";

/** Etapa 3 — horário. Mostra todos, com os indisponíveis riscados. */
export default function TimeStep({ date, minutes, time, onChange, onChangeDay, titleRef }) {
  const slots = useMemo(() => daySchedule(date, minutes), [date, minutes]);
  const groups = groupByPeriod(slots);
  const free = slots.filter((x) => x.status === "free").length;
  const isToday = date === toISODate(today());

  return (
    <>
      <button type="button" className={s.chip} onClick={onChangeDay}>
        {longDate(date)}
        <span>Trocar dia</span>
      </button>
      <div className={s.intro}>
        <h1 ref={titleRef} tabIndex={-1} className={s.title}>
          Qual horário?
        </h1>
        <p className={s.sub}>
          {free
            ? `${free} horário${free > 1 ? "s" : ""} livre${free > 1 ? "s" : ""}. Os riscados já estão ocupados.`
            : "Esse dia não tem mais horário livre."}
        </p>
      </div>
      {isToday ? (
        <div className={s.block}>
          <LiveStatus />
        </div>
      ) : null}
      {free ? (
        <TimeGrid groups={groups} value={time} onChange={onChange} />
      ) : (
        <div className={s.empty}>
          <p>Escolha outro dia no calendário.</p>
          <Button variant="ghost" block={false} icon="calendar" onClick={onChangeDay}>
            Ver outros dias
          </Button>
        </div>
      )}
    </>
  );
}
