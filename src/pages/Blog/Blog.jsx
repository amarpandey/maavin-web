import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import './Blog.css'

const posts = [
  { title: 'GT06 vs FMB920: Which GPS Device is Right for Your Fleet?', tag: 'Hardware', readTime: '6 min', date: 'Mar 12, 2025', color: '#06b6d4', excerpt: 'A deep dive into GT06 for basic tracking vs FMB920 for advanced fuel monitoring — choosing the right device for your use case.' },
  { title: 'How to Detect Fuel Theft in Real Time Using FMB125 Sensors', tag: 'Engineering', readTime: '5 min', date: 'Mar 5, 2025', color: '#7c3aed', excerpt: 'Step-by-step guide on configuring FMB125 fuel-level sensors and setting up theft alerts on DriveInnovate.' },
  { title: 'AIS VLTD Compliance: What Every Fleet Owner Must Know in 2025', tag: 'Insights', readTime: '8 min', date: 'Feb 28, 2025', color: '#f59e0b', excerpt: 'MoRTH\'s AIS 140 VLTD mandate explained — which vehicles need it, approved devices, and how to comply.' },
  { title: 'SmartChallan: Never Let Your Insurance Lapse Again', tag: 'Product', readTime: '4 min', date: 'Feb 20, 2025', color: '#ec4899', excerpt: 'How SmartChallan\'s multi-vehicle dashboard keeps fleet managers ahead of every document expiry with automated alerts.' },
  { title: 'Understanding GPS Protocols: GPRS, GT06 & Teltonika Compared', tag: 'Engineering', readTime: '7 min', date: 'Feb 15, 2025', color: '#3b82f6', excerpt: 'Technical comparison of GPS communication protocols used in GT06, FMB920, and FMB125 devices and how DriveInnovate parses them.' },
  { title: 'Introducing DriveInnovate Location Playback Feature', tag: 'Announcement', readTime: '3 min', date: 'Feb 10, 2025', color: '#10b981', excerpt: 'New: Replay any vehicle\'s complete route history with second-level granularity. Available now for all DriveInnovate plans.' },
]

const categories = ['All', 'Hardware', 'Engineering', 'Insights', 'Product', 'Announcement']

function PostCard({ post, large }) {
  const gradients = {
    '#06b6d4': 'linear-gradient(135deg, #071828 0%, #0d2640 100%)',
    '#7c3aed': 'linear-gradient(135deg, #1a0a2e 0%, #0d1117 100%)',
    '#f59e0b': 'linear-gradient(135deg, #1a0f00 0%, #2d1800 100%)',
    '#ec4899': 'linear-gradient(135deg, #1a0015 0%, #0d0010 100%)',
    '#3b82f6': 'linear-gradient(135deg, #0a1628 0%, #071a28 100%)',
    '#10b981': 'linear-gradient(135deg, #071a12 0%, #020d08 100%)',
  }
  return (
    <div className={`blog-card glass-card ${large ? 'large' : ''}`}>
      <div className="blog-card-img" style={{ background: gradients[post.color] || gradients['#7c3aed'] }}>
        <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`bp-${post.tag}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="12" r="0.9" fill={post.color} opacity="0.25" />
            </pattern>
          </defs>
          <rect width="400" height="200" fill={`url(#bp-${post.tag})`} />
          <circle cx="320" cy="40" r="60" fill={post.color} opacity="0.07" />
          <circle cx="60" cy="160" r="40" fill={post.color} opacity="0.05" />
        </svg>
        <div className="blog-card-tag" style={{ background: post.color + '22', color: post.color, borderColor: post.color + '40' }}>
          {post.tag}
        </div>
      </div>
      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime} read</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link to="/blog" className="blog-read-link" style={{ color: post.color }}>Read Article →</Link>
      </div>
    </div>
  )
}

export default function Blog() {
  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="blog-hero-bg" />
        <div className="container">
          <motion.div className="blog-hero-content"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Blog & Insights</span>
            <h1>Ideas That <span className="gradient-text">Matter</span></h1>
            <p>Engineering deep dives, product thinking, and insights from building software for India's future.</p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-categories">
            {categories.map(c => (
              <button key={c} className={`blog-cat-btn ${c === 'All' ? 'active' : ''}`}>{c}</button>
            ))}
          </div>
          <div className="blog-grid">
            {posts.map((post, i) => (
              <ScrollReveal key={post.title} delay={i * 60} direction="scale">
                <PostCard post={post} large={i === 0} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
