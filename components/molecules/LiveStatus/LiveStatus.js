"use client";

import { useEffect, useState } from "react";
import { liveStatus } from "@/lib/mock/availability";
import styles from "./LiveStatus.module.css";

function text(s) {
  if (s.state === "busy") return ["Carolina está atendendo agora", `Fica livre às ${s.until}`];
  if (s.state === "break") return ["Carolina está no intervalo", `Volta às ${s.until}`];
  if (s.state === "free") return ["Carolina está livre agora", "Tem horário hoje"];
  return ["Fora do horário de atendimento", s.opens ? `Abre ${s.opens.label} às ${s.opens.at}` : ""];
}

/** Aviso ao vivo do que a Carolina está fazendo agora. Atualiza a cada minuto. */
export default function LiveStatus() {
  const [s, setS] = useState(null);

  useEffect(() => {
    const tick = () => setS(liveStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!s) return <div className={styles.placeholder} aria-hidden="true" />;
  const [title, sub] = text(s);
  return (
    <div className={[styles.root, styles[s.state]].join(" ")} role="status">
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.text}>
        <b>{title}</b>
        {sub ? <span>{sub}</span> : null}
      </span>
    </div>
  );
}
