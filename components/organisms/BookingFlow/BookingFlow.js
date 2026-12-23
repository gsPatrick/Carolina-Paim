"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import BookingHeader from "@/components/organisms/BookingHeader/BookingHeader";
import ActionBar from "@/components/organisms/ActionBar/ActionBar";
import PlaceStep from "@/components/organisms/PlaceStep/PlaceStep";
import ServiceStep from "@/components/organisms/ServiceStep/ServiceStep";
import DayStep from "@/components/organisms/DayStep/DayStep";
import TimeStep from "@/components/organisms/TimeStep/TimeStep";
import DetailsStep, { detailsErrors } from "@/components/organisms/DetailsStep/DetailsStep";
import PaymentStep from "@/components/organisms/PaymentStep/PaymentStep";
import { pickServices, totalMinutes } from "@/lib/services";
import { selectionSummary, totalLabel, totalValue } from "@/lib/price";
import { amountToPay, newBookingRef, pixCode } from "@/lib/pix";
import { submitBooking } from "@/lib/mock/bookings";
import { daySchedule } from "@/lib/mock/availability";
import { moneyCents, shortDate } from "@/lib/format";
import s from "./step.module.css";
import styles from "./BookingFlow.module.css";

const KEY = "cp-booking-v1";

/**
 * Fluxo do agendamento:
 *   0 local (studio ou domiciliar — antes das etapas, sem barrinha)
 *   1 serviço · 2 dia · 3 horário · 4 seus dados · 5 pagamento (Pix) = "Etapa 1..5 de 5"
 * Depois de enviar o comprovante volta para a página inicial, que mostra o aviso
 * "Você tem um agendamento" e o cartão "Meus agendamentos".
 * Cada etapa entra no histórico do navegador: o voltar do celular volta uma etapa.
 * As escolhas ficam guardadas na sessão (recarregar a página não perde nada).
 */
