import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Hero from '../../components/Hero/Hero'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import SmartChallanMockup from '../../components/MockupScreen/SmartChallanMockup'
import DriveInnovateMockup from '../../components/MockupScreen/DriveInnovateMockup'
import './Home.css'

const features = [
  { icon: '📍', title: 'Real-time GPS Tracking', desc: 'Track every vehicle on a live map. Monitor location, speed, and movement history with second-by-second updates.' },
  { icon: '⛽', title: 'Fuel Monitoring & Theft Alert', desc: 'FMB920 and FMB125 devices capture real-time fuel levels. Instant alerts on sudden fuel drops to prevent theft.' },
  { icon: '📋', title: 'RTO Document Compliance', desc: 'Auto-track insurance, RC, PUC, and fitness certificate expiry for every vehicle. Get alerts before they lapse.' },
  { icon: '⚖️', title: 'Challan Tracking & Settlement', desc: 'Check all pending challans for any vehicle and settle them online through our integrated payment gateway.' },
  { icon: '🔧', title: 'Hardware Devices', desc: 'GT06, FMB125, FMB920, and AIS VLTD devices installed in vehicles — capturing GPS, fuel, and engine data.' },
  { icon: '📊', title: 'Fleet Analytics', desc: 'Trip reports, idle time, engine hours, driver behaviour, and fuel efficiency reports — all in one dashboard.' },
]

const techStack = [
  { name: 'GT06', color: '#06b6d4' },
  { name: 'FMB920', color: '#7c3aed' },
  { name: 'FMB125', color: '#10b981' },
  { name: 'AIS VLTD', color: '#f59e0b' },
  { name: 'Wialon', color: '#3b82f6' },
  { name: 'GPS Protocol', color: '#ec4899' },
  { name: 'VAHAN API', color: '#ef4444' },
  { name: 'CAN Bus', color: '#8b5cf6' },
]

const testimonials = [
  {
    quote: "DriveInnovate's fuel monitoring with FMB920 saved us lakhs every month. We can detect fuel theft within minutes of it happening.",
    name: "Ramesh Gupta",
    role: "Fleet Manager",
    org: "Shree Logistics Pvt. Ltd.",
    avatar: "RG"
  },
  {
    quote: "SmartChallan made it incredibly easy to track all our company vehicles' documents. No more lapsed insurance or PUC certificates.",
    name: "Sunita Verma",
    role: "Transport Officer",
    org: "Maharashtra State Transport",
    avatar: "SV"
  },
  {
    quote: "Technoton's axle load sensors integrated seamlessly with our fleet management system. Excellent hardware quality and after-sales support.",
    name: "Ajay Nair",
    role: "Operations Head",
    org: "Ultratech Cement",
    avatar: "AN"
  }
]

