import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import DriveInnovateMockup from '../../components/MockupScreen/DriveInnovateMockup'
import './DriveInnovate.css'

const features = [
  { icon: '📍', title: 'Live GPS Tracking', desc: 'Track every vehicle on a live map in real time. See speed, direction, and location updated every few seconds.' },
  { icon: '🔑', title: 'Engine On/Off Alerts', desc: 'Get instant notifications when a vehicle engine starts or stops — detect unauthorized usage immediately.' },
  { icon: '⛽', title: 'Real-time Fuel Monitoring', desc: 'Monitor exact fuel levels live via FMB920 and FMB125 devices. Know fuel consumption per trip per vehicle.' },
  { icon: '🚨', title: 'Fuel Theft Prevention', desc: 'Sudden fuel drop alerts sent instantly when abnormal fuel drainage is detected, preventing theft on the spot.' },
  { icon: '🗺️', title: 'Location Playback', desc: 'Replay the exact route a vehicle took for any date and time. Full location history for audit and accountability.' },
  { icon: '⏱️', title: 'Idle Time & Engine Hours', desc: 'Track how long a vehicle sits idle versus running. Engine hours data helps in maintenance scheduling.' },
  { icon: '🔋', title: 'Battery & Voltage Monitor', desc: 'Live battery voltage monitoring to detect tampering, deep discharge, or external power issues.' },
  { icon: '📊', title: 'Trip & Fleet Reports', desc: 'Detailed reports on distance, speed, stops, driver behaviour, and fuel efficiency — exportable per vehicle or fleet.' },
]

const useCases = [
  { title: 'Commercial Fleets', desc: 'Trucks, tankers, and logistics fleets — monitor driver behaviour, route compliance, and fuel consumption across hundreds of vehicles.', icon: '🚛', color: '#7c3aed' },
  { title: 'Fuel Monitoring', desc: 'FMB920 and FMB125 GPS+fuel sensors detect theft attempts and measure consumption in real time for fuel-intensive operations.', icon: '⛽', color: '#f59e0b' },
  { title: 'Government & AIS VLTD', desc: 'AIS VLTD compliant devices for government vehicles, school buses, and public transport mandated by the Ministry of Road Transport.', icon: '🏛️', color: '#06b6d4' },
  { title: 'Construction Equipment', desc: 'Track excavators, cranes, and heavy machinery. Engine hours and location history for maintenance and utilization planning.', icon: '🏗️', color: '#10b981' },
]

const stats = [
  { value: '21,000+', label: 'Vehicles Tracked' },
  { value: '250+', label: 'Clients' },
  { value: '4', label: 'Countries' },
  { value: '99%', label: 'GPS Accuracy' },
]

export default function DriveInnovate() {
  return (
    <div className="product-page di-page">
      {/* Hero */}
      <section className="product-hero di-hero">
        <div className="product-hero-bg" />
        <div className="container product-hero-content">
          <motion.div
            className="product-hero-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label di-label">🛰 Smart Fleet Management Platform</span>
            <h1>Drive<span className="di-gradient">Innovate</span></h1>
            <p className="product-hero-desc">
              Real-time GPS vehicle tracking and fleet management platform. Monitor engine status, fuel levels, location history, idle time, and driver behaviour — powered by GPS devices like GT06, FMB920, and FMB125.
            </p>
            <div className="product-hero-actions">
              <Link to="/contact" className="btn-primary di-btn">Request Demo</Link>
              <a href="https://driveinnovate.in" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Visit driveinnovate.in ↗
              </a>
            </div>
          </motion.div>
          <motion.div
            className="product-hero-right"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="product-hero-mockup">
              <div className="hero-mockup-glow di-glow" />
              <div className="browser-frame-product di-frame">
                <div className="browser-chrome">
                  <div className="chrome-dots"><span /><span /><span /></div>
                  <div className="chrome-url">driveinnovate.in/workspace</div>
                </div>
                <div className="browser-screen" style={{ maxHeight: '380px', overflow: 'hidden' }}>
                  <DriveInnovateMockup scale={0.72} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip di-stats">
        <div className="container">
          <div className="stats-row">
            {stats.map(({ value, label }, i) => (
              <ScrollReveal key={label} delay={i * 80}>
                <div className="stat-block">
                  <div className="stat-block-value di-gradient-text">{value}</div>
                  <div className="stat-block-label">{label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Features</span>
              <h2 className="section-title">Complete <span className="di-gradient-text">Fleet Visibility</span></h2>
            </div>
          </ScrollReveal>
          <div className="features-grid-2">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 60} direction="scale">
                <div className="feature-item glass-card">
                  <div className="feature-item-icon di-icon-bg">{f.icon}</div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section di-usecases">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Use Cases</span>
              <h2 className="section-title">Built for <span className="di-gradient-text">Every Fleet</span></h2>
            </div>
          </ScrollReveal>
          <div className="usecases-grid">
            {useCases.map(({ title, desc, icon, color }, i) => (
              <ScrollReveal key={title} delay={i * 80} direction="scale">
                <div className="usecase-card glass-card" style={{ '--uc-color': color }}>
                  <div className="usecase-icon" style={{ background: color + '20', borderColor: color + '40' }}>
                    <span style={{ fontSize: '2rem' }}>{icon}</span>
                  </div>
                  <h4 style={{ color }}>{title}</h4>
                  <p>{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full Mockup Showcase */}
      <section className="section mockup-showcase">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Platform Preview</span>
              <h2 className="section-title">See It In <span className="di-gradient-text">Action</span></h2>
              <p className="section-sub">A glimpse into the DriveInnovate fleet tracking dashboard</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="scale" delay={100}>
            <div className="showcase-mockup-wrap">
              <div className="showcase-glow" />
              <div className="browser-frame-product di-frame" style={{ maxWidth: '900px', margin: '0 auto' }}>
                <div className="browser-chrome">
                  <div className="chrome-dots"><span /><span /><span /></div>
                  <div className="chrome-url">driveinnovate.in/workspace/q1-2025</div>
                </div>
                <div className="browser-screen">
                  <DriveInnovateMockup scale={1.0} />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <ScrollReveal direction="scale">
            <div className="product-cta glass-card di-cta">
              <h2>Take Control of Your <span className="di-gradient-text">Fleet Today</span></h2>
              <p>Join 250+ clients across India tracking 21,000+ vehicles in real time with DriveInnovate.</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn-primary di-btn">Get Started Free</Link>
                <Link to="/smartchallan" className="btn-secondary">← See SmartChallan</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
