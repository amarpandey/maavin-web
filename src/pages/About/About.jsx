import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import './About.css'

const values = [
  { icon: '🔥', title: 'Innovation First', desc: 'We challenge the status quo every day, building products that solve problems nobody thought to address.' },
  { icon: '🎯', title: 'Impact-Driven', desc: 'Every feature we build, every product we launch — measured by the real-world impact it creates.' },
  { icon: '🤝', title: 'Partnership', desc: 'Our clients are partners, not customers. We succeed when they succeed — that is our commitment.' },
  { icon: '⚡', title: 'Speed & Quality', desc: 'We ship fast without compromising quality. Agile execution with engineering excellence.' },
  { icon: '🌍', title: 'India Scale', desc: 'Built for the scale and complexity of Indian markets — multilingual, multi-tenant, mobile-first.' },
  { icon: '🔒', title: 'Trust & Security', desc: 'Data security and privacy are not features — they are foundational to everything we build.' },
]

const team = [
  { name: 'Aditya Kumar', role: 'Founder & CEO', bio: 'Ex-Google. 15 years building enterprise software for government and large organizations.', avatar: 'AK', linkedin: '#' },
  { name: 'Priya Menon', role: 'CTO', bio: 'MIT grad. Previously led engineering at Paytm. Expert in AI/ML and distributed systems.', avatar: 'PM', linkedin: '#' },
  { name: 'Rahul Sharma', role: 'Head of Product', bio: 'IIT Bombay. 10+ years in product management at Flipkart, Zomato, and startups.', avatar: 'RS', linkedin: '#' },
  { name: 'Sneha Patel', role: 'Head of Design', bio: 'Award-winning UX designer. Previously at Adobe and Microsoft India R&D.', avatar: 'SP', linkedin: '#' },
]

const timeline = [
  { year: '2011', title: 'Technoton Founded', desc: 'Technoton Sensors Pvt. Ltd. established in Noida — delivering GPS tracking and fuel sensor hardware solutions.' },
  { year: '2014', title: 'MAAVIN Incorporated', desc: 'MAAVIN Technologies established to build software around Technoton\'s hardware — focusing on the transport sector.' },
  { year: '2016', title: 'DriveInnovate Launched', desc: 'Launched DriveInnovate — a GPS vehicle tracking and fleet management platform supporting GT06 and FMB devices.' },
  { year: '2018', title: '100+ Fleet Clients', desc: 'Crossed 100 fleet management clients. Expanded to fuel monitoring with FMB920 and FMB125 integrations.' },
  { year: '2021', title: 'SmartChallan Launched', desc: 'Launched SmartChallan for vehicle RTO document tracking, challan lookup, and online challan settlement.' },
  { year: '2024', title: '21,000+ Vehicles Live', desc: 'Over 21,000 vehicles monitored across India and 4 countries. 250+ satisfied clients in fleet and compliance.' },
]

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Our Story</span>
            <h1>India's Transport <span className="gradient-text">Technology Company</span></h1>
            <p>
              MAAVIN is a transport technology company building software and hardware for India's vehicle ecosystem — GPS fleet tracking, fuel monitoring, RTO compliance, and challan management since 2011.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section mission-section">
        <div className="container">
          <div className="mission-grid">
            <ScrollReveal direction="left">
              <div className="mission-block glass-card">
                <div className="mission-icon">🎯</div>
                <h3>Our Mission</h3>
                <p>To deliver the best vehicle tracking, fuel monitoring, and transport compliance technology to India's fleet operators, transport authorities, and vehicle owners — making every journey safer, smarter, and more efficient.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="mission-block glass-card">
                <div className="mission-icon">🔭</div>
                <h3>Our Vision</h3>
                <p>An India where no fleet owner loses money to fuel theft, no vehicle runs without valid documents, and every transport operator has full real-time visibility of their assets — powered by MAAVIN and Technoton.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Our DNA</span>
              <h2 className="section-title">Values That <span className="gradient-text">Drive Us</span></h2>
            </div>
          </ScrollReveal>
          <div className="values-grid">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 70} direction="scale">
                <div className="value-card glass-card">
                  <div className="value-icon">{v.icon}</div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Journey</span>
              <h2 className="section-title">A Decade of <span className="gradient-text">Building</span></h2>
            </div>
          </ScrollReveal>
          <div className="timeline">
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 80} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="timeline-dot" />
                  <div className="timeline-card glass-card">
                    <div className="timeline-year gradient-text">{item.year}</div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">The Team</span>
              <h2 className="section-title">Meet the <span className="gradient-text">Builders</span></h2>
            </div>
          </ScrollReveal>
          <div className="team-grid">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 80} direction="scale">
                <div className="team-card glass-card">
                  <div className="team-avatar">{member.avatar}</div>
                  <div className="team-info">
                    <h4>{member.name}</h4>
                    <span className="team-role">{member.role}</span>
                    <p>{member.bio}</p>
                  </div>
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
            <div className="about-cta glass-card">
              <h2>Want to <span className="gradient-text">Work With Us?</span></h2>
              <p>Whether you&apos;re a potential client, partner, or want to join our team — we&apos;d love to hear from you.</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn-primary">Get in Touch</Link>
                <a href="#" className="btn-secondary">View Careers</a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
