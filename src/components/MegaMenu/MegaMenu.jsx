import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './MegaMenu.css'

/* ═══════════════════════════════════════
   PLACEHOLDER: Animated Video Demo
═══════════════════════════════════════ */
function DemoVideo({ variant = 'sc' }) {
  const isSC = variant === 'sc'
  return (
    <div className={`demo-video dv-${variant}`}>
      {/* Simulated screen content */}
      <div className="dv-screen">
        {/* Top bar */}
        <div className="dv-topbar">
          <div className="dv-dots"><span /><span /><span /></div>
          <div className="dv-url">{isSC ? 'smartchallan.com/dashboard' : 'driveinnovate.in/workspace'}</div>
          <div className="dv-live"><span className="dv-live-dot" />LIVE</div>
        </div>

        {/* Content area */}
        {isSC ? (
          <div className="dv-content-sc">
            {/* Sidebar */}
            <div className="dvc-sidebar">
              {['Dashboard', 'Violations', 'Cameras', 'Payments', 'Reports'].map((item, i) => (
                <div key={item} className={`dvc-side-item ${i === 0 ? 'active' : ''}`}>{item}</div>
              ))}
            </div>
            {/* Main */}
            <div className="dvc-main">
              {/* Stats row */}
              <div className="dvc-stats">
                {[{ n: '1,284', l: 'Challans' }, { n: '3,421', l: 'Pending' }, { n: '892', l: 'Resolved' }].map(({ n, l }) => (
                  <div key={l} className="dvc-stat-card">
                    <div className="dvc-stat-n">{n}</div>
                    <div className="dvc-stat-l">{l}</div>
                  </div>
                ))}
              </div>
              {/* Animated alert */}
              <div className="dvc-alert">
                <span className="dvc-alert-icon">⚠</span>
                <span>Violation Detected — MH-01-AB-1234</span>
              </div>
              {/* Bar chart */}
              <div className="dvc-bars">
                {[60, 90, 70, 110, 85, 130, 95].map((h, i) => (
                  <div key={i} className="dvc-bar" style={{ '--h': `${h}px`, '--delay': `${i * 0.1}s` }} />
                ))}
              </div>
              {/* Map dots */}
              <div className="dvc-map">
                {[[30, 40], [60, 25], [80, 55], [45, 65], [70, 40], [25, 60]].map(([x, y], i) => (
                  <div key={i} className="dvc-map-dot" style={{ left: `${x}%`, top: `${y}%`, '--delay': `${i * 0.4}s` }} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="dv-content-di">
            {/* Sidebar */}
            <div className="dvc-sidebar di">
              {['Overview', 'Projects', 'Ideas', 'OKRs', 'Analytics'].map((item, i) => (
                <div key={item} className={`dvc-side-item di ${i === 0 ? 'active' : ''}`}>{item}</div>
              ))}
            </div>
            {/* Main */}
            <div className="dvc-main">
              {/* OKR bars */}
              <div className="dvc-okr-title">Q1 2025 OKRs</div>
              <div className="dvc-okrs">
                {[{ label: 'Revenue Growth', pct: 78 }, { label: 'User Acquisition', pct: 54 }, { label: 'Product Velocity', pct: 92 }, { label: 'NPS Score', pct: 67 }].map(({ label, pct }) => (
                  <div key={label} className="dvc-okr-row">
                    <span className="dvc-okr-label">{label}</span>
                    <div className="dvc-okr-track">
                      <div className="dvc-okr-fill" style={{ '--pct': `${pct}%`, '--delay': `${Math.random() * 0.5}s` }} />
                    </div>
                    <span className="dvc-okr-pct">{pct}%</span>
                  </div>
                ))}
              </div>
              {/* Floating idea cards */}
              <div className="dvc-ideas">
                {['AI Routing ✦', 'Mobile v3 ✦', 'Analytics ✦'].map((t, i) => (
                  <div key={t} className="dvc-idea-chip" style={{ '--delay': `${i * 0.6}s` }}>{t}</div>
                ))}
              </div>
              {/* Stats mini */}
              <div className="dvc-di-stats">
                {[{ n: '142', l: 'Ideas' }, { n: '28', l: 'Active' }, { n: '3.2x', l: 'Velocity' }].map(({ n, l }) => (
                  <div key={l} className="dvc-di-stat">
                    <div className="dvc-di-n">{n}</div>
                    <div className="dvc-di-l">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Play overlay */}
      <div className="dv-play-overlay">
        <div className="dv-play-btn">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M5 3l11 6-11 6V3z" fill="currentColor" />
          </svg>
          Watch Demo
        </div>
        <span className="dv-duration">{isSC ? '3:42' : '4:18'}</span>
      </div>

      {/* Progress bar */}
      <div className="dv-progress">
        <div className={`dv-progress-fill dv-pf-${variant}`} />
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   PLACEHOLDER: Blog Image
═══════════════════════════════════════ */
function BlogImg({ index }) {
  const configs = [
    { gradient: 'linear-gradient(135deg, #1a0a2e 0%, #0a1628 100%)', pattern: '#7c3aed', label: 'Engineering' },
    { gradient: 'linear-gradient(135deg, #0a1628 0%, #071a12 100%)', pattern: '#06b6d4', label: 'Product' },
    { gradient: 'linear-gradient(135deg, #1a0f00 0%, #0a0015 100%)', pattern: '#f59e0b', label: 'Company' },
  ]
  const c = configs[index % configs.length]
  return (
    <div className="blog-img-placeholder" style={{ background: c.gradient }}>
      <svg width="100%" height="100%" viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`grid-${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={c.pattern} strokeWidth="0.3" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="200" height="110" fill={`url(#grid-${index})`} />
        <circle cx="160" cy="20" r="40" fill={c.pattern} opacity="0.08" />
        <circle cx="30" cy="90" r="25" fill={c.pattern} opacity="0.06" />
      </svg>
      <span className="blog-img-label" style={{ background: c.pattern + '25', color: c.pattern, borderColor: c.pattern + '40' }}>{c.label}</span>
    </div>
  )
}

/* ═══════════════════════════════════════
   PLACEHOLDER: Solution Industry Image
═══════════════════════════════════════ */
function IndustryImg({ icon, color, bg }) {
  return (
    <div className="industry-img" style={{ background: bg }}>
      <div className="industry-img-icon" style={{ color }}>{icon}</div>
      <svg width="100%" height="100%" viewBox="0 0 160 90" style={{ position: 'absolute', inset: 0 }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`pat-${icon}`} width="15" height="15" patternUnits="userSpaceOnUse">
            <circle cx="7.5" cy="7.5" r="0.8" fill={color} opacity="0.25" />
          </pattern>
        </defs>
        <rect width="160" height="90" fill={`url(#pat-${icon})`} />
      </svg>
    </div>
  )
}

/* ═══════════════════════════════════════
   PLACEHOLDER: Case Study Image
═══════════════════════════════════════ */
function CaseStudyImg() {
  return (
    <div className="case-img">
      <svg width="100%" height="100%" viewBox="0 0 340 160" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="csGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
          </linearGradient>
          <pattern id="csDots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="9" cy="9" r="0.9" fill="#06b6d4" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="340" height="160" fill="#071a28" />
        <rect width="340" height="160" fill="url(#csDots)" />
        <rect width="340" height="160" fill="url(#csGrad)" />
        {/* Stylized city skyline */}
        <rect x="20" y="80" width="18" height="80" rx="2" fill="#06b6d4" opacity="0.2" />
        <rect x="44" y="60" width="18" height="100" rx="2" fill="#06b6d4" opacity="0.25" />
        <rect x="68" y="50" width="24" height="110" rx="2" fill="#06b6d4" opacity="0.3" />
        <rect x="98" y="70" width="16" height="90" rx="2" fill="#06b6d4" opacity="0.2" />
        <rect x="120" y="40" width="20" height="120" rx="2" fill="#3b82f6" opacity="0.35" />
        <rect x="146" y="65" width="14" height="95" rx="2" fill="#06b6d4" opacity="0.2" />
        <rect x="168" y="55" width="22" height="105" rx="2" fill="#06b6d4" opacity="0.28" />
        {/* Data overlay lines */}
        <polyline points="0,110 40,90 80,95 120,70 160,75 200,55 240,60 280,45 340,50" fill="none" stroke="#06b6d4" strokeWidth="1.5" opacity="0.6" />
        <circle cx="120" cy="70" r="4" fill="#06b6d4" opacity="0.9" />
        <circle cx="200" cy="55" r="4" fill="#3b82f6" opacity="0.9" />
      </svg>
      <div className="case-img-badge">
        <span>📍 Pune, India</span>
        <span>↓ 40% Violations</span>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   PLACEHOLDER: Featured Resource Video
═══════════════════════════════════════ */
function ResourceVideo() {
  return (
    <div className="resource-video">
      <svg width="100%" height="100%" viewBox="0 0 280 158" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rvGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a0a2e" />
            <stop offset="100%" stopColor="#0d1117" />
          </linearGradient>
        </defs>
        <rect width="280" height="158" fill="url(#rvGrad)" />
        {/* Play icon bg */}
        <circle cx="140" cy="79" r="28" fill="rgba(124,58,237,0.2)" stroke="rgba(124,58,237,0.5)" strokeWidth="1" />
        <circle cx="140" cy="79" r="18" fill="rgba(124,58,237,0.4)" />
        <path d="M133 71 L133 87 L150 79 Z" fill="white" opacity="0.95" />
        {/* Waveform */}
        {[10, 16, 12, 22, 18, 8, 20, 14, 24, 10, 18, 14, 20, 12, 8].map((h, i) => (
          <rect key={i} x={20 + i * 16} y={148 - h} width="8" height={h} rx="2" fill="rgba(124,58,237,0.5)" />
        ))}
      </svg>
      <div className="rv-badge">
        <svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M4.5 3.5l4 2.5-4 2.5V3.5z" fill="currentColor" /></svg>
        8 min watch
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   PLACEHOLDER: Company Culture Photo
═══════════════════════════════════════ */
function TeamPhoto() {
  const colors = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b', '#22c55e', '#3b82f6']
  const initials = ['AK', 'PM', 'RS', 'SP', 'VN', 'MR']
  return (
    <div className="team-photo">
      <svg width="100%" height="100%" viewBox="0 0 280 140" preserveAspectRatio="xMidYMid slice">
        <rect width="280" height="140" fill="#0a0015" />
        <defs>
          <pattern id="tp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(124,58,237,0.15)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="280" height="140" fill="url(#tp-grid)" />
        {/* Avatar circles */}
        {initials.map((init, i) => {
          const x = 40 + i * 40
          const y = 60 + (i % 2 === 0 ? -10 : 10)
          return (
            <g key={init}>
              <circle cx={x} cy={y} r="22" fill={colors[i]} opacity="0.85" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="9" fontWeight="bold" fill="white" fontFamily="system-ui">{init}</text>
              <circle cx={x} cy={y} r="22" fill="none" stroke={colors[i]} strokeWidth="2" opacity="0.3" />
              <circle cx={x + 14} cy={y - 14} r="4" fill="#22c55e" stroke="#0a0015" strokeWidth="1.5" />
            </g>
          )
        })}
        {/* Tag line */}
        <rect x="80" y="108" width="120" height="20" rx="10" fill="rgba(124,58,237,0.15)" stroke="rgba(124,58,237,0.3)" strokeWidth="0.8" />
        <text x="140" y="121" textAnchor="middle" fontSize="8" fill="#a78bfa" fontFamily="system-ui" fontWeight="600">Pune · Noida · Mumbai 🇮🇳</text>
      </svg>
    </div>
  )
}

/* ═══════════════════════════════════════
   MENU SECTIONS
═══════════════════════════════════════ */
const menuMeta = {
  products: { label: 'Our Products', sub: 'GPS fleet tracking, vehicle compliance, and hardware solutions for India\'s transport ecosystem' },
  solutions: { label: 'Solutions', sub: 'From fuel tankers to government vehicles — transport solutions for every industry' },
  resources: { label: 'Resources', sub: 'Technical guides, device docs, and insights on GPS tracking and fleet management' },
  company: { label: 'Company', sub: 'MAAVIN & Technoton Sensors — building transport technology since 2011' },
}

function ProductsMenu({ onClose }) {
  return (
    <div className="mm-layout mm-products">
      {/* Product video cards */}
      <div className="mm-product-cards">
        {[
          {
            to: '/smartchallan', variant: 'sc', name: 'SmartChallan',
            badge: '📋 Vehicle Compliance', badgeCls: 'sc',
            desc: 'Track insurance, RC, PUC & fitness certificate expiry for any vehicle. Check and settle pending challans online without visiting an RTO.',
            tags: ['Insurance Alerts', 'PUC Tracking', 'Challan Lookup', 'Online Payment'],
            url: 'smartchallan.com',
          },
          {
            to: '/driveinnovate', variant: 'di', name: 'DriveInnovate',
            badge: '🛰 Fleet Management', badgeCls: 'di',
            desc: 'Real-time GPS tracking, fuel monitoring, engine on/off alerts, location playback and trip reports. Supports GT06, FMB920, FMB125 devices.',
            tags: ['Live GPS', 'Fuel Monitoring', 'GT06 / FMB920', 'AIS VLTD'],
            url: 'driveinnovate.in',
          },
        ].map(({ to, variant, name, badge, badgeCls, desc, tags, url }) => (
          <Link key={to} to={to} className="mm-pcard" onClick={onClose}>
            <DemoVideo variant={variant} />
            <div className="mm-pcard-info">
              <span className={`mm-badge ${badgeCls}`}>{badge}</span>
              <h3>{name}</h3>
              <p>{desc}</p>
              <div className="mm-tags">{tags.map(t => <span key={t}>{t}</span>)}</div>
              <div className="mm-pcard-footer">
                <span className="mm-pcard-url">↗ {url}</span>
                <span className="mm-pcard-cta">Explore →</span>
              </div>
            </div>
          </Link>
        ))}

        {/* Right sidebar */}
        <div className="mm-sidebar">
          <div className="mm-sidebar-section">
            <div className="mm-sidebar-title">Hardware</div>
            {[
              { href: 'https://technoton.co.in', icon: '🔧', label: 'Technoton Sensors', sub: 'GPS & fuel hardware' },
              { to: '/driveinnovate', icon: '📡', label: 'GT06 / FMB920', sub: 'Supported devices' },
              { to: '/contact', icon: '🎯', label: 'Request Demo', sub: 'Live walkthrough' },
              { to: '/pricing', icon: '💎', label: 'Pricing', sub: 'Flexible plans' },
            ].map(({ to, href, icon, label, sub }) => {
              const El = to ? Link : 'a'
              return (
                <El key={label} to={to} href={href} className="mm-sidebar-link" onClick={onClose}>
                  <span className="mm-sidebar-icon">{icon}</span>
                  <span>
                    <span className="mm-sidebar-label">{label}</span>
                    <span className="mm-sidebar-sub">{sub}</span>
                  </span>
                </El>
              )
            })}
          </div>
          <div className="mm-trust-row">
            {['21,000+ Vehicles', '250+ Clients', '4 Countries', '🇮🇳 Made in India'].map(t => (
              <span key={t} className="mm-trust-chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SolutionsMenu({ onClose }) {
  const industries = [
    { icon: '🚛', label: 'Logistics & Freight', sub: 'Trucks, tankers & couriers', color: '#06b6d4', bg: 'linear-gradient(135deg,#071a28,#0a0f2e)' },
    { icon: '🏛', label: 'Government Vehicles', sub: 'AIS VLTD compliance', color: '#7c3aed', bg: 'linear-gradient(135deg,#1a0a2e,#0d1117)' },
    { icon: '🏗️', label: 'Construction', sub: 'Heavy equipment tracking', color: '#f59e0b', bg: 'linear-gradient(135deg,#1a0f00,#0d0800)' },
    { icon: '🚌', label: 'Passenger Transport', sub: 'Buses, cabs & school vans', color: '#3b82f6', bg: 'linear-gradient(135deg,#0a1628,#071a28)' },
    { icon: '⛽', label: 'Fuel & Tanker', sub: 'Fuel theft prevention', color: '#10b981', bg: 'linear-gradient(135deg,#071a12,#020d08)' },
    { icon: '🏭', label: 'Manufacturing', sub: 'Plant vehicle management', color: '#ec4899', bg: 'linear-gradient(135deg,#1a0015,#0d0010)' },
  ]
  return (
    <div className="mm-layout mm-solutions">
      <div className="mm-sol-grid">
        {industries.map(({ icon, label, sub, color, bg }) => (
          <Link key={label} to="/solutions" className="mm-sol-card" onClick={onClose}>
            <IndustryImg icon={icon} color={color} bg={bg} />
            <div className="mm-sol-info">
              <span className="mm-sol-label" style={{ color }}>{label}</span>
              <span className="mm-sol-sub">{sub}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Case study + hardware devices */}
      <div className="mm-case-study">
        <div className="mm-sidebar-title">Featured Case Study</div>
        <Link to="/solutions" className="mm-case-card" onClick={onClose}>
          <CaseStudyImg />
          <div className="mm-case-info">
            <span className="mm-badge sc">🏆 Fleet Success Story</span>
            <h4>How Ultratech Cement Cut Fuel Loss by 30% with DriveInnovate + FMB920</h4>
            <p>500+ tankers equipped with FMB920 GPS-fuel devices. Real-time theft detection across 4 states.</p>
            <div className="mm-case-stats">
              <div><span className="mm-case-n">30%</span><span className="mm-case-l">Fuel Saved</span></div>
              <div><span className="mm-case-n">500+</span><span className="mm-case-l">Vehicles</span></div>
              <div><span className="mm-case-n">4</span><span className="mm-case-l">States</span></div>
            </div>
            <span className="mm-pcard-cta">Read Case Study →</span>
          </div>
        </Link>

        <div className="mm-sidebar-title" style={{ marginTop: '20px' }}>Supported Devices</div>
        {[
          { tag: 'GT06', desc: 'Basic GPS tracker' },
          { tag: 'FMB920', desc: 'GPS + fuel (CAN)' },
          { tag: 'FMB125', desc: 'GPS + fuel sensor' },
          { tag: 'AIS VLTD', desc: 'Govt. mandate' },
        ].map(({ tag, desc }) => (
          <Link key={tag} to="/driveinnovate" className="mm-sidebar-link" onClick={onClose}>
            <span className="mm-sidebar-icon" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3b82f6' }}>{tag}</span>
            <span>
              <span className="mm-sidebar-label">{tag}</span>
              <span className="mm-sidebar-sub">{desc}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function ResourcesMenu({ onClose }) {
  const articles = [
    { title: 'GT06 vs FMB920: Which GPS Device is Right for Your Fleet?', tag: 'Hardware', readTime: '6 min', index: 0 },
    { title: 'How to Detect Fuel Theft in Real Time Using FMB125 Sensors', tag: 'Engineering', readTime: '5 min', index: 1 },
    { title: 'AIS VLTD Compliance: What Every Fleet Owner Must Know in 2025', tag: 'Insights', readTime: '8 min', index: 2 },
  ]
  return (
    <div className="mm-layout mm-resources">
      <div className="mm-res-left">
        <div className="mm-sidebar-title">Latest Articles</div>
        <div className="mm-articles">
          {articles.map(({ title, tag, readTime, index }) => (
            <Link key={title} to="/blog" className="mm-article-card" onClick={onClose}>
              <BlogImg index={index} />
              <div className="mm-article-info">
                <span className="mm-article-tag">{tag}</span>
                <h4>{title}</h4>
                <span className="mm-article-meta">↳ {readTime} read</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mm-res-right">
        {/* Featured video */}
        <div className="mm-sidebar-title">Featured Video</div>
        <Link to="/contact" className="mm-res-video-wrap" onClick={onClose}>
          <ResourceVideo />
          <div className="mm-res-video-meta">
            <span className="mm-badge di">▶ Product Demo</span>
            <p>DriveInnovate: Live GPS Tracking & Fuel Monitoring Walkthrough</p>
          </div>
        </Link>

        {/* Quick links */}
        <div className="mm-sidebar-title" style={{ marginTop: '20px' }}>Quick Access</div>
        <div className="mm-quick-links">
          {[
            { icon: '📡', label: 'Device Setup Guides', to: '/blog' },
            { icon: '⛽', label: 'Fuel Sensor Docs', to: '/blog' },
            { icon: '🗺️', label: 'GPS Protocol Reference', to: '/blog' },
            { icon: '📞', label: 'Technical Support', to: '/contact' },
          ].map(({ icon, label, to }) => (
            <Link key={label} to={to} className="mm-quick-link" onClick={onClose}>
              <span>{icon}</span>{label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function CompanyMenu({ onClose }) {
  return (
    <div className="mm-layout mm-company">
      <div className="mm-company-links">
        {[
          { to: '/about', icon: '◈', label: 'About MAAVIN', desc: 'Our story, mission, and the values driving us forward.', color: '#7c3aed' },
          { to: '/careers', icon: '🚀', label: 'Careers', desc: 'Join our team and help build India\'s future.', color: '#06b6d4', badge: 'We\'re Hiring' },
          { to: '/blog', icon: '✍', label: 'Blog & Insights', desc: 'Deep dives, product news, and engineering culture.', color: '#f59e0b' },
          { to: '/contact', icon: '🤝', label: 'Partners', desc: 'Explore integration and reseller partnerships.', color: '#10b981' },
          { to: '/contact', icon: '📰', label: 'Press & Media', desc: 'Media kit, logos, press releases and brand assets.', color: '#ec4899' },
          { to: '/contact', icon: '📍', label: 'Offices', desc: 'Pune HQ · Mumbai · Delhi NCR', color: '#3b82f6' },
        ].map(({ to, icon, label, desc, color, badge }) => (
          <Link key={label} to={to} className="mm-company-card" onClick={onClose}>
            <span className="mm-company-icon" style={{ background: color + '18', color }}>{icon}</span>
            <div>
              <div className="mm-company-label">
                {label}
                {badge && <span className="mm-hiring-badge">{badge}</span>}
              </div>
              <div className="mm-company-desc">{desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Team + culture */}
      <div className="mm-company-right">
        <div className="mm-sidebar-title">Meet the Team</div>
        <TeamPhoto />
        <div className="mm-company-stats">
          {[{ n: '21K+', l: 'Vehicles Tracked' }, { n: '14+', l: 'Years' }, { n: '3', l: 'Products' }].map(({ n, l }) => (
            <div key={l} className="mm-co-stat">
              <span className="mm-co-n gradient-text">{n}</span>
              <span className="mm-co-l">{l}</span>
            </div>
          ))}
        </div>
        <Link to="/careers" className="mm-company-cta" onClick={onClose}>
          View Open Positions →
        </Link>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   ROOT MEGA MENU
═══════════════════════════════════════ */
const contentMap = {
  products: ProductsMenu,
  solutions: SolutionsMenu,
  resources: ResourcesMenu,
  company: CompanyMenu,
}

export default function MegaMenu({ type, onClose }) {
  const Content = contentMap[type]
  if (!Content) return null
  const meta = menuMeta[type]

  return (
    <motion.div
      className="mega-menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mega-inner">
        <div className="mm-header">
          <div>
            <span className="section-label">{meta.label}</span>
            <p className="mm-header-sub">{meta.sub}</p>
          </div>
          <button className="mm-close" onClick={onClose} aria-label="Close menu">✕</button>
        </div>
        <Content onClose={onClose} />
      </div>
    </motion.div>
  )
}
