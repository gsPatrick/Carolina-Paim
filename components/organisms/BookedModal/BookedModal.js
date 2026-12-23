"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import StatusPill from "@/components/molecules/StatusPill/StatusPill";
import { bookingView, takeJustBooked } from "@/lib/mock/bookings";
import { longDate } from "@/lib/format";
import { paidMessage, whatsappUrl } from "@/lib/whatsapp";
import styles from "./BookedModal.module.css";

/** Aviso que abre na página inicial logo depois de enviar o comprovante. */
export default function BookedModal() {
  const [b, setB] = useState(null);
  const [closing, setClosing] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    const rec = takeJustBooked();
    if (rec) setB(bookingView(rec));
  }, []);

  useEffect(() => {
    if (!b) return;
    document.documentElement.style.overflow = "hidden";
    titleRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [b]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!b) return null;

  function close() {
    setClosing(true);
    setTimeout(() => setB(null), 260);
  }

  const wa = whatsappUrl(paidMessage(b));

  return (
    <div className={styles.overlay} data-closing={closing || undefined} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby="booked-title">
        <span className={styles.check} aria-hidden="true">
          <Icon name="check" size={34} strokeWidth={2.6} />
        </span>
        <h2 id="booked-title" ref={titleRef} tabIndex={-1} className={styles.title}>
          Você tem um horário marcado!
        </h2>

        <div className={styles.when}>
          <b>{longDate(b.date)}</b>
          <span>às {b.time}</span>
          <small>
            {b.serviceNames}
            {b.placeTitle ? ` · ${b.placeTitle}` : ""}
          </small>
        </div>

        <StatusPill status={b.status} />
        <p className={styles.text}>Assim que a Carolina conferir o Pix, seu horário fica confirmado.</p>

        <div className={styles.actions}>
          <Button variant="gold" icon="whatsapp" href={wa} target="_blank" rel="noopener noreferrer" className={styles.wa}>
            Falar com a profissional
          </Button>
          <Button variant="ghost" onClick={close}>
            Entendi
          </Button>
        </div>
      </div>
    </div>
  );
}
