import { useState, useRef, useCallback } from 'react'
import { galleryItems, galleryCategories } from '@/data/gallery'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import styles from './Gallery.module.css'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const sectionRef = useScrollAnimation()
  const filtered = activeCategory === 'Todos' ? galleryItems : galleryItems.filter(g => g.category === activeCategory)

  return (
    <section id="galeria" className={['section', styles.gallery].join(' ')} ref={sectionRef}>
      <div className="container">
        <div className={styles.header} data-reveal>
          <p className="text-label">Resultados reais</p>
          <h2 className="text-headline">Antes & <em>Depois</em></h2>
          <p className={styles.sub}>Passe o cursor sobre cada card para revelar a transformação.</p>
        </div>
        <div className={styles.filters} data-reveal>
          {galleryCategories.map(cat => (
            <button key={cat} className={[styles.filterBtn, activeCategory===cat ? styles.active : ''].join(' ')} onClick={() => setActiveCategory(cat)}>{cat}</button>
          ))}
        </div>
        <div className={styles.grid}>
          {filtered.map((item, i) => <GalleryCard key={item.id} item={item} index={i} />)}
        </div>
        <div className={styles.cta} data-reveal>
          <p>Quer ser a próxima transformação?</p>
          <a href="#agendamento" onClick={e => { e.preventDefault(); document.querySelector('#agendamento')?.scrollIntoView({ behavior:'smooth' }) }}>Agendar agora →</a>
        </div>
      </div>
    </section>
  )
}

function GalleryCard({ item, index }) {
  const [revealed, setRevealed] = useState(false)
  const [mouseX, setMouseX] = useState(50)
  const cardRef = useRef(null)
  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMouseX(Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100)))
  }, [])
  const handleTouchMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMouseX(Math.min(95, Math.max(5, ((e.touches[0].clientX - rect.left) / rect.width) * 100)))
  }, [])
  return (
    <article className={[styles.card, revealed ? styles.active : ''].join(' ')} data-reveal style={{ '--i': index }}
      ref={cardRef} onMouseEnter={() => setRevealed(true)} onMouseLeave={() => { setRevealed(false); setMouseX(50) }}
      onMouseMove={handleMouseMove} onTouchStart={() => setRevealed(true)} onTouchMove={handleTouchMove} onTouchEnd={() => { setRevealed(false); setMouseX(50) }}>
      <div className={styles.before} style={{ background: item.before.gradient }} aria-hidden="true">
        <span className={styles.layerLabel}>{item.before.label}</span>
      </div>
      <div className={styles.after} style={{ background: item.after.gradient, clipPath: `inset(0 ${100-mouseX}% 0 0)` }} aria-hidden="true">
        <span className={styles.layerLabel}>{item.after.label}</span>
      </div>
      {revealed && (
        <div className={styles.divider} style={{ left: `${mouseX}%` }}>
          <div className={styles.dividerHandle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
        </div>
      )}
      <div className={styles.info}>
        <span className={styles.infoCategory}>{item.category}</span>
        <h3 className={styles.infoTitle}>{item.title}</h3>
        <p className={styles.infoDesc}>{item.description}</p>
      </div>
      {!revealed && <div className={styles.hint} aria-hidden="true"><span>✦ Passe o cursor</span></div>}
    </article>
  )
}
