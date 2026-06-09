import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import SmartChallanMockup from '../../components/MockupScreen/SmartChallanMockup'
import './SmartChallan.css'

const features = [
  { icon: '🛡️', title: 'Insurance Tracking', desc: 'Know exactly when your vehicle insurance is due for renewal. Get alerts 30, 15, and 7 days before expiry.' },
  { icon: '📄', title: 'RC & Registration', desc: 'Track Registration Certificate validity and get reminders well before your RC expires to avoid penalties.' },
  { icon: '🌿', title: 'Pollution (PUC) Certificate', desc: 'Monitor your Pollution Under Control certificate status. Alerts sent before the PUC certificate lapses.' },
  { icon: '🔧', title: 'Fitness Certificate', desc: 'Track fitness certificate expiry for commercial vehicles. Stay compliant with transport authority norms.' },
  { icon: '⚖️', title: 'Challan Lookup', desc: 'Instantly check all pending challans issued against any vehicle number from any city in India.' },
  { icon: '💳', title: 'Online Challan Settlement', desc: 'Pay pending challans online via UPI, net banking, or cards — directly from your dashboard without visiting an RTO.' },
  { icon: '🔔', title: 'Smart Alerts', desc: 'SMS and app notifications keep you ahead of every expiry. Never get caught with a lapsed document again.' },
  { icon: '🚗', title: 'Multi-Vehicle Dashboard', desc: 'Manage your entire fleet — personal or commercial — from one account. Add unlimited vehicles.' },
]

const documents = [
  { type: 'Insurance Certificate', status: 'Active', color: '#22c55e' },
  { type: 'Registration Certificate (RC)', status: 'Active', color: '#06b6d4' },
  { type: 'Pollution (PUC)', status: 'Expiring Soon', color: '#f59e0b' },
  { type: 'Fitness Certificate', status: 'Active', color: '#22c55e' },
  { type: 'Road Tax', status: 'Paid', color: '#3b82f6' },
  { type: 'Pending Challans', status: '2 Found', color: '#ef4444' },
]

const steps = [
  { num: '01', title: 'Enter Vehicle Number', desc: 'Enter any Indian vehicle registration number (e.g. MH12AB1234) to get started.' },
  { num: '02', title: 'Fetch RTO Records', desc: 'We pull insurance, RC, PUC, fitness, and road tax data directly from the VAHAN database.' },
  { num: '03', title: 'Check Pending Challans', desc: 'All pending e-challans from traffic police portals across India are retrieved instantly.' },
  { num: '04', title: 'Get Alerts & Pay Online', desc: 'Receive expiry alerts on SMS/app and settle challans online through our secure payment gateway.' },
]

const stats = [
  { value: '5L+', label: 'Vehicles Tracked' },
  { value: '250+', label: 'Clients' },
  { value: '100%', label: 'Online Settlement' },
  { value: '24/7', label: 'Alert System' },
]

export default function SmartChallan() {
  return (
    <div className="product-page sc-page">
      {/* Hero */}
      <section className="product-hero">
        <div className="product-hero-bg" />
        <div className="container product-hero-content">
          <motion.div
            className="product-hero-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label sc-label">📋 Vehicle Compliance Platform</span>
            <h1>Smart<span className="sc-gradient">Challan</span></h1>
            <p className="product-hero-desc">
              Track your vehicle's RTO documents — insurance, RC, PUC, and fitness certificate — all in one place. Check pending challans for any vehicle and settle them online without visiting an RTO office.
            </p>
            <div className="product-hero-actions">
              <Link to="/contact" className="btn-primary">Request Demo</Link>
              <a href="https://smartchallan.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Visit smartchallan.com ↗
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
              <div className="hero-mockup-glow sc-glow" />
              <div className="browser-frame-product">
                <div className="browser-chrome">
                  <div className="chrome-dots"><span /><span /><span /></div>
                  <div className="chrome-url">smartchallan.com/dashboard</div>
                </div>
                <div className="browser-screen" style={{ maxHeight: '380px', overflow: 'hidden' }}>
                  <SmartChallanMockup scale={0.72} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-row">
            {stats.map(({ value, label }, i) => (
              <ScrollReveal key={label} delay={i * 80}>
                <div className="stat-block">
                  <div className="stat-block-value sc-gradient-text">{value}</div>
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
              <h2 className="section-title">Everything Vehicle <span className="sc-gradient-text">Compliance Needs</span></h2>
            </div>
          </ScrollReveal>
          <div className="features-grid-2">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 60} direction="scale">
                <div className="feature-item glass-card">
                  <div className="feature-item-icon sc-icon-bg">{f.icon}</div>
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

      {/* How it Works */}
      <section className="section how-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Process</span>
              <h2 className="section-title">How <span className="sc-gradient-text">SmartChallan Works</span></h2>
            </div>
          </ScrollReveal>
          <div className="steps-row">
            {steps.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 100}>
                <div className="step-card glass-card">
                  <div className="step-number sc-gradient-text">{s.num}</div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                  {i < steps.length - 1 && <div className="step-arrow">→</div>}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="section violations-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Coverage</span>
              <h2 className="section-title">Documents & Records We <span className="sc-gradient-text">Track</span></h2>
            </div>
          </ScrollReveal>
          <div className="violations-grid">
            {documents.map(({ type, status, color }) => (
              <ScrollReveal key={type} direction="scale">
                <div className="violation-card glass-card" style={{ '--v-color': color }}>
                  <div className="violation-dot" style={{ background: color }} />
                  <span className="violation-type">{type}</span>
                  <span className="violation-fine" style={{ color }}>{status}</span>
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
            <div className="product-cta glass-card sc-cta">
              <h2>Never Miss a <span className="sc-gradient-text">Document Expiry</span> Again</h2>
              <p>Join thousands of vehicle owners and fleet managers using SmartChallan to stay RTO compliant and challan-free.</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn-primary">Get in Touch</Link>
                <Link to="/driveinnovate" className="btn-secondary">See DriveInnovate →</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
