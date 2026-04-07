import { useState, useEffect } from 'react'
import styles from './CookieConsent.module.css'
export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [out, setOut] = useState(false)
  useEffect(() => {
    if (!localStorage.getItem('chaissu_cookies')) {
      const t = setTimeout(() => setVisible(true), 3500); return () => clearTimeout(t)
    }
  }, [])
  const accept = type => { localStorage.setItem('chaissu_cookies', type); setOut(true); setTimeout(() => setVisible(false), 400) }
  if (!visible) return null
  return (
    <div className={[styles.banner, out ? styles.exit : styles.enter].join(' ')} role="dialog" aria-live="polite">
      <div className={styles.inner}>
        <div className={styles.icon}>🍪</div>
        <div className={styles.text}>
          <p className={styles.title}>Utilizamos cookies</p>
          <p className={styles.desc}>Usamos cookies essenciais para o funcionamento do site. Aceite também cookies de analytics para nos ajudar a melhorar a experiência.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.btnDecline} onClick={() => accept('essential')}>Só essenciais</button>
          <button className={styles.btnAccept}  onClick={() => accept('all')}>Aceitar tudo</button>
        </div>
      </div>
    </div>
  )
}
