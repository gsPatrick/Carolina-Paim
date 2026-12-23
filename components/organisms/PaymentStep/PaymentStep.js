import CopyField from "@/components/molecules/CopyField/CopyField";
import ReceiptPicker from "@/components/molecules/ReceiptPicker/ReceiptPicker";
import Icon from "@/components/atoms/Icon/Icon";
import { BUSINESS } from "@/config/business";
import { moneyCents } from "@/lib/format";
import s from "@/components/organisms/BookingFlow/step.module.css";
import styles from "./PaymentStep.module.css";

/** Etapa 5 — Pix: copiar o código, pagar no banco, enviar o comprovante. */
export default function PaymentStep({ amount, hasPriceFrom, code, file, onFile, titleRef }) {
  const sinal = BUSINESS.payment.mode === "sinal";
  return (
    <>
      <div className={s.intro}>
        <h1 ref={titleRef} tabIndex={-1} className={s.title}>
          Pagamento por Pix
        </h1>
        <p className={s.sub}>São só 3 passos. Depois a Carolina confere e seu horário fica agendado.</p>
      </div>

      <div className={styles.amount}>
        <span className={styles.amountIcon}>
          <Icon name="pix" size={26} strokeWidth={1.8} />
        </span>
        <span>
          <small>{sinal ? `Sinal para reservar (${BUSINESS.payment.sinalPercent}%)` : "Valor do Pix"}</small>
          <b>{moneyCents(amount)}</b>
        </span>
      </div>
      {sinal || hasPriceFrom ? (
        <p className={[s.note, styles.amountNote].join(" ")}>
          <Icon name="sparkle" size={18} />
          <span>
            {sinal ? "O restante você paga no dia do atendimento. " : ""}
            {hasPriceFrom ? "A podoprofilaxia pode ficar mais cara depois da avaliação. A diferença é acertada no dia." : ""}
          </span>
        </p>
      ) : null}

      <ol className={styles.steps}>
        <li className={styles.step}>
          <span className={styles.num}>1</span>
          <div className={styles.body}>
            <h2>Copie o código Pix</h2>
            <CopyField value={code} />
            <p className={styles.key}>
              Se preferir, use a chave Pix ({BUSINESS.pix.keyType}): <b>{BUSINESS.pix.key}</b>
              <br />
              Em nome de <b>{BUSINESS.pix.receiver}</b>
            </p>
          </div>
        </li>
        <li className={styles.step}>
          <span className={styles.num}>2</span>
          <div className={styles.body}>
            <h2>Pague no app do seu banco</h2>
            <p>
              Abra o app do banco, entre em <b>Pix</b> e escolha <b>Pix Copia e Cola</b>. Cole o código e confirme. O valor já vem certinho.
            </p>
          </div>
        </li>
        <li className={styles.step}>
          <span className={styles.num}>3</span>
          <div className={styles.body}>
            <h2>Envie o comprovante aqui</h2>
            <p>Depois de pagar, tire um print da tela do comprovante e escolha ele aqui.</p>
            <ReceiptPicker file={file} onChange={onFile} />
          </div>
        </li>
      </ol>
    </>
  );
}
