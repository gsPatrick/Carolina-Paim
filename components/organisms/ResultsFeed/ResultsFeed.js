"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import BookingHeader from "@/components/organisms/BookingHeader/BookingHeader";
import PostViewer from "@/components/organisms/PostViewer/PostViewer";
import FeedTile from "@/components/molecules/FeedTile/FeedTile";
import Stars from "@/components/molecules/Stars/Stars";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import { AVERAGE, INSTAGRAM, RESULTS } from "@/lib/results";
import styles from "./ResultsFeed.module.css";

/**
 * Galeria de resultados no formato do Instagram: perfil em cima, fotos em grade.
 * Tocar numa foto abre ela grande com a avaliação da cliente.
 * Abrir a foto entra no histórico: o voltar do celular fecha a foto.
 */
export default function ResultsFeed() {
  const router = useRouter();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const onPop = (e) => setOpen(e.state?.cpPost ?? null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openPost = useCallback((i) => {
    window.history.pushState({ ...window.history.state, cpPost: i }, "");
    setOpen(i);
  }, []);
  const goPost = useCallback((i) => {
    window.history.replaceState({ ...window.history.state, cpPost: i }, "");
    setOpen(i);
  }, []);
  const closePost = useCallback(() => window.history.back(), []);

  return (
    <div className={styles.page}>
      <BookingHeader onBack={() => router.push("/")} />

      <main className={styles.main}>
        <section className={styles.profile} aria-label="Perfil">
          <div className={styles.row}>
            <span className={styles.avatar}>
              <Image src={RESULTS[0].src} alt="" fill sizes="96px" className={styles.avatarImg} priority />
            </span>
            <dl className={styles.stats}>
              <div>
                <dt>trabalhos</dt>
                <dd>{RESULTS.length}</dd>
              </div>
              <div>
                <dt>nota das clientes</dt>
                <dd>
                  {AVERAGE} <Icon name="star" size={18} strokeWidth={1.4} className={styles.star} />
                </dd>
              </div>
            </dl>
          </div>

          <div className={styles.bio}>
            <h1 className={styles.name}>Carolina Paim</h1>
            <p>Especialista em unhas impecáveis, com foco em autoestima e elegância.</p>
            <p className={styles.place}>
              <Icon name="pin" size={18} /> {INSTAGRAM.place} · {INSTAGRAM.mode}
            </p>
          </div>

          <div className={styles.buttons}>
            <Button href="/agendar" icon="calendar">
              Agendar horário
            </Button>
            <a className={styles.igBtn} href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={22} />
              <span>@{INSTAGRAM.handle}</span>
            </a>
          </div>
        </section>

        <p className={styles.hint}>
          <Icon name="gallery" size={20} />
          Toque em uma foto para ver o que a cliente achou
        </p>

        <div className={styles.grid}>
          {RESULTS.map((item, i) => (
            <FeedTile key={item.file} item={item} index={i} onOpen={openPost} />
          ))}
        </div>

        <div className={styles.end}>
          <Stars value={5} />
          <p>Gostou? Escolha seu serviço e o melhor horário para você.</p>
          <Button href="/agendar" icon="calendar">
            Agendar horário
          </Button>
        </div>
      </main>

      {open !== null && RESULTS[open] ? <PostViewer items={RESULTS} index={open} onClose={closePost} onGo={goPost} /> : null}
    </div>
  );
}
