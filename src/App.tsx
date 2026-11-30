import { useState } from 'react'
import CaseExplorer from './CaseExplorer'
import Insights from './Insights'
import { feedbackCases, type FeedbackCase } from './cases'
import { useLanguage, type Copy } from './i18n'
import './App.css'

type NavItem = 'overview' | 'cases' | 'insights'

const metricDefinitions: {
  key: 'totalFeedback' | 'mainConcerns' | 'unresolvedConcerns' | 'casesWithEvidence'
  hint:
    | 'totalFeedbackHint'
    | 'mainConcernsHint'
    | 'unresolvedConcernsHint'
    | 'casesWithEvidenceHint'
  value: (items: FeedbackCase[]) => number
}[] = [
  { key: 'totalFeedback', hint: 'totalFeedbackHint', value: (items) => items.length },
  {
    key: 'mainConcerns',
    hint: 'mainConcernsHint',
    value: (items) => items.filter((item) => item.mainConcern.trim().length > 0).length,
  },
  {
    key: 'unresolvedConcerns',
    hint: 'unresolvedConcernsHint',
    value: (items) => items.filter((item) => item.resolutionStatus === 'Unresolved').length,
  },
  {
    key: 'casesWithEvidence',
    hint: 'casesWithEvidenceHint',
    value: (items) => items.filter(hasValidEvidence).length,
  },
]

function hasValidEvidence(item: FeedbackCase) {
  const quote = item.evidenceQuote.trim()
  return quote.length > 0 && item.originalFeedback.includes(quote)
}

function concernTypeLabel(type: string, copy: Copy) {
  if (type === 'Uncertainty') return copy.uncertainty
  if (type === 'Communication Barrier') return copy.communicationBarrier
  if (type === 'Caregiver Worry / Anxiety') return copy.caregiverWorry
  return type
}

function concernTypeDistribution(items: FeedbackCase[]) {
  const counts = new Map<string, number>()
  for (const item of items) {
    const type = item.concernType.trim()
    if (!type) continue
    counts.set(type, (counts.get(type) ?? 0) + 1)
  }
  const total = [...counts.values()].reduce((sum, count) => sum + count, 0)
  return [...counts.entries()]
    .map(([type, count]) => ({
      type,
      count,
      percent: total === 0 ? 0 : Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type))
}

function App() {
  const [activeNav, setActiveNav] = useState<NavItem>('overview')
  const [caseRequest, setCaseRequest] = useState<{ id: string; nonce: number } | null>(null)
  const { language, setLanguage, copy } = useLanguage()

  function openCase(id: string) {
    setCaseRequest({ id, nonce: Date.now() })
    setActiveNav('cases')
  }
  const concernTypes = concernTypeDistribution(feedbackCases)
  const recentCases = [...feedbackCases].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 4)

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            CL
          </div>
          <div>
            <p className="brand-name">ConcernLens</p>
            <p className="brand-tagline">{copy.tagline}</p>
          </div>
        </div>

        <nav className="nav" aria-label={copy.navLabel}>
          <button
            type="button"
            className={activeNav === 'overview' ? 'nav-item is-active' : 'nav-item'}
            onClick={() => setActiveNav('overview')}
          >
            {copy.overview}
          </button>
          <button
            type="button"
            className={activeNav === 'cases' ? 'nav-item is-active' : 'nav-item'}
            onClick={() => setActiveNav('cases')}
          >
            {copy.cases}
          </button>
          <button
            type="button"
            className={activeNav === 'insights' ? 'nav-item is-active' : 'nav-item'}
            onClick={() => setActiveNav('insights')}
          >
            {copy.insights}
          </button>
        </nav>

        <p className="sidebar-note">{copy.sidebarNote}</p>
      </aside>

      <main className="main">
        <div className="main-toolbar">
          <div className="demo-banner">{copy.demoBanner}</div>
          <div className="lang-switch" role="group" aria-label={copy.language}>
            <button
              type="button"
              className={language === 'en' ? 'is-active' : undefined}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
            <span className="lang-switch-divider" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className={language === 'zh' ? 'is-active' : undefined}
              aria-pressed={language === 'zh'}
              onClick={() => setLanguage('zh')}
            >
              中文
            </button>
          </div>
        </div>

        {activeNav === 'overview' ? (
          <>
            <header className="page-header">
              <div>
                <p className="eyebrow">{copy.researchWorkspace}</p>
                <h1>{copy.overviewTitle}</h1>
                <p className="page-subtitle">{copy.overviewSubtitle}</p>
              </div>
              <span className="demo-badge">{copy.demoBadge}</span>
            </header>

            <section className="metrics" aria-label={copy.metricsLabel}>
              {metricDefinitions.map((metric) => (
                <article className="card metric-card" key={metric.key}>
                  <p className="metric-label">{copy[metric.key]}</p>
                  <p className="metric-value">{metric.value(feedbackCases)}</p>
                  <p className="metric-hint">{copy[metric.hint]}</p>
                </article>
              ))}
            </section>

            <section className="content-grid">
              <article className="card">
                <div className="card-heading">
                  <div>
                    <h2>{copy.distributionTitle}</h2>
                    <p className="card-caption">
                      {copy.distributionCaption(feedbackCases.length)}
                    </p>
                  </div>
                  <span className="pill">{copy.quarterDemo}</span>
                </div>

                <ul className="bar-chart">
                  {concernTypes.map((item) => (
                    <li key={item.type}>
                      <div className="bar-meta">
                        <span>{concernTypeLabel(item.type, copy)}</span>
                        <span>
                          {item.count} · {item.percent}%
                        </span>
                      </div>
                      <div
                        className="bar-track"
                        role="img"
                        aria-label={copy.percent(concernTypeLabel(item.type, copy), item.percent)}
                      >
                        <div
                          className="bar-fill"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="card recent-card">
                <div className="card-heading">
                  <div>
                    <h2>{copy.recentFeedback}</h2>
                    <p className="card-caption">{copy.recentFeedbackCaption}</p>
                  </div>
                  <span className="pill">{copy.synthetic}</span>
                </div>

                <ul className="feedback-list">
                  {recentCases.map((item) => (
                    <li className="feedback-item" key={item.id}>
                      <div className="feedback-top">
                        <div>
                          <p className="feedback-account">{item.title}</p>
                          <p className="feedback-meta">
                            {item.id} · {item.sourceChannel}
                          </p>
                        </div>
                        <span className="type-chip">{concernTypeLabel(item.concernType, copy)}</span>
                      </div>
                      <p className="feedback-quote">“{item.evidenceQuote}”</p>
                    </li>
                  ))}
                </ul>
              </article>
            </section>
          </>
        ) : activeNav === 'cases' ? (
          <>
            <header className="page-header">
              <div>
                <p className="eyebrow">{copy.caseExplorer}</p>
                <h1>{copy.casesTitle}</h1>
                <p className="page-subtitle">{copy.casesSubtitle}</p>
              </div>
              <span className="demo-badge">{copy.demoBadge}</span>
            </header>
            <CaseExplorer focusRequest={caseRequest} />
          </>
        ) : (
          <Insights onOpenCase={openCase} />
        )}
      </main>
    </div>
  )
}

export default App
