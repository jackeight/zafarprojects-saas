import { useState } from 'react'
import {
  generateBlog,
  generateProposal,
  generateSocialHooks,
  generateViralTitlePack,
  generateYouTubeDescription,
} from '../lib/mockApi'

const HISTORY_STORAGE_KEY = 'zafarprojects-saas-history'

function loadHistory() {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem(HISTORY_STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function saveHistoryEntry(entry) {
  const history = loadHistory()
  const nextHistory = [entry, ...history].slice(0, 100)
  window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextHistory))
}

function OutputCard({ title, content, actions }) {
  return (
    <div className="output-card">
      <div className="output-head">
        <h4>{title}</h4>
        <div className="output-actions">
          <button className="ghost-btn" onClick={() => navigator.clipboard.writeText(String(content || ''))} type="button">
            Copy
          </button>
          {actions}
        </div>
      </div>
      <pre>{content}</pre>
    </div>
  )
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export function YoutubeTool() {
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastPayload, setLastPayload] = useState(null)

  async function runGenerate(payload) {
    setError('')
    setLoading(true)
    try {
      const result = await generateYouTubeDescription(payload)
      setOutput(result)
      setLastPayload(payload)
    } catch (err) {
      setError(err.message || 'Failed to generate description.')
    } finally {
      setLoading(false)
    }
  }

  async function onSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    await runGenerate({
      videoTitle: data.get('videoTitle'),
      keyword: data.get('keyword'),
      tone: data.get('tone'),
      includeTimestamps: data.get('timestamps') === 'on',
      includeHashtags: data.get('hashtags') === 'on',
    })
  }

  return (
    <section className="tool-panel glass-card">
      <h3>YouTube Description Generator</h3>
      <form className="form-grid" onSubmit={onSubmit}>
        <label className="field-label">Video Title</label>
        <input aria-label="Video Title" className="input" name="videoTitle" placeholder="Video Title" required />
        <label className="field-label">Target Keyword</label>
        <input aria-label="Target Keyword" className="input" name="keyword" placeholder="Target Keyword" required />
        <label className="field-label">Tone</label>
        <select aria-label="Tone" className="input" name="tone">
          <option>Professional</option>
          <option>Casual</option>
          <option>Bold</option>
        </select>
        <label className="toggle">
          <input type="checkbox" name="timestamps" />
          <span className="toggle-track">
            <span className="toggle-thumb"></span>
          </span>
          <span>Include timestamps?</span>
        </label>
        <label className="toggle">
          <input type="checkbox" name="hashtags" />
          <span className="toggle-track">
            <span className="toggle-thumb"></span>
          </span>
          <span>Include hashtags?</span>
        </label>
        <button className="primary-btn" disabled={loading} type="submit">
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>
      {error ? <p className="form-error">{error}</p> : null}
      <OutputCard
        title="Generated Description"
        content={output || 'No output yet.'}
        actions={
          <>
            <button
              className="ghost-btn"
              disabled={!lastPayload || loading}
              onClick={() => runGenerate(lastPayload)}
              type="button"
            >
              Regenerate
            </button>
            <button
              className="ghost-btn"
              disabled={!output || loading}
              onClick={() => {
                if (!output) return
                saveHistoryEntry({
                  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                  tool: 'youtube',
                  title: 'YouTube description',
                  summary: lastPayload?.videoTitle || 'Generated description',
                  content: output,
                  payload: lastPayload,
                  createdAt: new Date().toISOString(),
                })
              }}
              type="button"
            >
              Save
            </button>
          </>
        }
      />
    </section>
  )
}

