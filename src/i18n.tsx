import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'en' | 'zh'

const STORAGE_KEY = 'concernlens-language'

export type Copy = {
  language: string
  navLabel: string
  tagline: string
  overview: string
  cases: string
  insights: string
  sidebarNote: string
  demoBanner: string
  demoBadge: string
  researchWorkspace: string
  overviewTitle: string
  overviewSubtitle: string
  metricsLabel: string
  totalFeedback: string
  totalFeedbackHint: string
  mainConcerns: string
  mainConcernsHint: string
  unresolvedConcerns: string
  unresolvedConcernsHint: string
  casesWithEvidence: string
  casesWithEvidenceHint: string
  distributionTitle: string
  distributionCaption: (count: number) => string
  quarterDemo: string
  uncertainty: string
  communicationBarrier: string
  caregiverWorry: string
  recentFeedback: string
  recentFeedbackCaption: string
  synthetic: string
  percent: (name: string, percent: number) => string
  caseExplorer: string
  casesTitle: string
  casesSubtitle: string
  caseList: string
  syntheticCases: (count: number) => string
  searchCases: string
  searchPlaceholder: string
  allTypes: string
  allStatuses: string
  clearFilters: string
  showingCases: (shown: number, total: number) => string
  noMatchingCases: string
  noMatchingHint: string
  unknownStatus: string
  unresolvedStatus: string
  demo: string
  caseIdLabel: string
  caseCaption: (account: string, id: string) => string
  originalFeedback: string
  sourceChannel: string
  concernType: string
  mainConcern: string
  informationSource: string
  communicationBarrierLabel: string
  resolutionStatus: string
  evidenceQuote: string
  evidenceNote: string
  insightsTitle: string
  insightsSubtitle: string
  illustrativeBadge: string
  illustrativeDisclaimer: string
  exportCsv: string
  keyInsights: string
  insightLensNote: string
  potentialOpportunity: string
  unverifiedHypothesis: string
  openCase: string
  needsHumanReview: string
  resolutionCompareTitle: string
  unknownNotUnresolved: string
  themeATitle: string
  themeABody: string
  themeAOpportunity: string
  themeBTitle: string
  themeBBody: string
  themeBOpportunity: string
  themeCTitle: string
  themeCBody: string
  themeCOpportunity: string
  comingNext: string
  insightsBody: string
}

