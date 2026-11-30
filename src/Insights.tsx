import { feedbackCases, type FeedbackCase } from './cases'
import { downloadCaseAnalysisCsv } from './exportCases'
import { useLanguage, type Copy } from './i18n'

const themes: {
  title: 'themeATitle' | 'themeBTitle' | 'themeCTitle'
  body: 'themeABody' | 'themeBBody' | 'themeCBody'
  opportunity: 'themeAOpportunity' | 'themeBOpportunity' | 'themeCOpportunity'
  caseIds: string[]
}[] = [
  {
    title: 'themeATitle',
    body: 'themeABody',
    opportunity: 'themeAOpportunity',
    caseIds: ['CL-2405', 'CL-2410', 'CL-2404'],
  },
  {
    title: 'themeBTitle',
    body: 'themeBBody',
    opportunity: 'themeBOpportunity',
    caseIds: ['CL-2408', 'CL-2409', 'CL-2411'],
  },
  {
    title: 'themeCTitle',
    body: 'themeCBody',
    opportunity: 'themeCOpportunity',
    caseIds: ['CL-2412'],
  },
]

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

function citedCase(id: string) {
  const item = feedbackCases.find((entry) => entry.id === id)
  if (!item) return null
  const quote = item.evidenceQuote.trim()
  return {
    item,
    quote,
    valid: quote.length > 0 && item.originalFeedback.includes(quote),
  }
}

export default function Insights({ onOpenCase }: { onOpenCase: (id: string) => void }) {
  const { copy } = useLanguage()
  const distribution = concernTypeDistribution(feedbackCases)
  const unknownCount = feedbackCases.filter((item) => item.resolutionStatus === 'Unknown').length
  const unresolvedCount = feedbackCases.filter(
    (item) => item.resolutionStatus === 'Unresolved',
  ).length

  return (
    <div className="insights-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">{copy.researchWorkspace}</p>
          <h1>{copy.insightsTitle}</h1>
          <p className="page-subtitle">{copy.insightsSubtitle}</p>
          <p className="disclaimer">{copy.illustrativeDisclaimer}</p>
        </div>
        <div className="insights-actions">
          <span className="demo-badge">{copy.illustrativeBadge}</span>
          <button type="button" className="export-csv" onClick={() => downloadCaseAnalysisCsv()}>
            {copy.exportCsv}
          </button>
        </div>
      </header>

      <section className="content-grid">
        <article className="card">
          <div className="card-heading">
            <div>
              <h2>{copy.distributionTitle}</h2>
              <p className="card-caption">{copy.distributionCaption(feedbackCases.length)}</p>
            </div>
            <span className="pill">{copy.illustrativeBadge}</span>
          </div>
          <ul className="bar-chart">
            {distribution.map((item) => (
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
                  <div className="bar-fill" style={{ width: `${item.percent}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <div className="card-heading">
            <div>
              <h2>{copy.resolutionCompareTitle}</h2>
              <p className="card-caption">{copy.unknownNotUnresolved}</p>
            </div>
          </div>
          <div className="metrics status-metrics">
            <div className="status-stat">
              <p className="metric-label">{copy.unknownStatus}</p>
              <p className="metric-value">{unknownCount}</p>
            </div>
            <div className="status-stat">
              <p className="metric-label">{copy.unresolvedStatus}</p>
              <p className="metric-value">{unresolvedCount}</p>
            </div>
          </div>
        </article>
      </section>

      <section className="insights-themes" aria-label={copy.keyInsights}>
        <div className="section-intro">
          <h2>{copy.keyInsights}</h2>
          <p className="card-caption">{copy.insightLensNote}</p>
        </div>
        {themes.map((theme) => (
          <article className="card insight-card" key={theme.title}>
            <div>
              <h2>{copy[theme.title]}</h2>
              <p>{copy[theme.body]}</p>
            </div>
            <ul className="evidence-list">
              {theme.caseIds.map((id) => {
                const cited = citedCase(id)
                if (!cited) {
                  return (
                    <li className="evidence-item" key={id}>
                      <p className="case-empty">{copy.needsHumanReview}</p>
                      <p className="card-caption">{id}</p>
                    </li>
                  )
                }
                return (
                  <li className="evidence-item" key={cited.item.id}>
                    <div className="feedback-top">
                      <div>
                        <button
                          type="button"
                          className="case-link"
                          onClick={() => onOpenCase(cited.item.id)}
                        >
                          {cited.item.id}
                          <span className="visually-hidden"> {copy.openCase}</span>
                        </button>
                        <p className="feedback-meta">{cited.item.title}</p>
                      </div>
                      <span className="type-chip">
                        {concernTypeLabel(cited.item.concernType, copy)}
                      </span>
                    </div>
                    {cited.valid ? (
                      <blockquote className="evidence-quote">“{cited.quote}”</blockquote>
                    ) : (
                      <p className="case-empty">{copy.needsHumanReview}</p>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="opportunity">
              <h3>{copy.potentialOpportunity}</h3>
              <p>{copy[theme.opportunity]}</p>
              <p className="card-caption">{copy.unverifiedHypothesis}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
