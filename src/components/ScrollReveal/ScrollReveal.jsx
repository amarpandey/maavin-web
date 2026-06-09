import { useEffect, useRef } from 'react'

export default function ScrollReveal({ children, className = '', direction = 'up', delay = 0, threshold = 0.15 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const directionClass = {
      up: 'reveal',
      left: 'reveal-left',
      right: 'reveal-right',
      scale: 'reveal-scale',
    }[direction] || 'reveal'

    el.classList.add(directionClass)
    if (delay) el.style.transitionDelay = `${delay}ms`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [direction, delay, threshold])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
