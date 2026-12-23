import styles from "./Stepper.module.css";

/**
 * Progresso das etapas: barrinhas finas, uma por etapa.
 * Feitas = douradas, atual = café, próximas = linha clara.
 */
export default function Stepper({ steps, current }) {
  return (
    <ol className={styles.root} aria-label={`Etapa ${current + 1} de ${steps.length}: ${steps[current]}`}>
      {steps.map((label, i) => (
        <li
          key={label}
          className={[styles.seg, i < current ? styles.done : i === current ? styles.current : ""].join(" ")}
          aria-current={i === current ? "step" : undefined}
        >
          <span className={styles.sr}>{label}</span>
        </li>
      ))}
    </ol>
  );
}
