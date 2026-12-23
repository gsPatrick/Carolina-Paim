import { REVIEWS } from "@/lib/mock/reviews";

/**
 * Trabalhos do Instagram da Carolina (@carolinapaimnails), baixados em 19/12/2026.
 * As fotos ficam em /public/resultados. `caption` é a legenda dela, resumida.
 * Ficaram de fora 4 reels que não são resultado (05 Natal, 14 São João, 16 studio, 23 manutenção).
 */
export const INSTAGRAM = {
  handle: "carolinapaimnails",
  url: "https://www.instagram.com/carolinapaimnails/",
  place: "Vila de Abrantes, BA",
  mode: "Studio e domiciliar",
};

const RAW = [
  { file: "01.jpg", id: "DhBrdnhT_LS", kind: "post", w: 1080, h: 1440 },
  { file: "02.jpg", id: "DhBRnJ8RcW9", kind: "post", w: 1080, h: 1080 },
  { file: "03.jpg", id: "DgIW2HKR3w6", kind: "post", w: 1092, h: 1440 },
  { file: "04.jpg", id: "DgDSC3tRavE", kind: "reel", w: 809, h: 1440, caption: "De unhas roídas a unhas renovadas! Um antes e depois que mostra como o cuidado e a dedicação fazem toda a diferença." },
  { file: "06.jpg", id: "De2XS1hRgDF", kind: "post", w: 1082, h: 1440 },
  { file: "07.jpg", id: "DepXvmTxPpC", kind: "post", w: 1092, h: 1440 },
  { file: "08.jpg", id: "Dc4Ry2KGaju", kind: "post", w: 1080, h: 1440 },
  { file: "09.jpg", id: "DckNmc0R4cX", kind: "post", w: 1080, h: 1440 },
  { file: "10.jpg", id: "DcZujriRlNW", kind: "post", w: 1084, h: 1440 },
  { file: "11.jpg", id: "Dbg00BTRFsT", kind: "reel", w: 813, h: 1440, caption: "Elegância e estilo em cada detalhe das unhas." },
  { file: "12.jpg", id: "DaV4kAvR0lW", kind: "post", w: 1080, h: 1440 },
  { file: "13.jpg", id: "DZk5n9iRZWl", kind: "post", w: 1079, h: 1440 },
  { file: "15.jpg", id: "DZTJUE_ka3F", kind: "post", w: 1080, h: 1440 },
  { file: "17.jpg", id: "DYH2IASxU21", kind: "reel", w: 810, h: 1440, caption: "Vermelho intenso, brilho impecável e aquela elegância que nunca sai de moda." },
  { file: "18.jpg", id: "DW9y1xaEfuS", kind: "reel", w: 810, h: 1440, caption: "Um acabamento cromado que transforma, valoriza e traz ainda mais personalidade para as unhas." },
  { file: "19.jpg", id: "DV6vaeHke8S", kind: "reel", w: 810, h: 1440, caption: "Alongamento no Molde F1 com esmaltação lisinha, impecável e com brilho espelhado." },
  { file: "20.jpg", id: "DVjiI7cEXGO", kind: "post", w: 1082, h: 1440 },
  { file: "21.jpg", id: "DUY_pl_jEDd", kind: "reel", w: 812, h: 1440, caption: "Acabamento impecável, curvatura no lugar e muita confiança no que faço." },
  { file: "22.jpg", id: "DUQoG5dDAOi", kind: "reel", w: 809, h: 1440, caption: "Poderosa, clássica e imbatível: uma das cores queridinhas aqui do studio." },
  { file: "24.jpg", id: "DT_TjsBEfpv", kind: "reel", w: 810, h: 1440, caption: "A naturalidade que você sempre quis, com a durabilidade que você precisa. Hiper-realismo nas mãos." },
];

export const RESULTS = RAW.map((r, i) => ({
  ...r,
  src: `/resultados/${r.file}`,
  link: `https://www.instagram.com/${r.kind === "reel" ? "reel" : "p"}/${r.id}/`,
  review: REVIEWS[i % REVIEWS.length],
}));

export const AVERAGE = (RESULTS.reduce((s, r) => s + r.review.stars, 0) / RESULTS.length).toFixed(1).replace(".", ",");
