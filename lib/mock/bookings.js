import { pickServices } from "@/lib/services";
import { findPlace } from "@/lib/places";
import { toISODate } from "@/lib/format";

/**
 * Agendamentos da cliente.
 * Ficam salvos em dois lugares:
 *   1. no aparelho (localStorage "cp-bookings"), para aparecer na hora na página inicial;
 *   2. no servidor (/api/agendamentos, MOCK), ligados ao WhatsApp, para recuperar se ela
 *      limpar o navegador ou trocar de celular.
 * O comprovante (arquivo) ainda não é enviado: só nome, tipo e tamanho. Na API real (ap/)
 * o arquivo vai junto e a Carolina confirma no sistema dela → status "agendado".
 */
const KEY = "cp-bookings";
const JUST = "cp-just-booked"; // mostra o aviso na página inicial logo depois de enviar
const SKIP = "cp-skip-splash"; // e pula a abertura animada nessa volta (sinal separado: cada um lê o seu)
const API = "/api/agendamentos";

export const STATUS = {
  aguardando_confirmacao: "Aguardando confirmação",
  agendado: "Agendado",
};

function readLocal() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
function writeLocal(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 30)));
  } catch {}
}

/** Junta registros novos aos do aparelho (pelo código), sem perder o que já tinha. */
function merge(list) {
  const map = new Map(readLocal().map((b) => [b.ref, b]));
  for (const b of list) map.set(b.ref, { ...map.get(b.ref), ...b });
  const all = [...map.values()].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  writeLocal(all);
  return all;
}

export async function submitBooking(booking, receipt) {
  const record = {
    ...booking,
    receipt: { name: receipt.name, type: receipt.type, size: receipt.size },
    status: "aguardando_confirmacao",
    createdAt: new Date().toISOString(),
  };
  try {
    const res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record) });
    if (res.ok) Object.assign(record, await res.json(), { synced: true });
  } catch {
    // sem internet/servidor: fica só no aparelho por enquanto
  }
  merge([record]);
  try {
    sessionStorage.setItem(JUST, record.ref);
    sessionStorage.setItem(SKIP, "1");
  } catch {}
  return record;
}

/** Agendamento recém-enviado (uma vez só), para o aviso da página inicial. */
export function takeJustBooked() {
  try {
    const ref = sessionStorage.getItem(JUST);
    if (!ref) return null;
    sessionStorage.removeItem(JUST);
    return readLocal().find((b) => b.ref === ref) || null;
  } catch {
    return null;
  }
}
/** A abertura deve ser pulada? (uma vez só, logo depois de enviar) */
export function takeSkipSplash() {
  try {
    const v = sessionStorage.getItem(SKIP);
    sessionStorage.removeItem(SKIP);
    return Boolean(v);
  } catch {
    return false;
  }
}

export function myBookings() {
  return readLocal();
}

/** Atualiza o status dos agendamentos do aparelho com o que está no servidor. */
export async function refreshBookings() {
  const refs = readLocal().map((b) => b.ref);
  if (!refs.length) return [];
  try {
    const res = await fetch(`${API}?refs=${encodeURIComponent(refs.join(","))}`, { cache: "no-store" });
    if (res.ok) return merge(await res.json());
  } catch {}
  return readLocal();
}

/** Recupera pelo WhatsApp (quando limpou o navegador ou trocou de celular). */
export async function findByPhone(phone) {
  const tel = String(phone).replace(/\D/g, "");
  const res = await fetch(`${API}?telefone=${tel}`, { cache: "no-store" });
  if (!res.ok) throw new Error("busca");
  const found = await res.json();
  return { found: found.length, all: merge(found) };
}

/** Dados prontos para mostrar na tela. */
export function bookingView(b) {
  const services = pickServices(b.ids || []);
  const today = toISODate(new Date());
  return {
    ...b,
    services,
    serviceNames: services.map((s) => s.name).join(" + "),
    placeTitle: findPlace(b.place)?.title || "",
    statusLabel: STATUS[b.status] || b.status,
    upcoming: String(b.date) >= today,
  };
}

/** Próximo agendamento (o mais perto de hoje), para o cartão da página inicial. */
export function nextBooking(list) {
  const views = list.map(bookingView);
  const up = views.filter((b) => b.upcoming).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  return up[0] || null;
}
