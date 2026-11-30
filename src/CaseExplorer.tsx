import { useEffect, useMemo, useState } from 'react'
import { feedbackCases, type FeedbackCase } from './cases'
import { useLanguage, type Copy } from './i18n'

const ALL = 'all'

function uniqueValues(values: string[]) {
  return [...new Set(values)]
}

function concernTypeLabel(type: string, copy: Copy) {
  if (type === 'Uncertainty') return copy.uncertainty
  if (type === 'Communication Barrier') return copy.communicationBarrier
  if (type === 'Caregiver Worry / Anxiety') return copy.caregiverWorry
  return type
}

function statusLabel(status: string, copy: Copy) {
  if (status === 'Unknown') return copy.unknownStatus
  if (status === 'Unresolved') return copy.unresolvedStatus
  return status
}

function matchesQuery(item: FeedbackCase, query: string) {
  if (!query) return true
  const haystack = [item.title, item.originalFeedback, item.mainConcern]
  return haystack.some((value) => value.toLowerCase().includes(query))
}

function CaseListItem({
  item,
  selected,
  onSelect,
}: {
  item: FeedbackCase
  selected: boolean
  onSelect: (id: string) => void
}) {
  return (
    <li>
      <button
        type="button"
        className={selected ? 'case-item is-selected' : 'case-item'}
        onClick={() => onSelect(item.id)}
        aria-current={selected ? 'true' : undefined}
      >
        <span className="case-item-id">{item.id}</span>
        <span className="case-item-title">{item.title}</span>
        <span className="case-item-meta">
          {item.scenario} · {item.sourceChannel}
        </span>
      </button>
    </li>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  const isUnknown = value === 'Unknown'
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd className={isUnknown ? 'is-unknown' : undefined}>{value}</dd>
    </div>
  )
}

export default function CaseExplorer({
  focusRequest = null,
}: {
  focusRequest?: { id: string; nonce: number } | null
}) {
  const [selectedId, setSelectedId] = useState(
    () => focusRequest?.id ?? feedbackCases[0]?.id ?? '',
  )
  const [query, setQuery] = useState('')
  const [concernType, setConcernType] = useState(ALL)
  const [resolutionStatus, setResolutionStatus] = useState(ALL)
  const { language, copy } = useLanguage()
  const normalizedQuery = query.trim().toLowerCase()
  const concernTypes = uniqueValues(feedbackCases.map((item) => item.concernType))
  const resolutionStatuses = uniqueValues([
    ...feedbackCases.map((item) => item.resolutionStatus),
    'Unknown',
    'Unresolved',
  ])
  const filtered = useMemo(
    () =>
      feedbackCases.filter((item) => {
        const matchesType = concernType === ALL || item.concernType === concernType
        const matchesStatus =
          resolutionStatus === ALL || item.resolutionStatus === resolutionStatus
        return matchesQuery(item, normalizedQuery) && matchesType && matchesStatus
      }),
    [concernType, normalizedQuery, resolutionStatus],
  )
  const selected = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null

  useEffect(() => {
    if (selected && selected.id !== selectedId) {
      setSelectedId(selected.id)
    }
  }, [selected, selectedId])

  useEffect(() => {
    if (!focusRequest) return
    if (!feedbackCases.some((item) => item.id === focusRequest.id)) return
    setQuery('')
    setConcernType(ALL)
    setResolutionStatus(ALL)
    setSelectedId(focusRequest.id)
  }, [focusRequest])

  function clearFilters() {
    setQuery('')
    setConcernType(ALL)
    setResolutionStatus(ALL)
  }

  return (
    <section className="case-explorer" aria-label={copy.caseExplorer}>
      <aside className="case-list-panel">
        <div className="card-heading">
          <div>
            <h2>{copy.caseList}</h2>
            <p className="card-caption">
              {copy.showingCases(filtered.length, feedbackCases.length)}
            </p>
          </div>
          <span className="pill">{copy.demo}</span>
        </div>
        <div className="case-filters">
          <label className="filter-label">
            {copy.searchCases}
            <input
              className="case-search"
              type="search"
              value={query}
              placeholder={copy.searchPlaceholder}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="filter-label">
            {copy.concernType}
            <select
              className="case-select"
              value={concernType}
              onChange={(event) => setConcernType(event.target.value)}
            >
              <option value={ALL}>{copy.allTypes}</option>
              {concernTypes.map((type) => (
                <option key={type} value={type}>
                  {concernTypeLabel(type, copy)}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-label">
            {copy.resolutionStatus}
            <select
              className="case-select"
              value={resolutionStatus}
              onChange={(event) => setResolutionStatus(event.target.value)}
            >
              <option value={ALL}>{copy.allStatuses}</option>
              {resolutionStatuses.map((status) => (
                <option key={status} value={status}>
                  {statusLabel(status, copy)}
                </option>
              ))}
            </select>
          </label>
          <div className="case-filter-bar">
            <button type="button" className="clear-filters" onClick={clearFilters}>
              {copy.clearFilters}
            </button>
          </div>
        </div>
        {filtered.length === 0 ? (
          <p className="case-empty">{copy.noMatchingCases}</p>
        ) : (
          <ul className="case-list">
            {filtered.map((item) => (
              <CaseListItem
                key={item.id}
                item={item}
                selected={item.id === selected?.id}
                onSelect={setSelectedId}
              />
            ))}
          </ul>
        )}
      </aside>

      {selected ? (
      <article className="case-detail-panel">
        <div className="card-heading">
          <div>
            <p className="eyebrow">{selected.scenario}</p>
            <h2>{selected.title}</h2>
            <p className="card-caption">{copy.caseCaption(selected.account, selected.id)}</p>
          </div>
          <span className="pill">{copy.demoBadge}</span>
        </div>

        <div className="detail-block">
          <h3>{copy.originalFeedback}</h3>
          <p className="original-feedback">{selected.originalFeedback}</p>
          {language === 'zh' && selected.chineseTranslation ? (
            <div className="translation-block">
              <p className="translation-label">Chinese Translation（中文翻译）</p>
              <p className="translation-text">{selected.chineseTranslation}</p>
              <p className="card-caption">此为中文翻译，不是原始研究数据。</p>
            </div>
          ) : null}
        </div>

        <dl className="detail-grid">
          <DetailRow label={copy.caseIdLabel} value={selected.id} />
          <DetailRow label={copy.sourceChannel} value={selected.sourceChannel} />
          <DetailRow label={copy.concernType} value={selected.concernType} />
          <DetailRow label={copy.mainConcern} value={selected.mainConcern} />
          <DetailRow label={copy.informationSource} value={selected.informationSource} />
          <DetailRow
            label={copy.communicationBarrierLabel}
            value={selected.communicationBarrier}
          />
          <DetailRow label={copy.resolutionStatus} value={selected.resolutionStatus} />
        </dl>

        <div className="detail-block">
          <h3>{copy.evidenceQuote}</h3>
          <blockquote className="evidence-quote">
            “{selected.evidenceQuote}”
          </blockquote>
          <p className="card-caption">{copy.evidenceNote}</p>
        </div>
      </article>
      ) : (
        <article className="case-detail-panel case-empty-panel">
          <h2>{copy.noMatchingCases}</h2>
          <p className="card-caption">{copy.noMatchingHint}</p>
        </article>
      )}
    </section>
  )
}
