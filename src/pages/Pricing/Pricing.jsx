import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from '../../components/ScrollReveal/ScrollReveal'
import './Pricing.css'

const products = {
  smartchallan: {
    name: 'SmartChallan',
    color: '#06b6d4',
    plans: [
      { name: 'Starter', price: { monthly: '₹14,999', annual: '₹11,999' }, per: '/month', desc: 'For small municipal zones', features: ['Up to 25 cameras', '500 challans/day', 'Basic dashboard', 'E-payment gateway', 'Email support'], cta: 'Get Started', highlight: false },
      { name: 'City', price: { monthly: '₹49,999', annual: '₹39,999' }, per: '/month', desc: 'For full city deployments', features: ['Unlimited cameras', 'Unlimited challans', 'AI violation detection', 'Court management', 'Live analytics', 'Priority support', 'VAHAN integration'], cta: 'Start Free Trial', highlight: true, badge: 'Most Popular' },
      { name: 'Enterprise', price: { monthly: 'Custom', annual: 'Custom' }, per: '', desc: 'For state-level projects', features: ['Multi-city management', 'Custom AI models', 'White-labelling', 'Dedicated infra', 'SLA guarantee', '24/7 support', 'On-site training'], cta: 'Contact Sales', highlight: false },
    ]
  },
  driveinnovate: {
    name: 'DriveInnovate',
    color: '#7c3aed',
    plans: [
      { name: 'Startup', price: { monthly: '₹4,999', annual: '₹3,999' }, per: '/month', desc: 'For growing teams', features: ['Up to 25 users', '100 ideas/month', 'Basic OKR tracking', 'Sprint boards', 'Email support'], cta: 'Get Started', highlight: false },
      { name: 'Growth', price: { monthly: '₹14,999', annual: '₹11,999' }, per: '/month', desc: 'For scaling organizations', features: ['Up to 100 users', 'Unlimited ideas', 'Full OKR suite', 'Analytics dashboard', 'AI recommendations', 'Jira & Slack integration', 'Priority support'], cta: 'Start Free Trial', highlight: true, badge: 'Most Popular' },
      { name: 'Enterprise', price: { monthly: 'Custom', annual: 'Custom' }, per: '', desc: 'For large enterprises', features: ['Unlimited users', 'Custom workflows', 'Advanced AI', 'SSO & SAML', 'Dedicated manager', 'Custom integrations', 'SLA guarantee'], cta: 'Contact Sales', highlight: false },
    ]
  }
}

const faq = [
  { q: 'Is there a free trial?', a: 'Yes! Both SmartChallan and DriveInnovate offer a 14-day free trial with full feature access. No credit card required.' },
  { q: 'Can I switch plans later?', a: 'Absolutely. You can upgrade or downgrade your plan at any time. Billing is prorated automatically.' },
  { q: 'Do you offer custom enterprise pricing?', a: 'Yes. For large deployments or state-level projects, we offer custom pricing with dedicated support and SLA guarantees.' },
  { q: 'Is my data secure?', a: 'All data is encrypted at rest and in transit. We are ISO 27001 certified and compliant with Indian data protection norms.' },
  { q: 'Can I deploy on-premise?', a: 'Enterprise plans support on-premise and private cloud deployments. Contact our sales team for details.' },
]

export default function Pricing() {
  const [activeProduct, setActiveProduct] = useState('smartchallan')
  const [billing, setBilling] = useState('monthly')
  const product = products[activeProduct]

  return (
    <div className="pricing-page">
      {/* Hero */}
      <section className="pricing-hero">
        <div className="pricing-hero-bg" />
        <div className="container">
          <motion.div className="pricing-hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Pricing</span>
            <h1>Simple, Transparent <span className="gradient-text">Pricing</span></h1>
            <p>No hidden fees. No lock-in. Start free and scale as you grow.</p>
          </motion.div>
        </div>
      </section>

      {/* Product selector + billing toggle */}
      <div className="pricing-controls">
        <div className="container pricing-controls-inner">
          <div className="product-tabs">
            {Object.entries(products).map(([key, p]) => (
              <button
                key={key}
                className={`product-tab ${activeProduct === key ? 'active' : ''}`}
                onClick={() => setActiveProduct(key)}
                style={{ '--tab-color': p.color }}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="billing-toggle">
            <button className={billing === 'monthly' ? 'active' : ''} onClick={() => setBilling('monthly')}>Monthly</button>
            <button className={billing === 'annual' ? 'active' : ''} onClick={() => setBilling('annual')}>
              Annual <span className="save-badge">Save 20%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Plans */}
      <section className="section">
        <div className="container">
          <div className="plans-grid">
            {product.plans.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 80} direction="scale">
                <div className={`plan-card glass-card ${plan.highlight ? 'plan-highlighted' : ''}`}
                  style={{ '--plan-color': product.color }}>
                  {plan.badge && <div className="plan-badge">{plan.badge}</div>}
                  <div className="plan-header">
                    <h3>{plan.name}</h3>
                    <p>{plan.desc}</p>
                  </div>
                  <div className="plan-price">
                    <span className="plan-price-val">{plan.price[billing]}</span>
                    <span className="plan-price-per">{plan.per}</span>
                  </div>
                  <ul className="plan-features">
                    {plan.features.map(f => (
                      <li key={f}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <circle cx="7" cy="7" r="6" fill="var(--plan-color)" fillOpacity="0.15" />
                          <path d="M4 7l2 2 4-4" stroke="var(--plan-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={plan.highlight ? 'btn-primary' : 'btn-secondary'}>
                    {plan.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section pricing-faq">
        <div className="container">
          <ScrollReveal>
            <div className="section-header center">
              <span className="section-label">FAQ</span>
              <h2 className="section-title">Common <span className="gradient-text">Questions</span></h2>
            </div>
          </ScrollReveal>
          <div className="faq-grid">
            {faq.map(({ q, a }, i) => (
              <ScrollReveal key={q} delay={i * 60}>
                <div className="faq-card glass-card">
                  <h4>{q}</h4>
                  <p>{a}</p>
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
            <div className="pricing-cta glass-card">
              <h2>Not sure which plan? <span className="gradient-text">Talk to us.</span></h2>
              <p>Our team will help you find the right fit for your organization and budget.</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn-primary">Schedule a Call</Link>
                <Link to="/solutions" className="btn-secondary">Browse Solutions</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
