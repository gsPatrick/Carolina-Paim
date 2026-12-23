import SummaryList from "@/components/molecules/SummaryList/SummaryList";
import TextField from "@/components/molecules/TextField/TextField";
import { findPlace } from "@/lib/places";
import { totalLabel } from "@/lib/price";
import { longDate, maskPhone } from "@/lib/format";
import s from "@/components/organisms/BookingFlow/step.module.css";
import styles from "./DetailsStep.module.css";

/** O que falta preencher. Vazio = tudo certo. */
export function detailsErrors(form, place) {
  const e = {};
  if (form.name.trim().length < 2) e.name = "Escreva seu nome.";
  const digits = form.phone.replace(/\D/g, "");
  if (digits.length < 10) e.phone = "Escreva seu WhatsApp com DDD. Ex.: (71) 99999-9999";
  if (place === "domiciliar" && form.address.trim().length < 8) e.address = "Escreva o endereço onde a Carolina vai te atender.";
  return e;
}

/** Etapa 4 — confere o resumo e preenche os dados. */
export default function DetailsStep({ place, services, date, time, form, onField, errors, onEdit, titleRef }) {
  const p = findPlace(place);
  const set = (k) => (e) => onField(k, k === "phone" ? maskPhone(e.target.value) : e.target.value);

  return (
    <>
      <div className={s.intro}>
        <h1 ref={titleRef} tabIndex={-1} className={s.title}>
          Confira e coloque seus dados
        </h1>
        <p className={s.sub}>Veja se está tudo certo. Para mudar algo, toque em Alterar.</p>
      </div>

      <div className={s.card}>
        <SummaryList
          rows={[
            { icon: p?.icon || "pin", label: "Local", value: p?.title, onEdit: () => onEdit(0) },
            { icon: "sparkle", label: "Serviços", value: services.map((x) => x.name).join(" + "), onEdit: () => onEdit(1) },
            { icon: "calendar", label: "Dia", value: date ? longDate(date) : "", onEdit: () => onEdit(2) },
            { icon: "clock", label: "Horário", value: time, onEdit: () => onEdit(3) },
          ]}
        />
        <p className={styles.total}>
          <span>Total</span>
          <b>{totalLabel(services)}</b>
        </p>
      </div>

      <h2 className={s.section}>Seus dados</h2>
      <div className={s.stack}>
        <TextField id="f-name" label="Seu nome" autoComplete="name" autoCapitalize="words" placeholder="Ex.: Maria Souza" value={form.name} onChange={set("name")} error={errors.name} />
        <TextField
          id="f-phone"
          label="Seu WhatsApp"
          hint="A Carolina confirma o horário por aqui."
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(71) 99999-9999"
          value={form.phone}
          onChange={set("phone")}
          error={errors.phone}
        />
        {place === "domiciliar" ? (
          <>
            <TextField
              id="f-address"
              label="Endereço do atendimento"
              hint="Rua, número e bairro."
              multiline
              autoComplete="street-address"
              value={form.address}
              onChange={set("address")}
              error={errors.address}
            />
            <TextField id="f-ref" label="Ponto de referência" optional value={form.reference} onChange={set("reference")} />
          </>
        ) : null}
        <TextField id="f-note" label="Recado para a Carolina" optional multiline placeholder="Ex.: tenho alergia a algum produto" value={form.note} onChange={set("note")} />
      </div>
    </>
  );
}
