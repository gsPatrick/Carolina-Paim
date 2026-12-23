import { BUSINESS } from "@/config/business";
import { longDate } from "@/lib/format";
import { priceLabel, totalLabel } from "@/lib/price";
import { findPlace } from "@/lib/places";

export function bookingMessage({ place, services, date, time, name, note }) {
  const lines = [
    `Olá, Carolina! Gostaria de agendar um horário.`,
    ``,
    `Local: ${findPlace(place)?.label ?? "-"}`,
    services.length === 1 ? `Serviço: ${services[0].name} (${priceLabel(services[0])})` : `Serviços:`,
    ...(services.length > 1 ? services.map((s) => `• ${s.name} (${priceLabel(s)})`) : []),
    ...(services.length > 1 ? [`Total: ${totalLabel(services)}`] : []),
    `Dia: ${longDate(date)}`,
    `Horário: ${time}`,
    `Nome: ${name.trim()}`,
  ];
  if (note && note.trim()) lines.push(`Observação: ${note.trim()}`);
  return lines.join("\n");
}

/** Mensagem depois de pagar: avisa que o comprovante foi enviado pelo site. */
export function paidMessage({ ref, place, services, date, time, name, amount }) {
  const lines = [
    `Olá, Carolina! Acabei de agendar pelo site e enviei o comprovante do Pix.`,
    ``,
    `Código: ${ref}`,
    `Local: ${findPlace(place)?.label ?? "-"}`,
    services.length === 1 ? `Serviço: ${services[0].name}` : `Serviços: ${services.map((s) => s.name).join(", ")}`,
    `Dia: ${longDate(date)}`,
    `Horário: ${time}`,
    `Pix: ${amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`,
    `Nome: ${name.trim()}`,
  ];
  return lines.join("\n");
}

export function whatsappUrl(message) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
