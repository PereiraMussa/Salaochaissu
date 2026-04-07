import { useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import styles from './FAQ.module.css'

const FAQS = [
  { q:'Como posso fazer um agendamento?', a:'Agende pelo site na secção "Agendar", via WhatsApp pelo +258 84 000 0000, ou ligando directamente. Respondemos em menos de 2 horas.' },
  { q:'Posso cancelar ou remarcar a minha visita?', a:'Sim. Pedimos que nos avise com pelo menos 24 horas de antecedência. Fale connosco por WhatsApp ou telefone.' },
  { q:'Que produtos usam nos serviços?', a:'Trabalhamos com marcas premium — L\'Oréal Professionnel, Wella Professionals e OPI, selecionados com foco em qualidade e resultados.' },
  { q:'Quanto tempo demora cada serviço?', a:'Cortes simples levam 45–60 min, colorações 90–180 min. No agendamento encontra a duração estimada de cada serviço.' },
  { q:'Aceitam clientes sem marcação?', a:'Aceitamos walk-ins sujeito à disponibilidade, mas recomendamos marcar com antecedência para garantir o horário desejado.' },
  { q:'Quais são as formas de pagamento aceites?', a:'Aceitamos dinheiro, M-Pesa e e-Mola. Para serviços acima de 3.000 MT pode parcelar em 2x via M-Pesa.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const sectionRef = useScrollAnimation()
  return (
    <section id="faq" className={['section', styles.faq].join(' ')} ref={sectionRef}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left} data-reveal="left">
            <p className="text-label">Perguntas frequentes</p>
            <h2 className="text-headline">Tem<br /><em>dúvidas?</em></h2>
            <p className={styles.sub}>Reunimos as perguntas mais comuns. Se não encontrar o que procura, fale connosco.</p>
            <a href="#contacto" className={styles.contactLink} onClick={e => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior:'smooth' }) }}>
              <span>Enviar uma pergunta</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
          <div className={styles.accordion} data-reveal="right">
            {FAQS.map((faq, i) => (
              <div key={i} className={[styles.item, open===i ? styles.itemOpen : ''].join(' ')}>
                <button className={styles.question} onClick={() => setOpen(open===i ? null : i)} aria-expanded={open===i}>
                  <span>{faq.q}</span>
                  <div className={[styles.icon, open===i ? styles.iconOpen : ''].join(' ')}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                </button>
                <div className={styles.answer} style={{ maxHeight: open===i ? '300px' : '0' }}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
