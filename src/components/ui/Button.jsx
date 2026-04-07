// src/components/ui/Button.jsx
import styles from './Button.module.css'

/**
 * @param {object} props
 * @param {'primary'|'secondary'|'ghost'|'outline'} props.variant
 * @param {'sm'|'md'|'lg'} props.size
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as: Tag = 'button',
  className = '',
  loading = false,
  ...props
}) {
  return (
    <Tag
      className={[styles.btn, styles[variant], styles[size], loading ? styles.loading : '', className].join(' ')}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <span className={styles.spinner} aria-hidden="true" />
      ) : null}
      <span className={loading ? styles.btnText : ''}>{children}</span>
    </Tag>
  )
}
