import { useState, useEffect } from 'react'
import styles from './Loader.module.css'
export default function Loader({ onDone }) {
  const [phase, setPhase] = useState('in')
  useEffect(() => {
    const hold = setTimeout(() => setPhase('out'), 1600)
    const done = setTimeout(() => onDone?.(), 2200)
    return () => { clearTimeout(hold); clearTimeout(done) }
  }, [onDone])
  return (
    <div className={[styles.loader, phase==='out' ? styles.exit : ''].join(' ')} aria-hidden="true">
      <div className={styles.inner}>
        <div className={[styles.mark, phase!=='in' ? styles.markVisible : ''].join(' ')}><span>C</span></div>
        <div className={styles.brand}><span className={styles.brandMain}>Chaissu</span><span className={styles.brandSub}>Beauty</span></div>
        <div className={styles.progress}><div className={styles.progressBar} /></div>
      </div>
      <div className={[styles.corner, styles.cornerTL].join(' ')} />
      <div className={[styles.corner, styles.cornerBR].join(' ')} />
    </div>
  )
}