export function BlogTool() {
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastPayload, setLastPayload] = useState(null)

  function exportAsMarkdown() {
    const blob = new Blob([output], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'zafarprojects-blog-output.md'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="tool-panel glass-card">
      <h3>Blog Generator</h3>
      <form
        className="form-grid"
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setError('')
          setLoading(true)
          try {
            const payload = {
              topic: data.get('topic'),
              keyword: data.get('keyword'),
              wordCount: data.get('wordCount'),
              tone: data.get('tone'),
            }
            setOutput(await generateBlog(payload))
            setLastPayload(payload)
          } catch (err) {
            setError(err.message || 'Failed to generate blog.')
          } finally {
            setLoading(false)
          }
        }}
      >
        <label className="field-label">Blog Topic</label>
        <input aria-label="Blog Topic" className="input" name="topic" placeholder="Blog topic" required />
        <label className="field-label">Target Keyword</label>
        <input aria-label="Target keyword" className="input" name="keyword" placeholder="Target keyword" required />
        <label className="field-label">Word Count</label>
        <select aria-label="Word count" className="input" name="wordCount">
          <option>800</option>
          <option>1200</option>
          <option>1800</option>
        </select>
        <label className="field-label">Tone</label>
        <select aria-label="Tone" className="input" name="tone">
          <option>Professional</option>
          <option>Conversational</option>
          <option>Authoritative</option>
        </select>
        <button className="primary-btn" disabled={loading} type="submit">
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>
      {error ? <p className="form-error">{error}</p> : null}
      <OutputCard
        title="SEO Optimized Article"
        content={output || 'No output yet.'}
        actions={
          <>
            <button className="ghost-btn" disabled={!output} onClick={exportAsMarkdown} type="button">
              Export
            </button>
            <button
              className="ghost-btn"
              disabled={!output}
              onClick={() => {
                if (!output) return
                saveHistoryEntry({
                  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                  tool: 'blog',
                  title: 'Blog article',
                  summary: lastPayload?.topic || 'Blog article',
                  content: output,
                  payload: lastPayload,
                  createdAt: new Date().toISOString(),
                })
              }}
              type="button"
            >
              Save
            </button>
          </>
        }
      />
    </section>
  )
}

export function TitleTool() {
  const [titles, setTitles] = useState([])
  const [thumbText, setThumbText] = useState('')
  const [trigger, setTrigger] = useState(6)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastPayload, setLastPayload] = useState(null)

  return (
    <section className="tool-panel glass-card">
      <h3>Viral Title Generator</h3>
      <form
        className="form-grid"
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setError('')
          setLoading(true)
          try {
            const payload = {
              topic: data.get('topic'),
              audience: data.get('audience'),
              trigger: data.get('trigger'),
            }
            const generated = await generateViralTitlePack(payload)
            setTitles(generated.titles)
            setThumbText(generated.thumbnailText || 'No suggestions yet.')
            setLastPayload(payload)
          } catch (err) {
            setError(err.message || 'Failed to generate viral titles.')
          } finally {
            setLoading(false)
          }
        }}
      >
        <label className="field-label">Topic</label>
        <input aria-label="Topic" className="input" name="topic" placeholder="Topic" required />
        <label className="field-label">Audience Type</label>
        <input aria-label="Audience type" className="input" name="audience" placeholder="Audience type" required />
        <label className="slider-label" htmlFor="trigger-range">
          Emotional trigger level: <span className="slider-value">{trigger}</span>
        </label>
        <input
          aria-label="Emotional trigger level"
          className="slider"
          id="trigger-range"
          name="trigger"
          type="range"
          min="1"
          max="10"
          value={trigger}
          onChange={(event) => setTrigger(Number(event.target.value))}
        />
        <button className="primary-btn" disabled={loading} type="submit">
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>
      {error ? <p className="form-error">{error}</p> : null}
      <OutputCard
        title="10 high CTR titles"
        content={titles.map((title, index) => `${index + 1}. ${title}`).join('\n') || 'No output yet.'}
        actions={
          <button
            className="ghost-btn"
            disabled={!titles.length}
            onClick={() => {
              if (!titles.length) return
              saveHistoryEntry({
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                tool: 'titles',
                title: 'Viral title pack',
                summary: lastPayload?.topic || 'Viral title pack',
                content: titles.map((title, index) => `${index + 1}. ${title}`).join('\n'),
                payload: lastPayload,
                createdAt: new Date().toISOString(),
              })
            }}
            type="button"
          >
            Save
          </button>
        }
      />
      <OutputCard title="Thumbnail text suggestions" content={thumbText || 'No suggestions yet.'} />
    </section>
  )
}

