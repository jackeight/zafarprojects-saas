import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const features = [
  'YouTube Description Generator',
  'Blog Generator',
  'Viral Title Generator',
  'Freelance Proposal Generator',
  'Social Hook Generator',
]

const pricing = [
  { tier: 'Starter', price: '$19', note: 'Perfect for solo creators' },
  { tier: 'Pro', price: '$49', note: 'For growing teams and agencies' },
  { tier: 'Agency', price: '$99', note: 'Multi-client workflow and scaling' },
]

export default function LandingPage() {
  return (
    <div className="app-shell landing-page">
      <header className="landing-header">
        <h2>ZAFARPROJECTS</h2>
        <div>
          <Link className="ghost-btn" to="/login">
            Login
          </Link>
          <Link className="primary-btn" to="/signup">
            Get Started
          </Link>
        </div>
      </header>

      <section className="hero-section">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="gradient-text">
          AI Powered SaaS Content Engine
        </motion.p>
        <h1>Turn Ideas into Viral Content in Secons</h1>
        <p>Generate YouTube descriptions,blog posts and viral titles using AI</p>
        <div className="cta-group">
          <Link className="primary-btn" to="/signup">
            Get Started
          </Link>
          <Link className="ghost-btn" to="/dashboard">
            Try Demo
          </Link>
        </div>
      </section>

      <section className="section-grid">
        <h3>Features</h3>
        <div className="card-grid">
          {features.map((feature) => (
            <article className="glass-card" key={feature}>
              <h4>{feature}</h4>
              <p>Production-ready output and export friendly workflow.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid">
        <h3>Pricing</h3>
        <div className="card-grid three-cols">
          {pricing.map((plan) => (
            <article className="glass-card" key={plan.tier}>
              <h4>{plan.tier}</h4>
              <p className="price">{plan.price}/mo</p>
              <p>{plan.note}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="landing-footer">© {new Date().getFullYear()} ZAFARPROJECTS. All rights reserved.</footer>
    </div>
  )
}
