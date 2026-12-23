"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Icon from "@/components/atoms/Icon/Icon";
import IconButton from "@/components/atoms/IconButton/IconButton";
import Button from "@/components/atoms/Button/Button";
import Stars from "@/components/molecules/Stars/Stars";
import styles from "./PostViewer.module.css";

/**
 * Foto aberta, com a avaliação da cliente embaixo.
 * Celular: tela cheia. Computador: janela com a foto ao lado do texto.
 * Passa para a próxima arrastando o dedo na foto, pelas setas ou pelo teclado.
 */
export default function PostViewer({ items, index, onClose, onGo }) {
  const item = items[index];
  const closeRef = useRef(null);
  const touch = useRef(null);
  const first = index === 0;
  const last = index === items.length - 1;

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && !last) onGo(index + 1);
      if (e.key === "ArrowLeft" && !first) onGo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, first, last, onClose, onGo]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0 && !last) onGo(index + 1);
    if (dx > 0 && !first) onGo(index - 1);
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={`Trabalho ${index + 1} de ${items.length}`}>
      <button type="button" className={styles.backdrop} aria-hidden="true" tabIndex={-1} onClick={onClose} />

      <div className={styles.sheet}>
        <div className={styles.top}>
          <IconButton ref={closeRef} icon="close" label="Fechar" onClick={onClose} />
          <p className={styles.count}>
            {index + 1} de {items.length}
          </p>
          <span className={styles.spacer} />
        </div>

        <div className={styles.media} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div key={item.src} className={styles.frame}>
            <Image src={item.src} alt={`Unhas feitas pela Carolina${item.caption ? `: ${item.caption}` : ""}`} fill sizes="(max-width: 899px) 100vw, 560px" className={styles.img} priority />
          </div>
          <button type="button" className={[styles.nav, styles.prev].join(" ")} disabled={first} aria-label="Foto anterior" onClick={() => onGo(index - 1)}>
            <Icon name="back" size={24} strokeWidth={2.4} />
          </button>
          <button type="button" className={[styles.nav, styles.next].join(" ")} disabled={last} aria-label="Próxima foto" onClick={() => onGo(index + 1)}>
            <Icon name="next" size={24} strokeWidth={2.4} />
          </button>
          {item.kind === "reel" ? (
            <span className={styles.reel}>
              <Icon name="play" size={14} strokeWidth={0} /> Vídeo
            </span>
          ) : null}
        </div>

        <div key={index} className={styles.info}>
          <figure className={styles.review}>
            <Stars value={item.review.stars} size={24} />
            <blockquote className={styles.quote}>“{item.review.text}”</blockquote>
            <figcaption className={styles.who}>
              <span className={styles.avatar} aria-hidden="true">
                {item.review.name.replace("Dona ", "").charAt(0)}
              </span>
              <span>
                <b>{item.review.name}</b>
                <small>Fez {item.review.service.toLowerCase()}</small>
              </span>
            </figcaption>
          </figure>

          {item.caption ? (
            <p className={styles.caption}>
              <b>Carolina:</b> {item.caption}
            </p>
          ) : null}

          <div className={styles.actions}>
            <Button href="/agendar" icon="calendar">
              Quero agendar
            </Button>
            <a className={styles.ig} href={item.link} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={20} />
              {item.kind === "reel" ? "Ver o vídeo no Instagram" : "Ver no Instagram"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
