// src/components/sections/Hero.jsx

import { useEffect, useRef } from 'react'
import Button from '@/components/ui/Button'
import styles from './Hero.module.css'

const STATS = [
  { value: '5+', label: 'Anos de experiência' },
  { value: '2K+', label: 'Clientes satisfeitas' },
  { value: '98%', label: 'Satisfação' },
]

export default function Hero() {
  const heroRef = useRef(null)

  // Parallax on scroll
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const handleScroll = () => {
      const scrollY = window.scrollY
      const blob1 = hero.querySelector('[data-blob="1"]')
      const blob2 = hero.querySelector('[data-blob="2"]')
      if (blob1) blob1.style.transform = `translateY(${scrollY * 0.15}px)`
      if (blob2) blob2.style.transform = `translateY(${scrollY * 0.08}px)`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToBooking = () => {
    const el = document.querySelector('#agendamento')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className={styles.hero} ref={heroRef}>
      {/* Background blobs */}
      <div className={styles.blobs} aria-hidden="true">
        <div className={styles.blob1} data-blob="1" />
        <div className={styles.blob2} data-blob="2" />
        <div className={styles.blob3} />
      </div>

      {/* Decorative grid lines */}
      <div className={styles.grid} aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={styles.gridLine} />
        ))}
      </div>

      <div className={['container', styles.inner].join(' ')}>
        {/* Left — Text */}
        <div className={styles.content}>
          <p className={`text-label ${styles.label}`}>
            <span className={styles.dot} />
            Salão Premium · Maputo
          </p>

          <h1 className={styles.heading}>
            <span className={styles.headingLine1}>A sua</span>
            <span className={styles.headingLine2}>beleza,</span>
            <span className={styles.headingLine3}>
              redefinida<span className={styles.dot2}>.</span>
            </span>
          </h1>

          <p className={styles.sub}>
            No Chaissu Beauty, cada visita é uma experiência pensada ao detalhe —
            do primeiro olhar ao resultado final.
          </p>

          <div className={styles.actions}>
            <Button size="lg" onClick={scrollToBooking}>
              Agendar agora
            </Button>
            <a href="#servicos" className={styles.linkBtn} onClick={e => {
              e.preventDefault()
              const el = document.querySelector('#servicos')
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
            }}>
              Ver serviços
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            {STATS.map((s, i) => (
              <div key={i} className={styles.statItem}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Visual */}
        <div className={styles.visual}>
          {/* Main card */}
          <div className={styles.card}>
            <div className={styles.cardInner}>
              <div className={styles.cardGradient} />
              <div className={styles.cardContent}>
                <span className={styles.cardBadge}>✦ Premium</span>
                <p className={styles.cardQuote}>
                  "Onde a sua beleza encontra arte."
                </p>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className={[styles.floatBadge, styles.floatBadge1].join(' ')}>
            <span>✦</span> Cortes & Coloração
          </div>
          <div className={[styles.floatBadge, styles.floatBadge2].join(' ')}>
            <span>✦</span> Tratamentos Premium
          </div>

          {/* Scroll indicator */}
          <div className={styles.scrollHint} aria-hidden="true">
            <div className={styles.scrollLine} />
            <span>scroll</span>
          </div>
        </div>
      </div>
    </section>
  )
}
