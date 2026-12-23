import Logo from "@/components/atoms/Logo/Logo";
import ChoiceCard from "@/components/molecules/ChoiceCard/ChoiceCard";
import MyBookingsLink from "@/components/molecules/MyBookingsLink/MyBookingsLink";
import BookedModal from "@/components/organisms/BookedModal/BookedModal";
import styles from "./HomeChoice.module.css";

/* Anéis dourados do símbolo da marca, grandes e cortados no canto. */
const Rings = () => (
  <svg className={styles.rings} viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="96" />
    <ellipse cx="100" cy="100" rx="40" ry="64" />
    <ellipse className={styles.fill} cx="100" cy="106" rx="20" ry="33" />
  </svg>
);

/* Mini feed: unhas amendoadas em tons de esmalte, como fotos de uma galeria. */
const POLISH = ["#2b1b14", "#b8893e", "#c9a6a0", "#e9d6c0", "#7a4a35", "#f6efe6"];
const Feed = () => (
  <span className={styles.feed}>
    {POLISH.map((c, i) => (
      <span key={i} className={styles.tile}>
        <svg viewBox="0 0 40 56">
          <ellipse cx="20" cy="30" rx="12" ry="19" fill={c} />
          <ellipse cx="16" cy="24" rx="2.6" ry="6" fill="#fff" opacity="0.35" />
        </svg>
      </span>
    ))}
  </span>
);

export default function HomeChoice() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Logo as="h1" size="lg" />
        <p className={styles.tagline}>Unhas impecáveis, com foco em autoestima e elegância</p>
      </header>

      <main className={styles.choices}>
        <ChoiceCard
          href="/agendar"
          tone="dark"
          icon="calendar"
          title="Fazer agendamento"
          text="Escolha o serviço, o dia e o horário. Depois é só confirmar no WhatsApp."
          action="Toque para agendar"
          art={<Rings />}
        />
        <ChoiceCard
          href="/resultados"
          tone="light"
          icon="gallery"
          title="Ver resultados"
          text="Veja fotos das unhas que a Carolina já fez e o que as clientes acharam."
          action="Toque para ver"
          art={<Feed />}
        />
      </main>

      {/* só aparece para quem já agendou neste aparelho */}
      <MyBookingsLink />
      <BookedModal />
    </div>
  );
}
