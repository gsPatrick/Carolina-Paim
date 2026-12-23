"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/atoms/Icon/Icon";
import { myBookings, nextBooking, refreshBookings } from "@/lib/mock/bookings";
import { shortDate } from "@/lib/format";
import styles from "./MyBookingsLink.module.css";

/** Cartão fino da página inicial. Só aparece se a cliente já agendou neste aparelho. */
export default function MyBookingsLink() {
  const [list, setList] = useState(null);

  useEffect(() => {
    setList(myBookings());
    refreshBookings().then((l) => l.length && setList(l));
  }, []);

  if (!list?.length) return null;
  const next = nextBooking(list);
  const line = next
    ? `Próximo: ${shortDate(next.date)}, ${next.time}`
    : `${list.length} agendamento${list.length === 1 ? "" : "s"} anterior${list.length === 1 ? "" : "es"}`;

  return (
    <Link href="/meus-agendamentos" className={styles.link}>
      <span className={styles.icon}>
        <Icon name="calendar" size={22} />
      </span>
      <span className={styles.text}>
        <b>Meus agendamentos</b>
        <small>
          {line}
        </small>
      </span>
      <Icon name="next" size={22} strokeWidth={2.2} className={styles.go} />
    </Link>
  );
}
