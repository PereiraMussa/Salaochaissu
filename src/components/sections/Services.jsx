// src/components/sections/Services.jsx

import { useState } from 'react'
import { services, categories } from '@/data/services'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import styles from './Services.module.css'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const sectionRef = useScrollAnimation()

  const filtered = activeCategory === 'Todos'
    ? services
    : services.filter(s => s.category === activeCategory)

  const scrollToBooking = () => {
    const el = document.querySelector('#agendamento')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }

  return (
    <section id="servicos" className={['section', styles.services].join(' ')} ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className={styles.header} data-reveal>
          <p className="text-label">O que oferecemos</p>
          <h2 className="text-headline">
            Serviços que <em>transformam</em>
          </h2>
          <p className={styles.headerSub}>
            Cada serviço é uma experiência completa — pensada para realçar o melhor de si.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={styles.filters} data-reveal>
          {['Todos', ...categories].map(cat => (
            <button
              key={cat}
              className={[styles.filterBtn, activeCategory === cat ? styles.active : ''].join(' ')}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {filtered.map((service, i) => (
            <article key={service.id} className={styles.card} data-reveal style={{ '--delay': `${i * 0.07}s` }}>
              <div className={styles.cardTop}>
                <span className={styles.icon} aria-hidden="true">{service.icon}</span>
                <span className={styles.category}>{service.category}</span>
              </div>
              <h3 className={styles.name}>{service.name}</h3>
              <p className={styles.description}>{service.description}</p>
              <div className={styles.cardFooter}>
                <div className={styles.meta}>
                  <span className={styles.duration}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                    {service.duration}
                  </span>
                  <span className={styles.price}>{service.price}</span>
                </div>
                <button className={styles.bookBtn} onClick={scrollToBooking} aria-label={`Agendar ${service.name}`}>
                  Agendar
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
              {/* Hover accent line */}
              <div className={styles.accentLine} aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.cta} data-reveal>
          <p>Tem dúvidas sobre o serviço certo para si?</p>
          <a href="#contacto" onClick={e => {
            e.preventDefault()
            document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
          }}>Fale connosco →</a>
        </div>
      </div>
    </section>
  )
}
