import ServiceCard from "@/components/molecules/ServiceCard/ServiceCard";
import Icon from "@/components/atoms/Icon/Icon";
import { CATEGORIES } from "@/lib/services";
import s from "@/components/organisms/BookingFlow/step.module.css";
import styles from "./ServiceStep.module.css";

/**
 * Etapa 1 — serviços. Todos numa tela só, separados por tipo,
 * e a pessoa marca quantos quiser (ex.: unha + pé no mesmo horário).
 */
export default function ServiceStep({ ids, onToggle, titleRef }) {
  return (
    <>
      <div className={s.intro}>
        <h1 ref={titleRef} tabIndex={-1} className={s.title}>
          Quais serviços você quer?
        </h1>
        <p className={s.sub}>Pode escolher mais de um. Para tirar, é só tocar de novo.</p>
      </div>

      {CATEGORIES.map((c, ci) => {
        const count = c.services.filter((x) => ids.includes(x.id)).length;
        return (
          <section key={c.id} className={styles.group} aria-labelledby={`g-${c.id}`}>
            <h2 id={`g-${c.id}`} className={styles.groupTitle}>
              <span className={styles.groupIcon}>
                <Icon name={c.icon} size={20} />
              </span>
              {c.title}
              {count ? <span className={styles.groupCount}>{count} escolhido{count > 1 ? "s" : ""}</span> : null}
            </h2>
            <div role="group" aria-labelledby={`g-${c.id}`} className={styles.list}>
              {c.services.map((x, i) => (
                <ServiceCard key={x.id} index={ci * 4 + i} service={x} selected={ids.includes(x.id)} onToggle={onToggle} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
