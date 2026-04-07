import styles from './NotFound.module.css'
export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />
      <div className={styles.inner}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Página não encontrada</h1>
        <p className={styles.sub}>A página que procura não existe ou foi movida.<br />Mas a sua beleza merece atenção — venha connosco.</p>
        <a href="/" className={styles.btn}>Voltar ao início</a>
        <a href="/#agendamento" className={styles.link}>Ou agendar directamente →</a>
      </div>
    </div>
  )
}
