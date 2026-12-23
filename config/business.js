/**
 * Dados do negócio. MOCK: troque pelos dados reais antes de publicar.
 * O número do WhatsApp vai no formato internacional, só dígitos (55 + DDD + número).
 */
export const BUSINESS = {
  name: "Carolina Paim",
  tagline: "Especialista em unhas impecáveis com foco em autoestima e elegância",
  whatsapp: "5500000000000", // TODO: número real da Carolina
  openDays: [0, 1, 2, 3, 4, 5, 6], // 0 = domingo … 6 = sábado (APRESENTAÇÃO: todos os dias)
  openAt: "09:00",
  closeAt: "19:00",
  slotStepMinutes: 30,
  bookingWindowDays: 60,
  /** APRESENTAÇÃO: agenda toda livre (sem ocupados, sem almoço). Volte para false para ver o mock com ocupados. */
  demoAllFree: true,

  /** Pix. MOCK: trocar pela chave real da Carolina. */
  pix: {
    key: "00000000000", // TODO: chave Pix real
    keyType: "CPF", // CPF · celular · e-mail · aleatória (só para mostrar na tela)
    receiver: "Carolina Paim", // nome que aparece no app do banco
    city: "Camacari", // cidade da conta, sem acento
  },

  /**
   * Quanto paga no Pix para reservar.
   * mode "total": o valor dos serviços · mode "sinal": uma parte (sinalPercent) e o resto no dia.
   */
  payment: { mode: "total", sinalPercent: 50 },
};
