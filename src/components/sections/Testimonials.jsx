// src/components/sections/Testimonials.jsx

import { useState, useEffect, useCallback } from 'react'
import { testimonials } from '@/data/testimonials'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)
  const sectionRef = useScrollAnimation()

  const goTo = useCallback((index) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setActive(index)
      setAnimating(false)
    }, 300)
  }, [animating])

  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length)
  const next = () => goTo((active + 1) % testimonials.length)

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((active + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [active, goTo])

  const t = testimonials[active]

  return (
    <section id="testemunhos" className={['section', styles.section].join(' ')} ref={sectionRef}>
      <div className={styles.bg} aria-hidden="true" />

      <div className="container">
        {/* Header */}
        <div className={styles.header} data-reveal>
          <p className="text-label">O que dizem de nós</p>
          <h2 className="text-headline">
            Clientes que <em>nos inspiram</em>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className={styles.carousel}>
          {/* Main Quote */}
          <div className={[styles.quote, animating ? styles.animOut : styles.animIn].join(' ')}>
            <div className={styles.quoteIcon} aria-hidden="true">"</div>
            <blockquote className={styles.text}>{t.text}</blockquote>
            <div className={styles.author}>
              <div className={styles.avatar}>{t.avatar}</div>
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
              <div className={styles.stars}>
                {'★'.repeat(t.rating)}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <button className={styles.arrow} onClick={prev} aria-label="Anterior">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>

            {/* Dots */}
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={[styles.dot, i === active ? styles.dotActive : ''].join(' ')}
                  onClick={() => goTo(i)}
                  aria-label={`Ir para testemunho ${i + 1}`}
                />
              ))}
            </div>

            <button className={styles.arrow} onClick={next} aria-label="Próximo">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </div>

        {/* Side testimonials (decorative) */}
        <div className={styles.sideGrid} aria-hidden="true">
          {testimonials.filter((_, i) => i !== active).slice(0, 3).map((t, i) => (
            <div key={t.id} className={styles.sideCard} style={{ '--delay': `${i * 0.1}s` }}>
              <div className={styles.sideAvatar}>{t.avatar}</div>
              <p>"{t.text.substring(0, 60)}..."</p>
              <strong>{t.name}</strong>
            </div>
          ))}
        </div>

        {/* Overall Rating */}
        <div className={styles.ratingBanner} data-reveal>
          <div className={styles.ratingItem}>
            <span className={styles.ratingStars}>★★★★★</span>
            <strong>5.0</strong>
            <span>Google Reviews</span>
          </div>
          <div className={styles.ratingDivider} />
          <div className={styles.ratingItem}>
            <span className={styles.ratingStars}>★★★★★</span>
            <strong>4.9</strong>
            <span>Facebook</span>
          </div>
          <div className={styles.ratingDivider} />
          <div className={styles.ratingItem}>
            <strong>2.000+</strong>
            <span>Clientes satisfeitas</span>
          </div>
        </div>
      </div>
    </section>
  )
}
