import Link from "next/link";
import Icon from "@/components/atoms/Icon/Icon";
import styles from "./Button.module.css";

/**
 * Botão de ação. `variant`: primary (café) · gold (WhatsApp/confirmar) · ghost.
 * Com `href` vira link. Sempre 56px de altura no mínimo.
 */
export default function Button({ variant = "primary", icon, iconRight, href, block = true, className, children, ...rest }) {
  const cls = [styles.btn, styles[variant], block && styles.block, className].filter(Boolean).join(" ");
  const inner = (
    <>
      {icon ? <Icon name={icon} size={22} /> : null}
      <span>{children}</span>
      {iconRight ? <Icon name={iconRight} size={20} strokeWidth={2.2} /> : null}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  );
}
