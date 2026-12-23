import styles from "./Logo.module.css";

/** Logotipo escrito: "Carolina Paim" em letra cursiva. `as` escolhe a tag (h1 na tela inicial). */
export default function Logo({ as: Tag = "p", size = "lg", className }) {
  return (
    <Tag className={[styles.logo, styles[size], className].filter(Boolean).join(" ")}>
      Carolina <em>Paim</em>
    </Tag>
  );
}
