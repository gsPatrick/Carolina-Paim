import ChoiceCard from "@/components/molecules/ChoiceCard/ChoiceCard";
import Icon from "@/components/atoms/Icon/Icon";
import { PLACES } from "@/lib/places";
import s from "@/components/organisms/BookingFlow/step.module.css";
import styles from "./PlaceStep.module.css";

/** Antes das etapas: onde vai ser o atendimento. Dois cartões grandes; tocar já avança. */
export default function PlaceStep({ place, onPick, titleRef }) {
  return (
    <div className={styles.root}>
      <div className={s.intro}>
        <h1 ref={titleRef} tabIndex={-1} className={s.title}>
          Onde vai ser o atendimento?
        </h1>
        <p className={[s.sub, styles.sub].join(" ")}>Toque em uma das opções.</p>
      </div>
      <div className={styles.cards}>
        {PLACES.map((p, i) => (
          <ChoiceCard
            key={p.id}
            tone={i === 0 ? "dark" : "light"}
            icon={p.icon}
            title={p.title}
            text={p.text}
            action={p.action}
            selected={place === p.id}
            dense
            onClick={() => onPick(p.id)}
            art={<Icon name={p.icon} size={220} strokeWidth={0.7} className={styles.art} />}
          />
        ))}
      </div>
    </div>
  );
}
