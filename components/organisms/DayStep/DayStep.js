import Calendar from "@/components/molecules/Calendar/Calendar";
import LiveStatus from "@/components/molecules/LiveStatus/LiveStatus";
import s from "@/components/organisms/BookingFlow/step.module.css";

/** Etapa 2 — dia, num calendário de mês inteiro. */
export default function DayStep({ date, minutes, onChange, titleRef }) {
  return (
    <>
      <div className={s.intro}>
        <h1 ref={titleRef} tabIndex={-1} className={s.title}>
          Qual dia fica melhor?
        </h1>
        <p className={s.sub}>Os quadradinhos brancos têm horário. Toque em um deles.</p>
      </div>
      <div className={s.block}>
        <LiveStatus />
      </div>
      <Calendar value={date} minutes={minutes} onChange={onChange} />
    </>
  );
}