const copy: Record<Language, Copy> = {
  en: {
    language: 'Language',
    navLabel: 'Primary',
    tagline: 'Uncertainty Mapping Studio',
    overview: 'Overview',
    cases: 'Cases',
    insights: 'Insights',
    sidebarNote:
      'Research workspace for turning qualitative customer signals into traceable commercial insight.',
    demoBanner: 'Demo / Synthetic Data — not from real customers',
    demoBadge: 'Demo / Synthetic Data',
    researchWorkspace: 'Research workspace',
    overviewTitle: 'Customer Insights Overview',
    overviewSubtitle:
      'Organize customer feedback, surface uncertainty and communication barriers, and keep unresolved questions visible until they become decisions.',
    metricsLabel: 'Key metrics',
    totalFeedback: 'Total Feedback',
    totalFeedbackHint: 'Synthetic cases currently in this workspace',
    mainConcerns: 'Main Concerns',
    mainConcernsHint: 'One recorded main concern per case',
    unresolvedConcerns: 'Unresolved Concerns',
    unresolvedConcernsHint: 'Marked Unresolved only. Unknown is not included.',
    casesWithEvidence: 'Cases with Evidence',
    casesWithEvidenceHint: 'Evidence quote appears in the original feedback',
    distributionTitle: 'Concern Type Distribution',
    distributionCaption: (count: number) =>
      `Concern types across ${count} synthetic cases`,
    quarterDemo: 'Synthetic Data',
    uncertainty: 'Uncertainty',
    communicationBarrier: 'Communication Barrier',
    caregiverWorry: 'Caregiver Worry / Anxiety',
    recentFeedback: 'Recent Feedback',
    recentFeedbackCaption: 'Evidence quotes from the synthetic cases',
    synthetic: 'Synthetic',
    percent: (name: string, percent: number) => `${name}: ${percent} percent`,
    caseExplorer: 'Case Explorer',
    casesTitle: 'Customer Feedback Cases',
    casesSubtitle:
      'Browse synthetic research cases, inspect the original wording, and keep unresolved or unknown fields visible instead of filling them in.',
    caseList: 'Case list',
    syntheticCases: (count: number) => `${count} synthetic cases`,
    searchCases: 'Search Cases',
    searchPlaceholder: 'Search title, original feedback, or main concern',
    allTypes: 'All Types',
    allStatuses: 'All Statuses',
    clearFilters: 'Clear Filters',
    showingCases: (shown: number, total: number) =>
      `Showing ${shown} of ${total} cases`,
    noMatchingCases: 'No matching cases',
    noMatchingHint: 'Try another keyword, or clear the filters.',
    unknownStatus: 'Unknown',
    unresolvedStatus: 'Unresolved',
    demo: 'Demo',
    caseIdLabel: 'Case ID',
    caseCaption: (account: string, id: string) => `${account} · Case ID ${id}`,
    originalFeedback: 'Original feedback',
    sourceChannel: 'Source channel',
    concernType: 'Concern Type',
    mainConcern: 'Main Concern',
    informationSource: 'Information Source',
    communicationBarrierLabel: 'Communication Barrier',
    resolutionStatus: 'Resolution Status',
    evidenceQuote: 'Evidence Quote',
    evidenceNote:
      'Quoted from the original feedback above. Fields marked Unknown were not stated in the source text.',
    insightsTitle: 'Research Insights',
    insightsSubtitle: 'Exploring caregiver uncertainty and communication experiences',
    illustrativeBadge: 'Synthetic Data / Illustrative Insights',
    exportCsv: 'Export CSV',
    illustrativeDisclaimer:
      'These notes are readings of 12 fictional cases. They are not findings from an independent study, and they do not describe real caregivers.',
    keyInsights: 'Key Research Insights',
    insightLensNote:
      'These three themes are analytic lenses. They have not been validated as separate research findings.',
    potentialOpportunity: 'Potential Product Opportunity',
    unverifiedHypothesis: 'Unverified design hypothesis. Not a tested product result.',
    openCase: 'Open case',
    needsHumanReview:
      'Needs human review. No evidence quote in this case appears verbatim in the original feedback, so none is shown.',
    resolutionCompareTitle: 'Resolution status',
    unknownNotUnresolved:
      'Unknown is not Unresolved. Only a case marked Unresolved is counted as unresolved.',
    themeATitle: 'Understanding Uncertainty',
    themeABody:
      'In these synthetic cases, caregivers compare a symptom across situations, or compare their child with what other families describe, and say they are not sure what the comparison means.',
    themeAOpportunity:
      'A preparation workspace could place two observations side by side and help a caregiver turn that comparison into a question for the clinician.',
    themeBTitle: 'Concern Articulation',
    themeBBody:
      'In these synthetic cases, caregivers shorten what they write on a form, leave prepared questions unasked, or close a message because they are not sure how to ask.',
    themeBOpportunity:
      'A visit list could keep a shortened answer and the concerns not yet asked on the same page, so one field does not replace the others.',
    themeCTitle: 'Information Coordination',
    themeCBody:
      'In this synthetic case, two caregivers notice different parts of the same child’s coughing. When they look at their notes together, they are not sure which details are worth sharing.',
    themeCOpportunity:
      'A shared note could show each caregiver’s observations separately before an appointment, without deciding which observation matters medically.',
    comingNext: 'Coming next',
    insightsBody:
      'This homepage is a static product demo. Insight tracing will be added in later iterations. All current numbers are synthetic.',
  },
  zh: {
    language: '语言',
    navLabel: '主导航',
    tagline: '不确定感映射工作室',
    overview: '总览',
    cases: '案例',
    insights: '洞察',
    sidebarNote: '把定性客户信号整理成可追溯商业洞察的研究工作区。',
    demoBanner: '演示 / 合成数据 — 并非来自真实客户',
    demoBadge: '演示 / 合成数据',
    researchWorkspace: '研究工作区',
    overviewTitle: '客户洞察总览',
    overviewSubtitle:
      '整理客户反馈，识别不确定感与沟通障碍，并让尚未解决的问题保持可见，直到形成决策。',
    metricsLabel: '关键指标',
    totalFeedback: '反馈总数',
    totalFeedbackHint: '当前工作区中的合成案例',
    mainConcerns: '主要关切',
    mainConcernsHint: '每条案例记录一条主要关切',
    unresolvedConcerns: '未解决关切',
    unresolvedConcernsHint: '仅统计标为 Unresolved 的案例。Unknown 不计入未解决。',
    casesWithEvidence: '含原文证据的案例',
    casesWithEvidenceHint: '证据引语逐字出现在反馈原文中',
    distributionTitle: '关切类型分布',
    distributionCaption: (count: number) => `${count} 条合成案例的关切类型分布`,
    quarterDemo: '合成数据',
    uncertainty: '不确定感',
    communicationBarrier: '沟通障碍',
    caregiverWorry: '照护者担忧 / 焦虑',
    recentFeedback: '近期反馈',
    recentFeedbackCaption: '来自合成案例的证据引语',
    synthetic: '合成数据',
    percent: (name: string, percent: number) => `${name}：百分之 ${percent}`,
    caseExplorer: '案例浏览器',
    casesTitle: '客户反馈案例',
    casesSubtitle:
      '浏览合成研究案例，查看原文表述，并把尚未解决或无法确定的字段保留为可见，而不是自行补全。',
    caseList: '案例列表',
    syntheticCases: (count: number) => `${count} 条合成案例`,
    searchCases: '搜索案例',
    searchPlaceholder: '搜索标题、反馈原文或主要关切',
    allTypes: '全部类型',
    allStatuses: '全部状态',
    clearFilters: '清除筛选',
    showingCases: (shown: number, total: number) =>
      `显示 ${shown} / ${total} 条案例`,
    noMatchingCases: '没有匹配的案例',
    noMatchingHint: '请尝试其他关键词，或清除筛选。',
    unknownStatus: '无法确定',
    unresolvedStatus: '未解决',
    demo: '演示',
    caseIdLabel: '案例编号',
    caseCaption: (account: string, id: string) => `${account} · 案例编号 ${id}`,
    originalFeedback: '反馈原文',
    sourceChannel: '来源渠道',
    concernType: '关切类型',
    mainConcern: '主要关切',
    informationSource: '信息来源',
    communicationBarrierLabel: '沟通障碍',
    resolutionStatus: '解决状态',
    evidenceQuote: '证据引语',
    evidenceNote: '引语摘自上方反馈原文。标为 Unknown 的字段表示原文没有写明。',
    insightsTitle: '研究洞察',
    insightsSubtitle: '探索照护者的不确定感与沟通经历',
    illustrativeBadge: '合成数据 / 示意性洞察',
    exportCsv: '导出 CSV',
    illustrativeDisclaimer:
      '这些内容是对 12 条虚构案例的阅读整理，不是独立研究的发现，也不描述真实照护者。',
    keyInsights: '关键研究洞察',
    insightLensNote: '这三个主题是研究分析视角，并不表示它们已经通过独立研究验证。',
    potentialOpportunity: '潜在产品机会',
    unverifiedHypothesis: '待验证的设计假设，不是已经测试过的产品结果。',
    openCase: '打开案例',
    needsHumanReview: '需要人工审核。该案例没有能逐字出现在反馈原文中的证据引语，因此这里不显示引文。',
    resolutionCompareTitle: '解决状态',
    unknownNotUnresolved:
      'Unknown 不等于 Unresolved。只有标为 Unresolved 的案例才计入未解决。',
    themeATitle: '理解不确定感',
    themeABody:
      '在这些虚构案例中，照护者把同一症状放在不同情境里比较，或把自己的孩子与其他家庭的描述比较，并表示还不确定这种比较意味着什么。',
    themeAOpportunity:
      '就诊准备区可以把两段观察并排放在一起，帮助照护者把这个比较写成要问临床人员的问题。',
    themeBTitle: '关切表达',
    themeBBody:
      '在这些虚构案例中，照护者在表格里写下更简短的内容、没有问出事先准备的问题，或因为不知道该怎么问而关掉了消息。',
    themeBOpportunity:
      '就诊清单可以把缩短后的回答和尚未提出的关切留在同一页，避免一个栏目替换掉其他关切。',
    themeCTitle: '信息协调',
    themeCBody:
      '在这条虚构案例中，两位照护者注意到同一孩子咳嗽的不同方面。他们一起看记录时，不确定哪些细节值得分享。',
    themeCOpportunity:
      '共享记录可以在就诊前分别呈现每位照护者的观察，而不判断哪一段在医学上更重要。',
    comingNext: '即将推出',
    insightsBody:
      '这是静态产品演示。洞察追溯将在后续迭代中加入。当前所有数字均为合成数据。',
  },
}

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  copy: Copy
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'zh' ? 'zh' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, copy: copy[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return value
}
