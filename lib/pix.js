import { BUSINESS } from "@/config/business";

/**
 * Gera o código "Pix copia e cola" (BR Code / EMV, padrão do Banco Central).
 * A cliente cola no app do banco e o valor já vem preenchido.
 */

const field = (id, value) => `${id}${String(value.length).padStart(2, "0")}${value}`;

const clean = (text, max) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 ]/g, "")
    .toUpperCase()
    .slice(0, max);

function crc16(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
    crc &= 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function pixCode({ amount, txid }) {
  const { key, receiver, city } = BUSINESS.pix;
  const payload =
    field("00", "01") +
    field("26", field("00", "br.gov.bcb.pix") + field("01", key)) +
    field("52", "0000") +
    field("53", "986") +
    field("54", amount.toFixed(2)) +
    field("58", "BR") +
    field("59", clean(receiver, 25)) +
    field("60", clean(city, 15)) +
    field("62", field("05", clean(txid, 25).replace(/ /g, "") || "***")) +
    "6304";
  return payload + crc16(payload);
}

/** Valor a pagar agora, conforme a regra em config/business.js */
export function amountToPay(total) {
  const { mode, sinalPercent } = BUSINESS.payment;
  return mode === "sinal" ? Math.round(total * sinalPercent) / 100 : total;
}

/** Código curto do agendamento, ex.: CP7K2Q9 */
export function newBookingRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "CP";
  for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
