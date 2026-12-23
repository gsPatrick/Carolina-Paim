"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "@/components/atoms/Icon/Icon";
import styles from "./ReceiptPicker.module.css";

const MAX_MB = 10;

/**
 * Escolher o comprovante: foto, print da tela ou PDF.
 * No celular abre a galeria/câmera/arquivos. Mostra a miniatura antes de enviar.
 */
export default function ReceiptPicker({ file, onChange }) {
  const input = useRef(null);
  const box = useRef(null);
  const lastHeight = useRef(0);
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [preview, setPreview] = useState(null);
  const [imgReady, setImgReady] = useState(false);

  // Troca de "escolher" para "escolhido" sem pulo: anima a altura da caixa.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const to = el.getBoundingClientRect().height;
    const from = lastHeight.current;
    lastHeight.current = to;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!from || Math.abs(from - to) < 1 || calm || !el.animate) return;
    el.style.overflow = "hidden";
    const anim = el.animate([{ height: `${from}px` }, { height: `${to}px` }], {
      duration: 850,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    });
    const done = () => { el.style.overflow = ""; };
    anim.onfinish = done;
    anim.oncancel = done;
    return () => anim.cancel();
  }, [file]);

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setImgReady(false);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!(f.type.startsWith("image/") || f.type === "application/pdf")) {
      setError("Envie uma foto, um print da tela ou um PDF.");
      setErrorKey((k) => k + 1);
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`O arquivo é muito grande. Envie um de até ${MAX_MB} MB.`);
      setErrorKey((k) => k + 1);
      return;
    }
    setError("");
    onChange(f);
  };

  return (
    <div className={styles.root}>
      <input ref={input} type="file" accept="image/*,application/pdf" className={styles.hidden} onChange={pick} tabIndex={-1} aria-hidden="true" />

      <div ref={box} className={styles.box}>
      {file ? (
        <div key={`${file.name}-${file.size}-${file.lastModified}`} className={styles.chosen}>
          <span className={styles.thumb}>
            {preview ? (
              <img
                src={preview}
                alt="Comprovante escolhido"
                className={imgReady ? styles.imgReady : undefined}
                onLoad={() => setImgReady(true)}
              />
            ) : (
              <Icon name="receipt" size={30} />
            )}
          </span>
          <span className={styles.info}>
            <b>
              <span className={styles.tick}>
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
              Comprovante escolhido
            </b>
            <small>{file.name}</small>
          </span>
          <button type="button" className={styles.change} onClick={() => input.current?.click()}>
            Trocar
          </button>
        </div>
      ) : (
        <button type="button" className={styles.drop} onClick={() => input.current?.click()}>
          <span className={styles.dropIcon}>
            <Icon name="upload" size={28} strokeWidth={2} />
          </span>
          <b>Escolher comprovante</b>
          <small>Foto, print da tela ou PDF</small>
        </button>
      )}
      </div>

      {error ? (
        <p key={errorKey} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
