import { money } from "@/lib/format";

/** "R$ 140" ou "a partir de R$ 80" */
export function priceLabel(service) {
  return service.priceFrom ? `a partir de ${money(service.price)}` : money(service.price);
}

/** Soma dos serviços escolhidos. Se algum é "a partir de", o total também é. */
export function totalLabel(services) {
  const sum = services.reduce((t, s) => t + s.price, 0);
  return services.some((s) => s.priceFrom) ? `a partir de ${money(sum)}` : money(sum);
}

export function selectionSummary(services) {
  if (!services.length) return "";
  if (services.length === 1) return `${services[0].name} · ${priceLabel(services[0])}`;
  return `${services.length} serviços · ${totalLabel(services)}`;
}

/** Soma numérica dos serviços (para "a partir de", conta o valor mínimo). */
export function totalValue(services) {
  return services.reduce((t, s) => t + s.price, 0);
}
