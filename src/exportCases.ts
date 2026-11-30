import { feedbackCases, type FeedbackCase } from './cases'

const FILE_NAME = 'concernlens-case-analysis.csv'

const HEADERS = [
  'Case ID',
  'Category',
  'Source Channel',
  'Original Feedback',
  'Chinese Translation',
  'Concern Type',
  'Main Concern',
  'Information Source',
  'Communication Barrier',
  'Resolution Status',
  'Evidence Quote',
]

function csvField(value: string) {
  return `"${value.replace(/"/g, '""')}"`
}

function caseRow(item: FeedbackCase) {
  return [
    item.id,
    item.scenario,
    item.sourceChannel,
    item.originalFeedback,
    item.chineseTranslation ?? '',
    item.concernType,
    item.mainConcern,
    item.informationSource,
    item.communicationBarrier,
    item.resolutionStatus,
    item.evidenceQuote,
  ].map(csvField)
}

export function buildCaseAnalysisCsv(cases: readonly FeedbackCase[]) {
  return [HEADERS.map(csvField).join(','), ...cases.map((item) => caseRow(item).join(','))].join(
    '\r\n',
  )
}

export function downloadCaseAnalysisCsv(cases: readonly FeedbackCase[] = feedbackCases) {
  const csv = `\uFEFF${buildCaseAnalysisCsv(cases)}`
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = FILE_NAME
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
