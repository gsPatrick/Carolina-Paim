import { forwardRef } from "react";
import Icon from "@/components/atoms/Icon/Icon";
import styles from "./IconButton.module.css";

/** Botão redondo só com ícone. `label` é obrigatório (lido pelo leitor de tela). */
const IconButton = forwardRef(function IconButton({ icon, label, showLabel = false, className, ...rest }, ref) {
  return (
    <button ref={ref} type="button" aria-label={showLabel ? undefined : label} className={[styles.btn, showLabel && styles.withLabel, className].filter(Boolean).join(" ")} {...rest}>
      <Icon name={icon} size={22} strokeWidth={2.2} />
      {showLabel ? <span>{label}</span> : null}
    </button>
  );
});

export default IconButton;
