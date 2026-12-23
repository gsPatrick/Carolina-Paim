"use client";

import { useState } from "react";
import Icon from "@/components/atoms/Icon/Icon";
import styles from "./CopyField.module.css";

/** Copia um texto. Funciona também fora de https (celular abrindo pelo IP da rede). */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {}
  ta.remove();
  return ok;
}

/** Botão grande "Copiar código Pix" que vira "Copiado!" por alguns segundos. */
export default function CopyField({ value, label = "Copiar código Pix", done = "Código copiado!" }) {
  const [state, setState] = useState("idle");

  const onCopy = async () => {
    const ok = await copyText(value);
    setState(ok ? "ok" : "fail");
    setTimeout(() => setState("idle"), 3000);
  };

  return (
    <div className={styles.root}>
      <button type="button" className={[styles.btn, state === "ok" && styles.ok].filter(Boolean).join(" ")} onClick={onCopy}>
        <Icon name={state === "ok" ? "check" : "copy"} size={22} strokeWidth={2.2} />
        <span aria-live="polite">{state === "ok" ? done : label}</span>
      </button>
      {state === "fail" ? <p className={styles.fail}>Não deu para copiar. Toque e segure no código abaixo para copiar.</p> : null}
      <p className={styles.code} aria-label="Código Pix">
        {value}
      </p>
    </div>
  );
}
