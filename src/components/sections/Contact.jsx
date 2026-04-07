// src/components/sections/Contact.jsx

import { useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import Button from '@/components/ui/Button'
import styles from './Contact.module.css'

const CONTACT_INFO = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Endereço',
    value: 'Av. Eduardo Mondlane, 1234\nMaputo, Moçambique',
    link: 'https://maps.google.com',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.75h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.4a16 16 0 0 0 6 6l.91-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.5 18v3" />
      </svg>
    ),
    label: 'Telefone',
    value: '+258 84 000 0000',
    link: 'tel:+258840000000',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'hello@chaissubeauty.co.mz',
    link: 'mailto:hello@chaissubeauty.co.mz',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Horário',
    value: 'Seg–Sex: 08:00–18:00\nSáb: 08:00–16:00',
  },
]

export default function Contact() {
  const sectionRef = useScrollAnimation()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.message) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <section id="contacto" className={['section', styles.contact].join(' ')} ref={sectionRef}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left — Info */}
          <div className={styles.infoSide} data-reveal="left">
            <p className="text-label">Fale connosco</p>
            <h2 className="text-headline">
              Estamos aqui<br />para <em>si</em>
            </h2>
            <p className={styles.sub}>
              Tem alguma dúvida, quer saber mais sobre os nossos serviços ou prefere marcar por mensagem? Entre em contacto, respondemos com prazer.
            </p>

            <div className={styles.infoList}>
              {CONTACT_INFO.map((item, i) => (
                <div key={i} className={styles.infoItem}>
                  <div className={styles.infoIcon}>{item.icon}</div>
                  <div>
                    <span className={styles.infoLabel}>{item.label}</span>
                    {item.link ? (
                      <a href={item.link} className={styles.infoValue} target={item.link.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                        {item.value.split('\n').map((line, j) => (
                          <span key={j} style={{ display: 'block' }}>{line}</span>
                        ))}
                      </a>
                    ) : (
                      <p className={styles.infoValue}>
                        {item.value.split('\n').map((line, j) => (
                          <span key={j} style={{ display: 'block' }}>{line}</span>
                        ))}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className={styles.social}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
                @chaissubeauty
              </a>
              <a href="https://wa.me/258840000000" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div className={styles.formSide} data-reveal="right">
            {sent ? (
              <div className={styles.formSuccess}>
                <span className={styles.successIcon}>✦</span>
                <h3>Mensagem enviada!</h3>
                <p>Obrigada pelo contacto. Responderemos em breve.</p>
                <button className={styles.resetBtn} onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}>
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <h3 className={styles.formTitle}>Envie uma mensagem</h3>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name">Nome *</label>
                    <input id="contact-name" name="name" type="text" placeholder="O seu nome" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="contact-email">Email</label>
                    <input id="contact-email" name="email" type="email" placeholder="seu@email.com" value={form.email} onChange={handleChange} />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message">Mensagem *</label>
                  <textarea id="contact-message" name="message" rows="5" placeholder="Como podemos ajudar?" value={form.message} onChange={handleChange} required />
                </div>

                <Button type="submit" size="lg" loading={loading} style={{ width: '100%' }}>
                  Enviar mensagem
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
