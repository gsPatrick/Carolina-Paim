/**
 * Serviços e valores da Carolina (passados por ela em 19/12/2026).
 * - `price` em reais; `priceFrom: true` mostra "a partir de".
 * - `minutes`: duração ainda NÃO informada. Usada só pela agenda (mock) até a
 *   Carolina passar os tempos reais. Não aparece na tela.
 * - `note`: descrição curta escrita por nós — revisar com a Carolina.
 * - `icon` é a chave de components/atoms/Icon.
 */
export const CATEGORIES = [
  {
    id: "unhas",
    title: "Unhas",
    icon: "hand",
    services: [
      { id: "unha-gel", name: "Unha em gel", note: "Alongamento das unhas em gel", price: 100, icon: "drop", minutes: 120 },
      { id: "fibra", name: "Fibra", note: "Alongamento em fibra de vidro", price: 140, icon: "fiber", minutes: 150 },
      { id: "banho-gel", name: "Banho em gel", note: "Camada de gel sobre a unha natural", price: 90, icon: "shield", minutes: 90 },
      { id: "esmaltacao-gel", name: "Esmaltação em gel", note: "Esmalte em gel, mais brilho e duração", price: 60, icon: "sparkle", minutes: 60 },
    ],
  },
  {
    id: "podologia",
    title: "Pés e podologia",
    icon: "foot",
    services: [
      {
        id: "podoprofilaxia",
        name: "Podoprofilaxia",
        note: "Limpeza completa dos pés. Valor final na avaliação",
        price: 80,
        priceFrom: true,
        icon: "foot",
        minutes: 60,
      },
      { id: "fissura-plantar", name: "Fissura plantar", note: "Tratamento das rachaduras na sola dos pés", price: 50, icon: "shield", minutes: 45 },
      { id: "plastica-spa-pes", name: "Plástica + spa dos pés", note: "Plástica dos pés com spa para relaxar", price: 100, icon: "sparkle", minutes: 90 },
    ],
  },
];

export const ALL_SERVICES = CATEGORIES.flatMap((c) => c.services);

export function findService(id) {
  return ALL_SERVICES.find((s) => s.id === id) || null;
}

/** Serviços escolhidos, na ordem da lista (não na ordem dos toques). */
export function pickServices(ids) {
  return ALL_SERVICES.filter((s) => ids.includes(s.id));
}

/** Tempo total somado — usado pela agenda para achar horários onde tudo cabe. */
export function totalMinutes(services) {
  return services.reduce((t, s) => t + s.minutes, 0);
}