export default function Home() {
  const productsRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: productsRef, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40])

  return (
    <div className="home">
      <Hero />

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="section products-section" ref={productsRef}>
        <div className="diagonal-bg" />
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Our Products</span>
              <h2 className="section-title">Software & Hardware for <span className="gradient-text">Transport India</span></h2>
              <p className="section-sub">Three integrated products covering every layer of vehicle management</p>
            </div>
          </ScrollReveal>

          {/* SmartChallan */}
          <div className="product-row">
            <ScrollReveal direction="left" className="product-text-col">
              <div className="product-badge sc">📋 Vehicle Compliance</div>
              <h3>SmartChallan</h3>
              <p>
                Track your vehicle's RTO documents — insurance, registration certificate, pollution (PUC), and fitness certificate — all in one place. Get timely alerts before they expire, check pending challans, and settle them online without visiting an RTO office.
              </p>
              <ul className="product-features">
                <li><span className="check">✓</span> Insurance & RC expiry tracking</li>
                <li><span className="check">✓</span> Pollution (PUC) & fitness alerts</li>
                <li><span className="check">✓</span> Pending challan lookup</li>
                <li><span className="check">✓</span> Online challan settlement</li>
                <li><span className="check">✓</span> Multi-vehicle dashboard</li>
              </ul>
              <div className="product-actions">
                <Link to="/smartchallan" className="btn-primary">Explore SmartChallan</Link>
                <a href="https://smartchallan.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Visit Website ↗
                </a>
              </div>
            </ScrollReveal>
            <motion.div className="product-mockup-col" style={{ y: y1 }}>
              <div className="product-mockup-wrap sc-wrap">
                <div className="mockup-glow sc-glow" />
                <div className="browser-frame-mini">
                  <div className="browser-chrome">
                    <div className="chrome-dots"><span /><span /><span /></div>
                    <div className="chrome-url">smartchallan.com</div>
                  </div>
                  <div className="browser-screen mini-screen">
                    <SmartChallanMockup scale={0.65} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* DriveInnovate */}
          <div className="product-row reverse">
            <motion.div className="product-mockup-col" style={{ y: y2 }}>
              <div className="product-mockup-wrap di-wrap">
                <div className="mockup-glow di-glow" />
                <div className="browser-frame-mini">
                  <div className="browser-chrome">
                    <div className="chrome-dots"><span /><span /><span /></div>
                    <div className="chrome-url">driveinnovate.in</div>
                  </div>
                  <div className="browser-screen mini-screen">
                    <DriveInnovateMockup scale={0.65} />
                  </div>
                </div>
              </div>
            </motion.div>
            <ScrollReveal direction="right" className="product-text-col">
              <div className="product-badge di">🛰 Fleet Management Platform</div>
              <h3>DriveInnovate</h3>
              <p>
                Real-time GPS vehicle tracking platform that monitors engine on/off, battery voltage, fuel levels, trip history, idle time, and engine hours. GPS devices like GT06, FMB920, and FMB125 are installed in vehicles to stream live data — with FMB920 and FMB125 also enabling fuel monitoring and theft prevention.
              </p>
              <ul className="product-features">
                <li><span className="check di-check">✓</span> Live GPS tracking & location playback</li>
                <li><span className="check di-check">✓</span> Engine on/off & ignition alerts</li>
                <li><span className="check di-check">✓</span> Real-time fuel monitoring</li>
                <li><span className="check di-check">✓</span> Fuel theft detection & alerts</li>
                <li><span className="check di-check">✓</span> Trip, idle time & engine hour reports</li>
              </ul>
              <div className="product-actions">
                <Link to="/driveinnovate" className="btn-primary">Explore DriveInnovate</Link>
                <a href="https://driveinnovate.in" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Visit Website ↗
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== TECHNOTON SECTION ===== */}
      <section className="section technoton-section">
        <div className="container">
          <div className="technoton-inner">

            {/* Left: content */}
            <ScrollReveal direction="left" className="technoton-text">
              <div className="product-badge tn">🔧 Hardware Division</div>
              <h2 className="technoton-title">
                Technoton<br />
                <span className="gradient-text">Sensors Pvt. Ltd.</span>
              </h2>
              <p className="technoton-desc">
                MAAVIN's hardware arm — delivering GPS tracking devices, fuel level sensors,
                and axle load sensors since 2011. Technoton hardware is installed in 21,000+
                vehicles across India and 4 countries, powering the DriveInnovate platform with
                real-time field data.
              </p>

              <div className="tn-devices">
                {[
                  { name: 'GT06', desc: 'Basic GPS tracker — compact, reliable, widely deployed' },
                  { name: 'FMB920', desc: 'GPS + fuel data — advanced monitoring via CAN bus' },
                  { name: 'FMB125', desc: 'GPS + fuel sensor — precision fuel level measurement' },
                  { name: 'AIS VLTD', desc: 'MoRTH certified — government & public transport mandate' },
                ].map(({ name, desc }) => (
                  <div key={name} className="tn-device-row">
                    <span className="tn-device-tag">{name}</span>
                    <span className="tn-device-desc">{desc}</span>
                  </div>
                ))}
              </div>

              <div className="tn-sensors">
                <div className="tn-sensor-chip">⛽ Fuel Level Sensors</div>
                <div className="tn-sensor-chip">⚖️ Axle Load Sensors</div>
                <div className="tn-sensor-chip">🛰 Tracking Software</div>
                <div className="tn-sensor-chip">🔌 3rd Party Integration</div>
              </div>

              <div className="product-actions">
                <a href="https://technoton.co.in" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Visit Technoton ↗
                </a>
                <Link to="/contact" className="btn-secondary">Request Hardware Quote</Link>
              </div>
            </ScrollReveal>

            {/* Right: hardware visual */}
            <ScrollReveal direction="right" className="technoton-visual">
              <div className="tn-visual-wrap">
                <div className="tn-glow" />
                <div className="tn-device-card glass-card">
                  {/* SVG Hardware Device mockup */}
                  <svg width="100%" viewBox="0 0 440 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* PCB Board */}
                    <rect x="40" y="40" width="360" height="220" rx="12" fill="#0a1628" stroke="#1e3a5f" strokeWidth="1.5"/>
                    <rect x="40" y="40" width="360" height="220" rx="12" fill="url(#tnGrad)" fillOpacity="0.15"/>
                    {/* Grid pattern */}
                    <defs>
                      <linearGradient id="tnGrad" x1="40" y1="40" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#3b82f6" stopOpacity="0.4"/>
                        <stop offset="1" stopColor="#06b6d4" stopOpacity="0.1"/>
                      </linearGradient>
                      <pattern id="tnGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e3a5f" strokeWidth="0.5" opacity="0.6"/>
                      </pattern>
                    </defs>
                    <rect x="40" y="40" width="360" height="220" rx="12" fill="url(#tnGrid)"/>

                    {/* Main chip */}
                    <rect x="160" y="100" width="120" height="100" rx="6" fill="#0d2040" stroke="#3b82f6" strokeWidth="1.5"/>
                    <rect x="166" y="106" width="108" height="88" rx="4" fill="#061428" stroke="#1e3a5f" strokeWidth="0.8"/>
                    <text x="220" y="152" textAnchor="middle" fontSize="11" fill="#3b82f6" fontFamily="monospace" fontWeight="bold">TECHNOTON</text>
                    <text x="220" y="168" textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="monospace">GPS MODULE</text>
                    <text x="220" y="182" textAnchor="middle" fontSize="8" fill="#06b6d4" fontFamily="monospace">v4.2.1</text>

                    {/* Antenna connector */}
                    <rect x="196" y="56" width="48" height="44" rx="4" fill="#0d2040" stroke="#06b6d4" strokeWidth="1.2"/>
                    <circle cx="220" cy="78" r="12" fill="#061428" stroke="#06b6d4" strokeWidth="1.5"/>
                    <circle cx="220" cy="78" r="5" fill="#06b6d4" opacity="0.8"/>
                    <text x="220" y="94" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">ANT</text>

                    {/* LED indicators */}
                    <circle cx="80" cy="70" r="6" fill="#22c55e" opacity="0.9"/>
                    <circle cx="80" cy="70" r="10" fill="#22c55e" opacity="0.15"/>
                    <text x="94" y="74" fontSize="7" fill="#64748b" fontFamily="monospace">PWR</text>
                    <circle cx="80" cy="95" r="6" fill="#3b82f6" opacity="0.9"/>
                    <circle cx="80" cy="95" r="10" fill="#3b82f6" opacity="0.15"/>
                    <text x="94" y="99" fontSize="7" fill="#64748b" fontFamily="monospace">GPS</text>
                    <circle cx="80" cy="120" r="6" fill="#f59e0b" opacity="0.9"/>
                    <circle cx="80" cy="120" r="10" fill="#f59e0b" opacity="0.15"/>
                    <text x="94" y="124" fontSize="7" fill="#64748b" fontFamily="monospace">GSM</text>

                    {/* SIM slot */}
                    <rect x="340" y="80" width="44" height="28" rx="4" fill="#0d2040" stroke="#475569" strokeWidth="1"/>
                    <rect x="346" y="86" width="32" height="16" rx="2" fill="#1e293b"/>
                    <text x="362" y="98" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">SIM</text>

                    {/* I/O connectors bottom */}
                    {[0,1,2,3,4,5,6,7].map(i => (
                      <rect key={i} x={80 + i * 36} y="234" width="20" height="16" rx="2" fill="#0d2040" stroke="#334155" strokeWidth="1"/>
                    ))}
                    <text x="220" y="265" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="monospace">I/O INTERFACE — CAN / RS232 / 1-WIRE / FUEL</text>

                    {/* Fuel chip on left */}
                    <rect x="56" y="148" width="80" height="56" rx="5" fill="#0d2040" stroke="#f59e0b" strokeWidth="1.2"/>
                    <text x="96" y="170" textAnchor="middle" fontSize="8" fill="#f59e0b" fontFamily="monospace">FUEL</text>
                    <text x="96" y="182" textAnchor="middle" fontSize="8" fill="#f59e0b" fontFamily="monospace">SENSOR</text>
                    <text x="96" y="194" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">±0.5% acc</text>

                    {/* Axle chip right */}
                    <rect x="304" y="148" width="80" height="56" rx="5" fill="#0d2040" stroke="#ec4899" strokeWidth="1.2"/>
                    <text x="344" y="170" textAnchor="middle" fontSize="8" fill="#ec4899" fontFamily="monospace">AXLE</text>
                    <text x="344" y="182" textAnchor="middle" fontSize="8" fill="#ec4899" fontFamily="monospace">LOAD</text>
                    <text x="344" y="194" textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">SENSOR</text>
                  </svg>

                  {/* Device label */}
                  <div className="tn-device-label">
                    <span className="tn-label-name">FMB920 — GPS + Fuel Monitor</span>
                    <span className="tn-label-status">
                      <span className="tn-live-dot" />
                      Live Data Streaming
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="tn-stats">
                  {[
                    { v: '21,879', l: 'Vehicles Monitored' },
                    { v: '250+', l: 'Clients' },
                    { v: '4', l: 'Countries' },
                    { v: '2011', l: 'Est.' },
                  ].map(({ v, l }) => (
                    <div key={l} className="tn-stat">
                      <span className="tn-stat-v gradient-text">{v}</span>
                      <span className="tn-stat-l">{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="section features-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Why MAAVIN</span>
              <h2 className="section-title">Built for Transport, <span className="gradient-text">Delivered for India</span></h2>
            </div>
          </ScrollReveal>
          <div className="features-grid">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 80} direction="scale">
                <div className="feature-card glass-card">
                  <div className="feature-icon">{f.icon}</div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH STACK SECTION ===== */}
      <section className="section tech-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Technology</span>
              <h2 className="section-title">Devices & Protocols We <span className="gradient-text">Support</span></h2>
            </div>
          </ScrollReveal>
          <div className="tech-marquee-wrapper">
            <div className="tech-marquee">
              {[...techStack, ...techStack].map((t, i) => (
                <div key={i} className="tech-pill" style={{ '--tech-color': t.color }}>
                  <div className="tech-dot" style={{ background: t.color }} />
                  {t.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">Testimonials</span>
              <h2 className="section-title">Trusted by India's <span className="gradient-text">Transport Industry</span></h2>
            </div>
          </ScrollReveal>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 100}>
                <div className="testimonial-card glass-card">
                  <div className="quote-icon">"</div>
                  <p className="quote-text">{t.quote}</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.avatar}</div>
                    <div>
                      <div className="author-name">{t.name}</div>
                      <div className="author-role">{t.role} · {t.org}</div>
                    </div>
                    <div className="stars">⭐⭐⭐⭐⭐</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section cta-section">
        <div className="container">
          <ScrollReveal direction="scale">
            <div className="cta-card glass-card">
              <div className="cta-glow" />
              <span className="section-label">Get Started</span>
              <h2>Ready to <span className="gradient-text">Transform Your Fleet?</span></h2>
              <p>Join 250+ clients across India managing vehicles smarter with MAAVIN's transport technology ecosystem.</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn-primary">
                  Schedule a Demo
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link to="/about" className="btn-secondary">Learn About MAAVIN</Link>
              </div>
              <div className="cta-trust">
                <span>🔒 No commitment required</span>
                <span>⚡ Setup in 24 hours</span>
                <span>🌟 Dedicated support</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
