// src/components/layout/Navbar.jsx

import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from '@/components/ui/Button'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Serviços',     href: '#servicos' },
  { label: 'Sobre nós',   href: '#sobre' },
  { label: 'Equipa',      href: '#equipa' },
  { label: 'Testemunhos', href: '#testemunhos' },
  { label: 'Contacto',    href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      const offset = 80
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={[styles.navbar, scrolled ? styles.scrolled : '', menuOpen ? styles.menuOpen : ''].join(' ')}>
        <div className={[styles.inner, 'container'].join(' ')}>
          {/* Logo */}
          <a href="#home" onClick={e => handleNavClick(e, '#home')} className={styles.logo}>
            <span className={styles.logoMark}>C</span>
            <span className={styles.logoText}>Chaissu<br /><em>Beauty</em></span>
          </a>

          {/* Desktop Nav */}
          <nav className={styles.nav} aria-label="Navegação principal">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={styles.navLink}
                onClick={e => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className={styles.cta}>
            <Button
              size="sm"
              onClick={e => handleNavClick(e, '#agendamento')}
            >
              Agendar
            </Button>
          </div>

          {/* Hamburger */}
          <button
            className={[styles.hamburger, menuOpen ? styles.active : ''].join(' ')}
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={[styles.mobileMenu, menuOpen ? styles.mobileOpen : ''].join(' ')} aria-hidden={!menuOpen}>
        <nav>
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={e => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#agendamento"
            className={styles.mobileCta}
            onClick={e => handleNavClick(e, '#agendamento')}
          >
            Agendar agora
          </a>
        </nav>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div className={styles.backdrop} onClick={() => setMenuOpen(false)} aria-hidden />
      )}
    </>
  )
}
