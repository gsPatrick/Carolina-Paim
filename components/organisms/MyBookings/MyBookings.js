"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BookingHeader from "@/components/organisms/BookingHeader/BookingHeader";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import TextField from "@/components/molecules/TextField/TextField";
import StatusPill from "@/components/molecules/StatusPill/StatusPill";
import SummaryList from "@/components/molecules/SummaryList/SummaryList";
import { bookingView, findByPhone, myBookings, refreshBookings } from "@/lib/mock/bookings";
import { longDate, maskPhone, moneyCents } from "@/lib/format";
import { paidMessage, whatsappUrl } from "@/lib/whatsapp";
import s from "@/components/organisms/BookingFlow/step.module.css";
import styles from "./MyBookings.module.css";

function BookingItem({ b }) {
  return (
    <li className={[styles.item, !b.upcoming && styles.past].filter(Boolean).join(" ")}>
      <div className={styles.top}>
        <span className={styles.when}>
          <b>{longDate(b.date)}</b>
          <span>às {b.time}</span>
        </span>
        {b.upcoming ? <StatusPill status={b.status} small /> : <span className={styles.done}>Já foi</span>}
      </div>
      <SummaryList
        rows={[
          { icon: "sparkle", label: "Serviços", value: b.serviceNames },
          { icon: b.place === "domiciliar" ? "home" : "studio", label: "Local", value: b.placeTitle },
          { icon: "pix", label: "Pix enviado", value: b.amount ? moneyCents(b.amount) : "-" },
          { icon: "receipt", label: "Código", value: b.ref },
        ]}
      />
      {b.upcoming ? (
        <Button variant="ghost" icon="whatsapp" href={whatsappUrl(paidMessage(b))} target="_blank" rel="noopener noreferrer">
          Falar com a profissional
        </Button>
      ) : null}
    </li>
  );
}

/** Recuperar pelo WhatsApp: para quem limpou o navegador ou trocou de celular. */
function FindByPhone({ onFound, open }) {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState({ busy: false, msg: "", error: "" });

  const submit = async (e) => {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 10) {
      setState({ busy: false, msg: "", error: "Digite o WhatsApp com DDD." });
      return;
    }
    setState({ busy: true, msg: "", error: "" });
    try {
      const { found, all } = await findByPhone(phone);
      onFound(all);
      setState({ busy: false, error: "", msg: found ? `Encontramos ${found} agendamento${found === 1 ? "" : "s"}.` : "Nenhum agendamento com esse WhatsApp." });
    } catch {
      setState({ busy: false, msg: "", error: "Não deu para buscar agora. Tente de novo daqui a pouco." });
    }
  };

  return (
    <details className={styles.find} open={open}>
      <summary>
        <Icon name="phone" size={20} />
        <span>Não está vendo seu agendamento?</span>
      </summary>
      <form onSubmit={submit} className={styles.form}>
        <p>Se você limpou o navegador ou trocou de celular, digite o WhatsApp que usou para agendar.</p>
        <TextField
          id="f-find"
          label="Seu WhatsApp"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(71) 99999-9999"
          value={phone}
          onChange={(e) => setPhone(maskPhone(e.target.value))}
          error={state.error}
        />
        <Button type="submit" disabled={state.busy}>
          {state.busy ? "Buscando..." : "Buscar meus agendamentos"}
        </Button>
        {state.msg ? (
          <p className={styles.msg} role="status">
            {state.msg}
          </p>
        ) : null}
      </form>
    </details>
  );
}

export default function MyBookings() {
  const router = useRouter();
  const [list, setList] = useState(null);

  useEffect(() => {
    setList(myBookings());
    refreshBookings().then((l) => l.length && setList(l));
  }, []);

  const views = (list || []).map(bookingView);
  const upcoming = views.filter((b) => b.upcoming).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const past = views.filter((b) => !b.upcoming).sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));

  return (
    <div className={styles.page}>
      <BookingHeader onBack={() => (window.history.length > 1 ? router.back() : router.push("/"))} />
      <main className={styles.main}>
        <div className={s.intro}>
          <h1 className={s.title}>Meus agendamentos</h1>
          <p className={s.sub}>Aqui ficam os horários que você marcou neste celular.</p>
        </div>

        {list && !views.length ? (
          <div className={styles.empty}>
            <Icon name="calendar" size={28} />
            <p>Você ainda não tem agendamentos por aqui.</p>
          </div>
        ) : null}

        {upcoming.length ? (
          <>
            <h2 className={s.section}>Próximos</h2>
            <ul className={styles.list}>
              {upcoming.map((b) => (
                <BookingItem key={b.ref} b={b} />
              ))}
            </ul>
          </>
        ) : null}

        {past.length ? (
          <>
            <h2 className={s.section}>Anteriores</h2>
            <ul className={styles.list}>
              {past.map((b) => (
                <BookingItem key={b.ref} b={b} />
              ))}
            </ul>
          </>
        ) : null}

        {list ? <FindByPhone onFound={setList} open={!views.length} /> : null}

        <div className={styles.cta}>
          <Button href="/agendar" icon="calendar">
            Fazer outro agendamento
          </Button>
        </div>
      </main>
    </div>
  );
}
