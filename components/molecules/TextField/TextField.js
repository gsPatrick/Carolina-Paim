import styles from "./TextField.module.css";

/**
 * Campo de texto grande, com rótulo sempre visível em cima (não some ao digitar).
 * `multiline` vira caixa de várias linhas. `error` aparece embaixo em vermelho.
 */
export default function TextField({ id, label, hint, error, optional, multiline, ...rest }) {
  const Tag = multiline ? "textarea" : "input";
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional ? <span className={styles.opt}>(se quiser)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      <Tag
        id={id}
        className={[styles.input, multiline && styles.multi, error && styles.bad].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        rows={multiline ? 3 : undefined}
        {...rest}
      />
      {error ? (
        <p id={`${id}-err`} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
