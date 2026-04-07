// src/hooks/useScrollAnimation.js

import { useEffect, useRef } from 'react'

/**
 * Intersection Observer hook for scroll-triggered animations.
 * Adds 'is-visible' class to elements with [data-reveal] attribute.
 */
export function useScrollAnimation(options = {}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const { threshold = 0.12, rootMargin = '0px 0px -60px 0px' } = options

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    const container = containerRef.current || document
    const targets = container.querySelectorAll('[data-reveal]')
    targets.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return containerRef
}
