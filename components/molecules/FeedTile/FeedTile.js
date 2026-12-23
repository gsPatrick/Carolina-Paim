import Image from "next/image";
import Icon from "@/components/atoms/Icon/Icon";
import styles from "./FeedTile.module.css";

/** Um quadradinho do feed. Tocar abre a foto com a avaliação. */
export default function FeedTile({ item, index, onOpen }) {
  return (
    <button
      type="button"
      className={styles.tile}
      onClick={() => onOpen(index)}
      aria-label={`Abrir trabalho ${index + 1}, avaliação de ${item.review.name}`}
    >
      <Image
        src={item.src}
        alt=""
        fill
        sizes="(max-width: 935px) 33vw, 310px"
        className={styles.img}
        priority={index < 6}
      />
      {item.kind === "reel" ? (
        <span className={styles.badge} aria-hidden="true">
          <Icon name="play" size={18} strokeWidth={0} />
        </span>
      ) : null}
    </button>
  );
}
