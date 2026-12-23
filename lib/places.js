/** Onde pode ser o atendimento. Vai na mensagem do WhatsApp. */
export const PLACES = [
  {
    id: "studio",
    icon: "studio",
    title: "No studio",
    text: "No Abrantes Plaza, atrás do Shopping Busca Vida.",
    action: "Toque para escolher",
    label: "No studio (Abrantes Plaza, atrás do Shopping Busca Vida)",
  },
  {
    id: "domiciliar",
    icon: "home",
    title: "Em casa",
    text: "A Carolina vai até você. Atendimento domiciliar.",
    action: "Toque para escolher",
    label: "Domiciliar (na casa da cliente)",
  },
];

export const findPlace = (id) => PLACES.find((p) => p.id === id) || null;
