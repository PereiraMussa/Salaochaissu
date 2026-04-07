import styles from './Marquee.module.css'
const ITEMS = ['✦ Cortes Personalizados','◇ Coloração Premium','◉ Tratamentos Capilares','◈ Manicure & Pedicure','✦ Maquilhagem Artística','◇ Facial & Skincare','◉ Agendamento Online','◈ Equipa Especializada','✦ Produtos Premium','◇ Em Nacala desde 2019']
export default function Marquee() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.track}>
        {[...ITEMS,...ITEMS].map((item,i) => <span key={i} className={styles.item}>{item}</span>)}
      </div>
    </div>
  )
}
