import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import './Careers.css'

const openings = [
  { title: 'Embedded Software Engineer — GPS Devices', dept: 'Hardware', location: 'Noida · On-site', type: 'Full-time', color: '#7c3aed' },
  { title: 'Backend Engineer — Fleet Platform', dept: 'Engineering', location: 'Pune · Hybrid', type: 'Full-time', color: '#06b6d4' },
  { title: 'Hardware Sales Executive', dept: 'Sales', location: 'Pan India · Field', type: 'Full-time', color: '#f59e0b' },
  { title: 'Fleet Solutions Consultant', dept: 'Pre-Sales', location: 'Mumbai · Hybrid', type: 'Full-time', color: '#10b981' },
  { title: 'Mobile App Developer (React Native)', dept: 'Engineering', location: 'Pune · Hybrid', type: 'Full-time', color: '#ec4899' },
  { title: 'Field Installation Technician — GPS', dept: 'Operations', location: 'Delhi NCR · On-site', type: 'Full-time', color: '#3b82f6' },
]

const perks = [
  { icon: '🏥', title: 'Health Insurance', desc: 'Comprehensive family health coverage from day one.' },
  { icon: '🚗', title: 'Vehicle Allowance', desc: 'Fuel reimbursement and vehicle allowance for field roles.' },
  { icon: '🏠', title: 'Hybrid Work', desc: 'Flexible work-from-home options for software and product roles.' },
  { icon: '📚', title: 'Learning Budget', desc: '₹30,000/year for certifications, courses, and conferences.' },
  { icon: '🎯', title: 'Real Impact', desc: 'Your work tracks 21,000+ vehicles and protects fleets across India.' },
  { icon: '⚡', title: 'Fast Track Growth', desc: 'Flat structure with direct exposure to leadership and clients.' },
]

export default function Careers() {
  return (
    <div className="careers-page">
      <section className="careers-hero">
        <div className="careers-hero-bg" />
        <div className="container">
          <motion.div className="careers-hero-content"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label" style={{ color: '#22c55e' }}>
              <span style={{ background: '#22c55e', width: 6, height: 6, borderRadius: '50%', display: 'inline-block', marginRight: 6, boxShadow: '0 0 8px #22c55e' }} />
              We're Hiring
            </span>
            <h1>Build India's <span className="gradient-text">Digital Future</span></h1>
            <p>Join a team of builders, dreamers, and problem-solvers working on software that touches millions of lives.</p>
            <div className="careers-hero-actions">
              <a href="#openings" className="btn-primary">See Open Roles</a>
              <Link to="/about" className="btn-secondary">Meet the Team</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Why MAAVIN</span>
              <h2 className="section-title">Work That <span className="gradient-text">Matters</span></h2>
            </div>
          </ScrollReveal>
          <div className="perks-grid">
            {perks.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 60} direction="scale">
                <div className="perk-card glass-card">
                  <span className="perk-icon">{p.icon}</span>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="section careers-openings" id="openings">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">{openings.length} Open Positions</span>
              <h2 className="section-title">Current <span className="gradient-text">Openings</span></h2>
            </div>
          </ScrollReveal>
          <div className="openings-list">
            {openings.map((job, i) => (
              <ScrollReveal key={job.title} delay={i * 50}>
                <div className="opening-row glass-card" style={{ '--job-color': job.color }}>
                  <div className="job-color-bar" style={{ background: job.color }} />
                  <div className="job-info">
                    <h4>{job.title}</h4>
                    <div className="job-meta">
                      <span>{job.dept}</span>
                      <span>·</span>
                      <span>{job.location}</span>
                      <span>·</span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <Link to="/contact" className="job-apply-btn" style={{ borderColor: job.color, color: job.color }}>
                    Apply →
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
