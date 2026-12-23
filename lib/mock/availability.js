import { BUSINESS } from "@/config/business";
import { toISODate, parseISODate, weekdayNames } from "@/lib/format";

/**
 * MOCK da agenda. Gera horários ocupados de forma determinística por data
 * (a mesma data sempre mostra os mesmos ocupados), e hoje sempre coloca um
 * atendimento acontecendo agora, para a tela mostrar "Atendendo agora".
 * Substituir pela API da agenda da Carolina.
 */

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
export const toHHMM = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

const OPEN = toMin(BUSINESS.openAt);
const CLOSE = toMin(BUSINESS.closeAt);
const STEP = BUSINESS.slotStepMinutes;
const LUNCH = { start: 12 * 60, end: 13 * 60, kind: "break" };
const LEAD_MINUTES = 30; // antecedência mínima para marcar hoje

export const SLOT_LABEL = {
  free: "",
  busy: "Ocupado",
  break: "Intervalo",
  past: "Já passou",
  soon: "Em cima da hora",
  nofit: "Indisponível",
  now: "Atendendo agora",
};

function seeded(iso) {
  let h = 2166136261;
  for (const c of iso) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function today() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function nowMinutes() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

export function isOpenDay(date) {
  return BUSINESS.openDays.includes(date.getDay());
}

function lastBookableDay() {
  const d = today();
  d.setDate(d.getDate() + BUSINESS.bookingWindowDays);
  return d;
}

/** Blocos ocupados do dia: atendimentos (mock) + intervalo de almoço. */
function blocksFor(iso) {
  if (BUSINESS.demoAllFree) return [];
  const rand = seeded(iso);
  const blocks = [LUNCH];
  const n = 1 + Math.floor(rand() * 3);
  for (let i = 0; i < n; i++) {
    const start = OPEN + Math.floor(rand() * ((CLOSE - OPEN) / STEP)) * STEP;
    blocks.push({ start, end: Math.min(CLOSE, start + (2 + Math.floor(rand() * 3)) * STEP), kind: "busy" });
  }
  // hoje: um atendimento acontecendo agora (mock, para demonstrar o status ao vivo)
  if (iso === toISODate(today())) {
    const now = nowMinutes();
    if (now >= OPEN && now < CLOSE && !(now >= LUNCH.start && now < LUNCH.end)) {
      const start = Math.floor(now / STEP) * STEP - STEP;
      blocks.push({ start: Math.max(OPEN, start), end: Math.min(CLOSE, start + 4 * STEP), kind: "busy" });
    }
  }
  return blocks;
}

const overlaps = (a0, a1, b) => a0 < b.end && a1 > b.start;

/**
 * Todos os horários do dia, com o estado de cada um, para `minutes` de serviço.
 * status: free · busy · break · past · soon · nofit · now
 */
export function daySchedule(iso, minutes) {
  const date = parseISODate(iso);
  if (!isOpenDay(date) || date < today() || date > lastBookableDay()) return [];

  const blocks = blocksFor(iso);
  const isToday = iso === toISODate(today());
  const now = nowMinutes();
  const slots = [];

  for (let s = OPEN; s < CLOSE; s += STEP) {
    const e = s + STEP;
    const hit = blocks.find((b) => overlaps(s, e, b));
    let status;
    if (isToday && hit && hit.kind === "busy" && now >= s && now < e) status = "now";
    else if (isToday && s <= now) status = "past";
    else if (hit) status = hit.kind === "break" ? "break" : "busy";
    else if (isToday && s < now + LEAD_MINUTES) status = "soon";
    else if ((!BUSINESS.demoAllFree && s + minutes > CLOSE) || blocks.some((b) => overlaps(s, s + minutes, b))) status = "nofit";
    else status = "free";
    slots.push({ time: toHHMM(s), status });
  }
  return slots;
}

/** Estado do dia no calendário: free · full · ended · closed · past · out */
export function dayStatus(date, minutes) {
  if (date < today()) return "past";
  if (date > lastBookableDay()) return "out";
  if (!isOpenDay(date)) return "closed";
  const slots = daySchedule(toISODate(date), minutes);
  if (slots.some((s) => s.status === "free")) return "free";
  // hoje sem vaga só porque o dia está acabando: não é "lotado", é "encerrado"
  const lateOnly = (s) => s.status === "past" || s.status === "soon" || s.status === "now";
  const isToday = toISODate(date) === toISODate(today());
  if (isToday && slots.every((s) => lateOnly(s) || s.status === "break")) return "ended";
  return "full";
}

export function canGoToMonth(year, month) {
  const t = today();
  const first = new Date(year, month, 1);
  return first >= new Date(t.getFullYear(), t.getMonth(), 1) && first <= lastBookableDay();
}

export function groupByPeriod(slots) {
  const groups = [
    { id: "manha", title: "Manhã", items: [] },
    { id: "tarde", title: "Tarde", items: [] },
    { id: "noite", title: "Fim do dia", items: [] },
  ];
  for (const s of slots) {
    const h = Number(s.time.slice(0, 2));
    (h < 12 ? groups[0] : h < 17 ? groups[1] : groups[2]).items.push(s);
  }
  return groups.filter((g) => g.items.length);
}

function nextOpening() {
  const d = today();
  const now = nowMinutes();
  if (isOpenDay(d) && now < OPEN) return { label: "hoje", at: BUSINESS.openAt };
  for (let i = 1; i <= 7; i++) {
    d.setDate(d.getDate() + 1);
    if (isOpenDay(d)) return { label: i === 1 ? "amanhã" : weekdayNames[d.getDay()].replace("-feira", ""), at: BUSINESS.openAt };
  }
  return null;
}

/**
 * O que a Carolina está fazendo agora.
 * { state: "busy" | "break" | "free" | "closed", until?: "HH:MM", opens?: {label, at} }
 */
export function liveStatus() {
  const d = today();
  const now = nowMinutes();
  if (!isOpenDay(d) || now < OPEN || now >= CLOSE) return { state: "closed", opens: nextOpening() };

  const blocks = blocksFor(toISODate(d)).sort((a, b) => a.start - b.start);
  const cur = blocks.find((b) => now >= b.start && now < b.end);
  if (!cur) return { state: "free" };

  // junta blocos colados para dizer quando ela fica livre de verdade
  let end = cur.end;
  for (const b of blocks) if (b.start <= end && b.end > end) end = b.end;
  return { state: cur.kind === "break" ? "break" : "busy", until: toHHMM(Math.min(end, CLOSE)) };
}
