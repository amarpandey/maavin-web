import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SmartChallanMockup from '../MockupScreen/SmartChallanMockup'
import './Hero.css'

const WORDS = ['Tracking', 'Monitoring', 'Securing', 'Managing']

export default function Hero() {
  const canvasRef = useRef(null)
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  // Typewriter effect
  useEffect(() => {
    const word = WORDS[wordIndex]
    let i = typing ? 0 : word.length
    const interval = setInterval(() => {
      if (typing) {
        setDisplayed(word.slice(0, i + 1))
        i++
        if (i >= word.length) {
          clearInterval(interval)
          setTimeout(() => setTyping(false), 1800)
        }
      } else {
        setDisplayed(word.slice(0, i - 1))
        i--
        if (i <= 0) {
          clearInterval(interval)
          setWordIndex(prev => (prev + 1) % WORDS.length)
          setTyping(true)
        }
      }
    }, typing ? 80 : 50)
    return () => clearInterval(interval)
  }, [wordIndex, typing])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = canvas.height + 20
        this.size = Math.random() * 2 + 0.5
        this.speedY = Math.random() * 1.5 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.5
        this.opacity = 0
        this.maxOpacity = Math.random() * 0.6 + 0.2
        this.life = 0
        this.maxLife = Math.random() * 300 + 200
      }
      update() {
        this.x += this.speedX
        this.y -= this.speedY
        this.life++
        const p = this.life / this.maxLife
        this.opacity = p < 0.1 ? p * 10 * this.maxOpacity : p > 0.8 ? (1 - p) * 5 * this.maxOpacity : this.maxOpacity
        if (this.life >= this.maxLife) this.reset()
      }
      draw() {
        const color = getComputedStyle(document.documentElement).getPropertyValue('--particle-color').trim() || 'rgba(124,58,237,0.6)'
        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 80; i++) {
      const p = new Particle()
      p.life = Math.random() * p.maxLife
      p.y = Math.random() * canvas.height
      particles.push(p)
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-grid-overlay" />

      <div className="container hero-content">
        {/* Left: Text */}
        <motion.div
          className="hero-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <span className="section-label">🚗 Transport & Automobile Technology</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            <span className="hero-word">{displayed}</span>
            <span className="cursor" />
            <br />
            <span>India&apos;s Vehicles,</span>
            <br />
            <span className="gradient-text">Smarter Every Mile</span>
          </motion.h1>

          <motion.p className="hero-desc" variants={itemVariants}>
            MAAVIN delivers intelligent software and hardware for India's transport ecosystem —
            GPS fleet tracking, fuel monitoring, vehicle document compliance, and challan
            settlement, all in one connected platform.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <Link to="/contact" className="btn-primary">
              Request a Demo
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/smartchallan" className="btn-secondary">
              Explore Products
            </Link>
          </motion.div>

          <motion.div className="hero-stats" variants={itemVariants}>
            {[
              { value: '21,000+', label: 'Vehicles Tracked' },
              { value: '250+', label: 'Clients' },
              { value: '3', label: 'Products' },
              { value: '4', label: 'Countries' },
            ].map(({ value, label }) => (
              <div key={label} className="hero-stat">
                <span className="stat-value gradient-text">{value}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Floating Mockup */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 60, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mockup-wrapper">
            <div className="mockup-glow" />
            <div className="mockup-float">
              <div className="browser-frame">
                <div className="browser-chrome">
                  <div className="chrome-dots">
                    <span /><span /><span />
                  </div>
                  <div className="chrome-url">smartchallan.com</div>
                </div>
                <div className="browser-screen">
                  <SmartChallanMockup scale={0.5} />
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              className="float-card card-1"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="float-icon">📍</div>
              <div>
                <div className="float-title">Live GPS</div>
                <div className="float-sub">Real-time Tracking</div>
              </div>
            </motion.div>

            <motion.div
              className="float-card card-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="float-icon">⛽</div>
              <div>
                <div className="float-title">Fuel Monitor</div>
                <div className="float-sub">Theft Prevention</div>
              </div>
            </motion.div>

            <motion.div
              className="float-card card-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="float-icon">📋</div>
              <div>
                <div className="float-title">RTO Compliance</div>
                <div className="float-sub">Docs & Challans</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  )
}
