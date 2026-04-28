import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { tools } from '../data/tools'
import { BlogTool, HooksTool, ProposalTool, TitleTool, YoutubeTool } from '../tools/ToolViews'

function PlaceholderCard({ title }) {
  return (
    <section className="tool-panel glass-card">
      <h3>{title}</h3>
      <p>This section is ready for backend integration and real data wiring.</p>
    </section>
  )
}

function DashboardOverview() {
  return (
    <section className="overview-grid">
      <article className="glass-card">
        <h3>Today Generated</h3>
        <p className="metric">42</p>
      </article>
      <article className="glass-card">
        <h3>Credits Remaining</h3>
        <p className="metric">1,280</p>
      </article>
      <article className="glass-card">
        <h3>Conversion Rate</h3>
        <p className="metric">7.4%</p>
      </article>
    </section>
  )
}

function HistoryPanel() {
  const [items, setItems] = useState(() => {
    if (typeof window === 'undefined') return []
    try {
      return JSON.parse(window.localStorage.getItem('zafarprojects-saas-history') || '[]')
    } catch {
      return []
    }
  })

  function refreshHistory() {
    if (typeof window === 'undefined') return
    try {
      setItems(JSON.parse(window.localStorage.getItem('zafarprojects-saas-history') || '[]'))
    } catch {
      setItems([])
    }
  }

  function clearHistory() {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem('zafarprojects-saas-history')
    setItems([])
  }

  function deleteEntry(id) {
    const next = items.filter((item) => item.id !== id)
    window.localStorage.setItem('zafarprojects-saas-history', JSON.stringify(next))
    setItems(next)
  }

  return (
    <section className="tool-panel glass-card">
      <div className="output-head">
        <h3>History</h3>
        <div className="output-actions">
          <button className="ghost-btn" onClick={refreshHistory} type="button">
            Refresh
          </button>
          <button className="ghost-btn" onClick={clearHistory} type="button">
            Clear all
          </button>
        </div>
      </div>
      {items.length === 0 ? (
        <p>No saved outputs yet. Generate content and tap Save to keep it here.</p>
      ) : (
        items.map((item) => (
          <div className="output-card" key={item.id}>
            <div className="output-head">
              <div>
                <h4>{item.title}</h4>
                <p className="muted">{item.tool} · {new Date(item.createdAt).toLocaleString()}</p>
              </div>
              <button className="ghost-btn" onClick={() => deleteEntry(item.id)} type="button">
                Delete
              </button>
            </div>
            <pre>{item.content}</pre>
          </div>
        ))
      )}
    </section>
  )
}

export default function DashboardPage() {
  const [active, setActive] = useState('dashboard')

  const content = useMemo(() => {
    if (active === 'dashboard') return <DashboardOverview />
    if (active === 'youtube') return <YoutubeTool />
    if (active === 'blog') return <BlogTool />
    if (active === 'titles') return <TitleTool />
    if (active === 'proposal') return <ProposalTool />
    if (active === 'hooks') return <HooksTool />
    if (active === 'history') return <HistoryPanel />
    if (active === 'billing') return <PlaceholderCard title="Billing" />
    if (active === 'settings') return <PlaceholderCard title="Settings" />
    return null
  }, [active])

  return (
    <div className="dashboard-page">
      <aside className="sidebar glass-card">
        <h2>ZAFARPROJECTS</h2>
        <nav>
          {tools.map((tool) => (
            <button
              className={`nav-item ${active === tool.id ? 'active' : ''}`}
              key={tool.id}
              onClick={() => setActive(tool.id)}
              type="button"
            >
              {tool.label}
            </button>
          ))}
        </nav>
        <Link className="ghost-btn" to="/">
          Back to Landing
        </Link>
      </aside>

      <main className="dashboard-main">
        <header className="topbar glass-card">
          <div>
            <p className="muted">Welcome back, Mona</p>
            <h3>{tools.find((tool) => tool.id === active)?.label || 'Dashboard'}</h3>
          </div>
          <div className="topbar-right">
            <span className="credits-pill">Credits: 1,280</span>
            <button className="primary-btn" type="button">
              Upgrade
            </button>
            <div className="profile-chip">MA</div>
          </div>
        </header>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {content}
        </motion.div>
      </main>
    </div>
  )
}
