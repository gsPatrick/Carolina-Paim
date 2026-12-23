"use client";

import IconButton from "@/components/atoms/IconButton/IconButton";
import Logo from "@/components/atoms/Logo/Logo";
import Stepper from "@/components/molecules/Stepper/Stepper";
import styles from "./BookingHeader.module.css";

export const BOOKING_STEPS = ["Serviço", "Dia", "Horário", "Seus dados", "Pagamento"];

/**
 * Topo do agendamento.
 * - sem `step`: só voltar + marca (telas antes das etapas começarem)
 * - com `step`: voltar + "Etapa X de 5" + nome da etapa + barrinha de progresso
 */
export default function BookingHeader({ step, onBack }) {
  const hasSteps = typeof step === "number";
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.bar}>
          <IconButton icon="back" label="Voltar" onClick={onBack} />
          {hasSteps ? (
            <div className={styles.info}>
              <span className={styles.count}>
                Etapa {step + 1} de {BOOKING_STEPS.length}
              </span>
              <span className={styles.name}>{BOOKING_STEPS[step]}</span>
            </div>
          ) : (
            <div className={styles.brand}>
              <Logo size="header" />
            </div>
          )}
          <span className={styles.spacer} aria-hidden="true" />
        </div>
        {hasSteps ? <Stepper steps={BOOKING_STEPS} current={step} /> : null}
      </div>
    </header>
  );
}
