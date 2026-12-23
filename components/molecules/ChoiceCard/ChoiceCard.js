import Link from "next/link";
import Icon from "@/components/atoms/Icon/Icon";
import styles from "./ChoiceCard.module.css";

/**
 * Cartão grande de escolha. O cartão inteiro é o toque, então qualquer parte dele funciona.
 * Com `href` é link; com `onClick` é botão. `selected` mostra "Escolhido" (ao voltar para a tela).
 * `dense`: em telas baixas esconde o ícone do topo para o texto caber. `art` é a ilustração decorativa.
 */
export default function ChoiceCard({ href, onClick, selected = false, dense = false, tone = "dark", icon, title, text, action, art }) {
  const Tag = href ? Link : "button";
  const props = href ? { href } : { type: "button", onClick, "aria-pressed": selected };
  return (
    <Tag {...props} className={[styles.card, styles[tone], selected && styles.selected, dense && styles.dense].filter(Boolean).join(" ")}>
      <span className={styles.art} aria-hidden="true">
        {art}
      </span>
      <span className={styles.head}>
        <span className={styles.icon}>
          <Icon name={icon} size={28} strokeWidth={1.7} />
        </span>
        {selected ? (
          <span className={styles.chosen}>
            <Icon name="check" size={16} strokeWidth={2.6} /> Escolhido
          </span>
        ) : null}
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        <span className={styles.text}>{text}</span>
        <span className={styles.action}>
          {action}
          <span className={styles.go}>
            <Icon name="arrow" size={22} strokeWidth={2.2} />
          </span>
        </span>
      </span>
    </Tag>
  );
}
