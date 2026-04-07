import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import Button from '@/components/ui/Button'
import styles from './CtaBanner.module.css'
export default function CtaBanner() {
  const sectionRef = useScrollAnimation()
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior:'smooth' })
  return (
    <section className={styles.banner} ref={sectionRef}>
      <div className={styles.blobLeft} aria-hidden="true" />
      <div className={styles.blobRight} aria-hidden="true" />
      <div className={['container', styles.inner].join(' ')}>
        <div className={styles.content} data-reveal>
          <p className="text-label" style={{color:'var(--clr-lilac-muted)'}}>✦ Oferta especial · Novos clientes</p>
          <h2 className={styles.title}>Primeira visita com<br /><em>20% de desconto</em></h2>
          <p className={styles.sub}>Marque agora e experiencie o Chaissu Beauty com um desconto especial. Válido para qualquer serviço.</p>
          <div className={styles.actions}>
            <Button size="lg" variant="outline" style={{borderColor:'rgba(255,255,255,.4)',color:'white'}} onClick={() => scrollTo('#agendamento')}>Agendar com desconto</Button>
            <button className={styles.ghostLink} onClick={() => scrollTo('#servicos')}>Ver todos os serviços →</button>
          </div>
        </div>
        <div className={styles.card} data-reveal="right" aria-hidden="true">
          <div className={styles.cardDiscount}>
            <span className={styles.discountNum}>20</span>
            <span className={styles.discountPct}>%</span>
            <span className={styles.discountOff}>OFF</span>
          </div>
          <p className={styles.cardNote}>na 1ª visita</p>
          <div className={styles.cardDivider} />
          <p className={styles.cardValidity}>Use o código: <strong>NOVO20</strong></p>
        </div>
      </div>
    </section>
  )
}
