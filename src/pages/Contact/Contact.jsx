import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import './Contact.css'

const offices = [
  { city: 'Pune (HQ)', address: '4th Floor, WeWork Galaxy, 43 Residency Road, Pune 411001', email: 'pune@maavin.in', phone: '+91 20 4567 8900' },
  { city: 'Mumbai', address: 'Bandra Kurla Complex, Mumbai 400051', email: 'mumbai@maavin.in', phone: '+91 22 4567 8901' },
  { city: 'Delhi', address: 'Cyber Hub, DLF Phase 2, Gurugram 122002', email: 'delhi@maavin.in', phone: '+91 11 4567 8902' },
]

const reasons = [
  { icon: '🚀', label: 'Product Demo' },
  { icon: '🤝', label: 'Partnership' },
  { icon: '💼', label: 'Enterprise Sales' },
  { icon: '🛠️', label: 'Technical Support' },
  { icon: '🎓', label: 'Careers' },
  { icon: '📰', label: 'Press Inquiry' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', reason: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Would integrate with backend here
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="container">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Contact</span>
            <h1>Let&apos;s Build <span className="gradient-text">Something</span> Together</h1>
            <p>Reach out to discuss your project, schedule a demo, or explore how MAAVIN can help transform your operations.</p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <ScrollReveal direction="left">
              <div className="contact-form-wrap glass-card">
                {!submitted ? (
                  <>
                    <h3>Send Us a Message</h3>
                    <p className="form-sub">We typically respond within 2 business hours.</p>

                    <form className="contact-form" onSubmit={handleSubmit}>
                      <div className="form-row">
                        <div className="form-field">
                          <label>Full Name *</label>
                          <input
                            name="name"
                            type="text"
                            placeholder="Rajesh Kumar"
                            value={form.name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label>Work Email *</label>
                          <input
                            name="email"
                            type="email"
                            placeholder="rajesh@company.com"
                            value={form.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="form-field">
                        <label>Company / Organization</label>
                        <input
                          name="company"
                          type="text"
                          placeholder="Your organization name"
                          value={form.company}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="form-field">
                        <label>Reason for Contact</label>
                        <div className="reason-grid">
                          {reasons.map(({ icon, label }) => (
                            <button
                              key={label}
                              type="button"
                              className={`reason-btn ${form.reason === label ? 'active' : ''}`}
                              onClick={() => setForm(prev => ({ ...prev, reason: label }))}
                            >
                              {icon} {label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="form-field">
                        <label>Message *</label>
                        <textarea
                          name="message"
                          rows="5"
                          placeholder="Tell us about your project, requirements, or questions..."
                          value={form.message}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <button type="submit" className="btn-primary submit-btn">
                        Send Message
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="success-message">
                    <div className="success-icon">✅</div>
                    <h3>Message Sent!</h3>
                    <p>Thank you for reaching out. Our team will get back to you within 2 business hours.</p>
                    <button className="btn-secondary" onClick={() => setSubmitted(false)}>Send Another Message</button>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* Right Info */}
            <div className="contact-info">
              {/* Offices */}
              <ScrollReveal direction="right">
                <div className="info-section">
                  <h4>Our Offices</h4>
                  <div className="offices-list">
                    {offices.map(office => (
                      <div key={office.city} className="office-card glass-card">
                        <div className="office-city">📍 {office.city}</div>
                        <div className="office-detail">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1C4.8 1 3 2.8 3 5c0 3.5 4 8 4 8s4-4.5 4-8c0-2.2-1.8-4-4-4z" stroke="currentColor" strokeWidth="1.2" fill="none"/><circle cx="7" cy="5" r="1.5" stroke="currentColor" strokeWidth="1.2"/></svg>
                          {office.address}
                        </div>
                        <div className="office-detail">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 3h10a1 1 0 011 1v6a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.2"/><path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.2"/></svg>
                          {office.email}
                        </div>
                        <div className="office-detail">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 1C3.3 1 2 2.3 2 4c0 6 6 8 8 8 1.7 0 3-1.3 3-3l-3-1-1 1c-1 0-3-2-3-3l1-1L5 1z" stroke="currentColor" strokeWidth="1.2" fill="none"/></svg>
                          {office.phone}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Quick Contact */}
              <ScrollReveal direction="right" delay={100}>
                <div className="quick-contact glass-card">
                  <h4>Quick Connect</h4>
                  <a href="mailto:hello@maavin.in" className="quick-contact-item">
                    <div className="qc-icon">✉️</div>
                    <div>
                      <div className="qc-label">General Inquiries</div>
                      <div className="qc-value">hello@maavin.in</div>
                    </div>
                  </a>
                  <a href="mailto:sales@maavin.in" className="quick-contact-item">
                    <div className="qc-icon">💼</div>
                    <div>
                      <div className="qc-label">Sales</div>
                      <div className="qc-value">sales@maavin.in</div>
                    </div>
                  </a>
                  <a href="mailto:support@maavin.in" className="quick-contact-item">
                    <div className="qc-icon">🛠️</div>
                    <div>
                      <div className="qc-label">Technical Support</div>
                      <div className="qc-value">support@maavin.in</div>
                    </div>
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
