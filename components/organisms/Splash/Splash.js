"use client";

import { useEffect, useId, useRef, useState } from "react";
import { takeSkipSplash } from "@/lib/mock/bookings";
import styles from "./Splash.module.css";

// toca uma vez a cada vez que o site é aberto (ou recarregado); voltar do agendamento não repete
let played = false;

const STAR = "M0 -7 L1.6 -1.6 L7 0 L1.6 1.6 L0 7 L-1.6 1.6 L-7 0 L-1.6 -1.6Z";

/**
 * Abertura: uma unha recebe esmalte dourado, o nome "Carolina Paim" é escrito
 * à mão, um traço de pincel passa por baixo e a frase aparece. Toque para pular.
 */
export default function Splash() {
  const [phase, setPhase] = useState(() => (played ? "gone" : "wait")); // wait → play → out → gone
  const [box, setBox] = useState("0 -90 640 120");
  const textRef = useRef(null);
  const timers = useRef([]);
  const locked = useRef(false); // só destrava a rolagem se foi a abertura que travou
  const skipRef = useRef(null); // decidido uma vez (o modo estrito do React roda o efeito duas vezes)
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    if (phase !== "wait") return;
    played = true;
    // acabou de enviar o comprovante: vai direto para o aviso, sem abertura
    if (skipRef.current === null) skipRef.current = takeSkipSplash();
    if (skipRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      return;
    }
    document.documentElement.style.overflow = "hidden";
    locked.current = true;
    let alive = true;

    const start = () => {
      if (!alive) return;
      try {
        const b = textRef.current.getBBox();
        const pad = 14;
        setBox(`${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`);
      } catch {}
      setPhase("play");
      timers.current.push(setTimeout(() => setPhase("out"), 3500));
      timers.current.push(setTimeout(() => setPhase("gone"), 4150));
    };

    // espera a letra do logo carregar (no máximo 1,5 s) para escrever com a letra certa
    const family = textRef.current ? getComputedStyle(textRef.current).fontFamily : "";
    const timeout = new Promise((r) => setTimeout(r, 1500));
    Promise.race([document.fonts?.load(`100px ${family}`) ?? Promise.resolve(), timeout]).then(start, start);

    return () => {
      alive = false;
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase === "gone" && locked.current) {
      document.documentElement.style.overflow = "";
      locked.current = false;
    }
  }, [phase]);

  if (phase === "gone") return null;

  const skip = () => {
    timers.current.forEach(clearTimeout);
    setPhase("out");
    timers.current = [setTimeout(() => setPhase("gone"), 650)];
  };

  const Name = ({ refEl }) => (
    <text ref={refEl} x="0" y="0" className={styles.name}>
      Carolina <tspan className={styles.paim}>Paim</tspan>
    </text>
  );

  return (
    <div className={styles.splash} data-phase={phase} onClick={skip} aria-hidden="true">
      <div className={styles.inner}>
        {/* unha recebendo esmalte dourado */}
        <span className={styles.nailWrap}>
          <svg className={styles.nail} viewBox="0 0 64 96">
            <defs>
              <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e2c07e" />
                <stop offset="0.5" stopColor="#b8893e" />
                <stop offset="1" stopColor="#8a6424" />
              </linearGradient>
              <clipPath id={`c${id}`}>
                <path d="M32 12C42 12 48 24 48 40V58C48 64 44 68 38 68H26C20 68 16 64 16 58V40C16 24 22 12 32 12Z" />
              </clipPath>
            </defs>
            <path className={styles.finger} d="M6 96V42C6 17 19 3 32 3S58 17 58 42V96" />
            <path className={styles.bed} d="M32 12C42 12 48 24 48 40V58C48 64 44 68 38 68H26C20 68 16 64 16 58V40C16 24 22 12 32 12Z" />
            <g clipPath={`url(#c${id})`}>
              <rect className={styles.polish} x="10" y="6" width="44" height="66" fill={`url(#g${id})`} />
            </g>
            <path className={styles.glint} d="M25 26C24 34 24 44 25.5 54" />
          </svg>
          <svg className={[styles.star, styles.s1].join(" ")} viewBox="-8 -8 16 16"><path d={STAR} /></svg>
          <svg className={[styles.star, styles.s2].join(" ")} viewBox="-8 -8 16 16"><path d={STAR} /></svg>
        </span>

        {/* nome sendo escrito: contorno desenhado + tinta preenchendo logo atrás */}
        <span className={styles.logo}>
          <svg className={styles.ink} viewBox={box}>
            <Name refEl={textRef} />
          </svg>
          <svg className={styles.fill} viewBox={box}>
            <Name />
          </svg>
        </span>

        {/* traço de pincel de esmalte */}
        <span className={styles.brushWrap}>
          <svg className={styles.brush} viewBox="0 0 300 24" preserveAspectRatio="none">
            <path d="M8 15C60 6 118 20 176 12S262 7 292 11" />
          </svg>
          <svg className={[styles.star, styles.s3].join(" ")} viewBox="-8 -8 16 16"><path d={STAR} /></svg>
        </span>

        <p className={styles.tagline}>Unhas impecáveis, com foco em autoestima e elegância</p>
      </div>
    </div>
  );
}