export function ProposalTool() {
  const [output, setOutput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function exportProposalBundle() {
    if (!output) return
    const content = `Professional proposal:\n${output.proposal}\n\nFollow-up message:\n${output.followUp}\n\nShort pitch version:\n${output.shortPitch}\n`
    downloadTextFile('zafarprojects-proposal-output.txt', content)
  }

  return (
    <section className="tool-panel glass-card">
      <h3>Freelance Proposal Generator</h3>
      <form
        className="form-grid"
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setError('')
          setLoading(true)
          try {
            setOutput(
              await generateProposal({
                projectType: data.get('projectType'),
                budget: data.get('budget'),
                platform: data.get('platform'),
                experience: data.get('experience'),
              }),
            )
          } catch (err) {
            setError(err.message || 'Failed to generate proposal.')
          } finally {
            setLoading(false)
          }
        }}
      >
        <label className="field-label">Project Type</label>
        <input aria-label="Project type" className="input" name="projectType" placeholder="Project type" required />
        <label className="field-label">Client Budget</label>
        <input aria-label="Client budget" className="input" name="budget" placeholder="Client Budget" required />
        <label className="field-label">Platform</label>
        <select aria-label="Platform" className="input" name="platform">
          <option>Fiverr</option>
          <option>Upwork</option>
          <option>Freelancer</option>
        </select>
        <label className="field-label">Experience Level</label>
        <select aria-label="Experience level" className="input" name="experience">
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
        </select>
        <button className="primary-btn" disabled={loading} type="submit">
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>
      {error ? <p className="form-error">{error}</p> : null}
      <OutputCard
        title="Professional proposal"
        content={output?.proposal || 'No output yet.'}
        actions={
          <button className="ghost-btn" disabled={!output} onClick={exportProposalBundle} type="button">
            Export
          </button>
        }
      />
      <OutputCard title="Follow-up message" content={output?.followUp || 'No output yet.'} />
      <OutputCard title="Short pitch version" content={output?.shortPitch || 'No output yet.'} />
    </section>
  )
}

export function HooksTool() {
  const [output, setOutput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function exportHooksBundle() {
    if (!output) return
    const content = `Hook:\n${output.hook}\n\nBody:\n${output.body}\n\nCTA:\n${output.cta}\n\nCarousel script option:\n${output.carousel}\n`
    downloadTextFile('zafarprojects-social-hooks-output.txt', content)
  }

  return (
    <section className="tool-panel glass-card">
      <h3>Social Hook Generator</h3>
      <form
        className="form-grid"
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setError('')
          setLoading(true)
          try {
            setOutput(
              await generateSocialHooks({
                platform: data.get('platform'),
                niche: data.get('niche'),
                goal: data.get('goal'),
              }),
            )
          } catch (err) {
            setError(err.message || 'Failed to generate social hooks.')
          } finally {
            setLoading(false)
          }
        }}
      >
        <label className="field-label">Platform</label>
        <select aria-label="Platform" className="input" name="platform">
          <option>Instagram</option>
          <option>LinkedIn</option>
          <option>TikTok</option>
        </select>
        <label className="field-label">Niche</label>
        <input aria-label="Niche" className="input" name="niche" placeholder="Niche" required />
        <label className="field-label">Content Goal</label>
        <input aria-label="Content goal" className="input" name="goal" placeholder="Content goal" required />
        <button className="primary-btn" disabled={loading} type="submit">
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>
      {error ? <p className="form-error">{error}</p> : null}
      <OutputCard
        title="Hook"
        content={output?.hook || 'No output yet.'}
        actions={
          <button className="ghost-btn" disabled={!output} onClick={exportHooksBundle} type="button">
            Export
          </button>
        }
      />
      <OutputCard title="Body" content={output?.body || 'No output yet.'} />
      <OutputCard title="CTA" content={output?.cta || 'No output yet.'} />
      <OutputCard title="Carousel script option" content={output?.carousel || 'No output yet.'} />
    </section>
  )
}
