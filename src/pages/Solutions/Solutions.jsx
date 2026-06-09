import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import './Solutions.css'

const industries = [
  { icon: '🚛', label: 'Logistics & Freight', desc: 'GPS tracking and fuel monitoring for truck fleets, tankers, and last-mile delivery vehicles across India.', color: '#06b6d4', products: ['DriveInnovate', 'Fuel Monitoring'] },
  { icon: '🏛', label: 'Government Vehicles', desc: 'AIS VLTD compliant GPS devices for government fleets, public transport, and school buses mandated by MoRTH.', color: '#7c3aed', products: ['DriveInnovate', 'AIS VLTD'] },
  { icon: '🏗️', label: 'Construction & Mining', desc: 'Track excavators, cranes, dumpers and heavy equipment. Monitor engine hours and utilization for maintenance planning.', color: '#f59e0b', products: ['DriveInnovate', 'Technoton Hardware'] },
  { icon: '🚌', label: 'Passenger Transport', desc: 'Real-time tracking for buses, cabs, school vans and ambulances. Safety alerts and route compliance monitoring.', color: '#3b82f6', products: ['DriveInnovate', 'SmartChallan'] },
  { icon: '⛽', label: 'Fuel & Tanker Fleets', desc: 'FMB920/FMB125 integrated fuel sensors prevent theft and measure precise fuel consumption per trip.', color: '#10b981', products: ['DriveInnovate', 'Fuel Sensors'] },
  { icon: '🏭', label: 'Manufacturing & Plants', desc: 'Vehicle compliance tracking for plant vehicles, forklifts, and logistics. Keep insurance and fitness certificates current.', color: '#ec4899', products: ['SmartChallan', 'DriveInnovate'] },
]

const caseStudies = [
  { city: 'Ultratech Cement', impact: '30%', metric: 'Fuel cost saved', product: 'DriveInnovate + FMB920', color: '#06b6d4', tag: '🏭 Manufacturing' },
  { city: 'ICICI Lombard', impact: '500+', metric: 'Vehicles monitored', product: 'Technoton Hardware', color: '#7c3aed', tag: '🏢 Enterprise' },
  { city: 'Balasore Alloys', impact: '99%', metric: 'GPS uptime', product: 'DriveInnovate + GT06', color: '#10b981', tag: '🏗️ Heavy Industry' },
]

export default function Solutions() {
  return (
    <div className="solutions-page">
      {/* Hero */}
      <section className="sol-hero">
        <div className="sol-hero-bg" />
        <div className="container">
          <motion.div
            className="sol-hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Solutions</span>
            <h1>Transport Solutions for <span className="gradient-text">Every Industry</span></h1>
            <p>From fuel monitoring for tanker fleets to AIS VLTD compliance for government vehicles — MAAVIN's hardware and software stack covers every transport use case.</p>
          </motion.div>
        </div>
      </section>

      {/* Industry grid */}
      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Industries</span>
              <h2 className="section-title">Solutions By <span className="gradient-text">Industry</span></h2>
            </div>
          </ScrollReveal>
          <div className="sol-industry-grid">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.label} delay={i * 60} direction="scale">
                <div className="sol-ind-card glass-card" style={{ '--ind-color': ind.color }}>
                  <div className="sol-ind-icon" style={{ background: ind.color + '18', color: ind.color }}>{ind.icon}</div>
                  <h3>{ind.label}</h3>
                  <p>{ind.desc}</p>
                  <div className="sol-ind-products">
                    {ind.products.map(p => <span key={p}>{p}</span>)}
                  </div>
                  <Link to="/contact" className="sol-ind-cta" style={{ color: ind.color }}>
                    Learn More →
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="section sol-case-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Case Studies</span>
              <h2 className="section-title">Real <span className="gradient-text">Impact</span></h2>
            </div>
          </ScrollReveal>
          <div className="sol-case-grid">
            {caseStudies.map(({ city, impact, metric, product, color, tag }, i) => (
              <ScrollReveal key={city} delay={i * 80}>
                <div className="sol-case-card glass-card" style={{ '--case-color': color }}>
                  <div className="sol-case-tag">{tag}</div>
                  <div className="sol-case-impact" style={{ color }}>{impact}</div>
                  <div className="sol-case-metric">{metric}</div>
                  <div className="sol-case-org">{city}</div>
                  <div className="sol-case-product">via {product}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <ScrollReveal direction="scale">
            <div className="sol-cta glass-card">
              <h2>Find the Right <span className="gradient-text">Solution for Your Fleet</span></h2>
              <p>Talk to our team to get the right hardware and software combination for your vehicles and industry.</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn-primary">Talk to an Expert</Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