export default function BookingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState("next");
  const [place, setPlace] = useState(null);
  const [ids, setIds] = useState([]);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "", reference: "", note: "" });
  const [showErrors, setShowErrors] = useState(false);
  const [ref, setRef] = useState(null);
  const [file, setFile] = useState(null);
  const [sending, setSending] = useState(false);
  const doneRef = useRef(false);
  const [ready, setReady] = useState(false); // só salva depois de restaurar
  const titleRef = useRef(null);

  const chosen = useMemo(() => pickServices(ids), [ids]);
  const minutes = totalMinutes(chosen);

  // restaura escolhas da sessão
  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem(KEY) || "{}");
      if (d.place) setPlace(d.place);
      if (Array.isArray(d.ids)) setIds(d.ids);
      if (d.date) setDate(d.date);
      if (d.time) setTime(d.time);
      if (d.form) setForm((f) => ({ ...f, ...d.form }));
      if (d.ref) setRef(d.ref);
    } catch {}
    setReady(true);
    window.history.replaceState({ ...window.history.state, cpStep: 0 }, "");
    const onPop = (e) => {
      // depois de enviado, voltar sai do fluxo (não volta para o pagamento)
      if (doneRef.current) {
        // espera o Next terminar de tratar o "voltar" antes de trocar de página
        setTimeout(() => router.replace("/"), 0);
        return;
      }
      const n = e.state?.cpStep ?? 0;
      setStep((cur) => {
        setDir(n < cur ? "back" : "next");
        return n;
      });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (doneRef.current) return;
      sessionStorage.setItem(KEY, JSON.stringify({ place, ids, date, time, form, ref }));
    } catch {}
  }, [ready, place, ids, date, time, form, ref]);

  // ao trocar de etapa: volta ao topo e leva o foco para o título (leitor de tela)
  useEffect(() => {
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [step]);

  // se mudou serviço ou dia e o horário não serve mais, limpa o horário
  useEffect(() => {
    if (!date || !time) return;
    const ok = daySchedule(date, minutes).some((x) => x.time === time && x.status === "free");
    if (!ok) setTime(null);
  }, [date, minutes, time]);

  const goTo = (n) => {
    setDir("next");
    window.history.pushState({ ...window.history.state, cpStep: n }, "");
    setStep(n);
  };
  const back = () => (step > 0 ? window.history.back() : router.push("/"));

  const pickPlace = (id) => {
    setPlace(id);
    goTo(1);
  };
  const toggle = (id) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const pickDate = (iso) => {
    if (iso !== date) setTime(null);
    setDate(iso);
  };

  const errors = detailsErrors(form, place);
  const total = totalValue(chosen);
  const amount = amountToPay(total);
  const code = useMemo(() => (ref && amount > 0 ? pixCode({ amount, txid: ref }) : ""), [ref, amount]);

  const onField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const toPayment = () => {
    if (Object.keys(errors).length) {
      setShowErrors(true);
      const first = ["name", "phone", "address"].find((k) => errors[k]);
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!ref) setRef(newBookingRef());
    goTo(5);
  };

  const send = async () => {
    if (!file || sending) return;
    setSending(true);
    await submitBooking({ ref, place, ids, date, time, ...form, amount }, file);
    doneRef.current = true;
    try {
      sessionStorage.removeItem(KEY);
    } catch {}
    router.replace("/");
  };

  const freeCount = date ? daySchedule(date, minutes).filter((x) => x.status === "free").length : 0;

  const bar = [
    null, // local: tocar no cartão já avança, sem barra embaixo
    { summary: selectionSummary(chosen), hint: "Escolha pelo menos um serviço", ok: chosen.length > 0, next: () => goTo(2) },
    {
      summary: date ? `${shortDate(date)} · ${freeCount} horário${freeCount === 1 ? "" : "s"} livre${freeCount === 1 ? "" : "s"}` : "",
      hint: "Toque em um dia do calendário",
      ok: Boolean(date) && freeCount > 0,
      next: () => goTo(3),
    },
    { summary: time ? `${shortDate(date)} às ${time}` : "", hint: "Toque em um horário livre", ok: Boolean(time), next: () => goTo(4) },
    { summary: `Total ${totalLabel(chosen)}`, hint: "", ok: true, label: "Ir para o pagamento", next: toPayment },
    {
      summary: file ? "Comprovante pronto para enviar" : `Pix de ${moneyCents(amount)}`,
      hint: "",
      ok: Boolean(file) && !sending,
      label: sending ? "Enviando..." : "Enviar comprovante",
      icon: "upload",
      next: send,
    },
  ][step];

  return (
    <div className={styles.page}>
      <BookingHeader step={step > 0 ? step - 1 : undefined} onBack={back} />

      <main className={[styles.main, step === 0 && styles.noBar].filter(Boolean).join(" ")}>
        <div key={step} className={s.stage} data-dir={dir}>
          {step === 0 ? <PlaceStep place={place} onPick={pickPlace} titleRef={titleRef} /> : null}
          {step === 1 ? <ServiceStep ids={ids} onToggle={toggle} titleRef={titleRef} /> : null}
          {step === 2 ? <DayStep date={date} minutes={minutes} onChange={pickDate} titleRef={titleRef} /> : null}
          {step === 3 && date ? (
            <TimeStep date={date} minutes={minutes} time={time} onChange={setTime} onChangeDay={back} titleRef={titleRef} />
          ) : null}
          {step === 4 ? (
            <DetailsStep
              place={place}
              services={chosen}
              date={date}
              time={time}
              form={form}
              onField={onField}
              errors={showErrors ? errors : {}}
              onEdit={(n) => goTo(n)}
              titleRef={titleRef}
            />
          ) : null}
          {step === 5 ? (
            <PaymentStep amount={amount} hasPriceFrom={chosen.some((x) => x.priceFrom)} code={code} file={file} onFile={setFile} titleRef={titleRef} />
          ) : null}
        </div>
      </main>

      {bar ? <ActionBar summary={bar.summary} hint={bar.hint} label={bar.label} icon={bar.icon} disabled={!bar.ok} onAction={bar.next} /> : null}
    </div>
  );
}
