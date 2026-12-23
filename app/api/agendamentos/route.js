import { promises as fs } from "fs";
import path from "path";

/**
 * MOCK do servidor de agendamentos (enquanto a API em ap/ não existe).
 * Guarda os agendamentos num arquivo .data/agendamentos.json, ligados ao WhatsApp da cliente,
 * para ela recuperar se limpar o navegador ou trocar de celular.
 *   POST /api/agendamentos           → salva (status "aguardando_confirmacao")
 *   GET  /api/agendamentos?telefone= → agendamentos daquele WhatsApp
 *   GET  /api/agendamentos?refs=A,B  → status atual desses códigos
 * ATENÇÃO (sistema real): buscar só pelo telefone deixa qualquer um ver os horários de
 * outra pessoa. Na API real, confirmar com um código enviado pelo WhatsApp antes de mostrar.
 */
export const dynamic = "force-dynamic";

// Na Vercel só a pasta /tmp aceita gravação, e ela é apagada de tempos em tempos:
// serve para demonstrar, não para guardar de verdade.
const FILE = process.env.VERCEL
  ? path.join("/tmp", "agendamentos.json")
  : path.join(process.cwd(), ".data", "agendamentos.json");
const digits = (v) => String(v ?? "").replace(/\D/g, "");

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}
async function writeAll(list) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
}

/** O que volta para o celular da cliente: sem endereço nem recado. */
const publicView = (b) => ({
  ref: b.ref,
  place: b.place,
  ids: b.ids,
  date: b.date,
  time: b.time,
  name: b.name,
  phone: b.phone,
  amount: b.amount,
  status: b.status,
  createdAt: b.createdAt,
});

export async function POST(req) {
  let b;
  try {
    b = await req.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  const phone = digits(b.phone);
  if (!/^CP[A-Z0-9]{5}$/.test(String(b.ref)) || phone.length < 10 || !Array.isArray(b.ids) || !b.date || !b.time) {
    return Response.json({ error: "Dados incompletos" }, { status: 400 });
  }
  const record = {
    ref: b.ref,
    place: String(b.place ?? ""),
    ids: b.ids.map(String).slice(0, 20),
    date: String(b.date).slice(0, 10),
    time: String(b.time).slice(0, 5),
    name: String(b.name ?? "").slice(0, 80),
    phone,
    address: String(b.address ?? "").slice(0, 200),
    reference: String(b.reference ?? "").slice(0, 200),
    note: String(b.note ?? "").slice(0, 500),
    amount: Number(b.amount) || 0,
    receipt: b.receipt ? { name: String(b.receipt.name).slice(0, 120), type: String(b.receipt.type).slice(0, 60), size: Number(b.receipt.size) || 0 } : null,
    status: "aguardando_confirmacao",
    createdAt: new Date().toISOString(),
  };
  const all = (await readAll()).filter((x) => x.ref !== record.ref);
  await writeAll([record, ...all]);
  return Response.json(publicView(record), { status: 201 });
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const all = await readAll();
  const tel = digits(searchParams.get("telefone"));
  if (tel) {
    if (tel.length < 10) return Response.json({ error: "Telefone incompleto" }, { status: 400 });
    return Response.json(all.filter((b) => b.phone === tel).map(publicView));
  }
  const refs = String(searchParams.get("refs") ?? "").split(",").filter(Boolean).slice(0, 30);
  if (refs.length) return Response.json(all.filter((b) => refs.includes(b.ref)).map(publicView));
  return Response.json({ error: "Informe telefone ou refs" }, { status: 400 });
}
