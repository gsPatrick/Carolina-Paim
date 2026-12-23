import styles from "./page.module.css";

export const metadata = { title: "Preview · celular e tablet" };

const DEVICES = [
  { name: "Celular pequeno · 360×640", w: 360, h: 640 },
  { name: "iPhone · 390", w: 390, h: 844 },
  { name: "Tablet em pé · 820", w: 820, h: 1180, scale: 0.6 },
  { name: "Computador · 1280", w: 1280, h: 800, scale: 0.6 },
];

/** Só para desenvolvimento: mostra o app em tamanhos de celular e tablet lado a lado. ?src=/agendar abre outra tela. */
export default function Preview({ searchParams }) {
  const src = typeof searchParams?.src === "string" && searchParams.src.startsWith("/") ? searchParams.src : "/";
  return (
    <main className={styles.page}>
      {DEVICES.map((d) => (
        <figure key={d.name} className={styles.fig} style={{ width: d.w * (d.scale || 1) + 24 }}>
          <div className={styles.frame} style={{ height: d.h * (d.scale || 1) + 24 }}>
            <iframe
              src={src}
              title={d.name}
              width={d.w}
              height={d.h}
              style={{ transform: `scale(${d.scale || 1})` }}
            />
          </div>
          <figcaption>{d.name}</figcaption>
        </figure>
      ))}
    </main>
  );
}
