# ConcernLens — Uncertainty Mapping Studio

基于定性研究的客户关切分析工作台  
Research-Informed Customer Insight Dashboard

**在线演示 / Live Demo:** [https://concernlens.netlify.app/](https://concernlens.netlify.app/)

**GitHub:** [kepler0929/concernlens](https://github.com/kepler0929/concernlens)

**语言 / Language**

- [中文介绍](#zh)
- [English Version](#en)

<a id="zh"></a>

## 中文介绍

作品集原型。数据为 12 条经过人工审核的虚构儿童哮喘照护者案例（Synthetic Data）。不是真实患者数据，也不是真实研究发现。项目没有 AI 自动分析、临床诊断或商业验证。

[查看英文介绍](#en)

### 项目简介

ConcernLens 是一个客户关切分析工作台。它帮助使用者从定性反馈走到一条可以回查原文的关切，而不是把不确定的表述收成一个笼统的问题计数。

适用场景是 B2B 客户洞察、定性研究和产品发现：访谈笔记、就诊后的回忆、线上家长群发言或门户草稿，需要保留原话、区分字段，并标出哪些结论原文并不能支持。

界面可在 English 与中文之间切换。界面标签会翻译；案例标题、反馈原文和证据引语保持英文。中文译文只在中文模式下出现，并标明它是翻译，不是原始研究数据。

### 项目背景

起点是一项研究兴趣：儿童哮喘照护者如何理解症状变化和不同来源的信息，如何把关切说出来、缩短、推迟或没有提出，以及家庭成员如何整理各自的观察。

ConcernLens 把这条研究思路做成可点击的产品原型。当前案例都围绕同一类虚构情境：照护者记录孩子的哮喘相关观察，并面对就诊前后“要不要说、怎么说、说了哪些”的问题。产品上要回答的是：洞察工具怎样把不确定性留在可见处，而不是替原文补结论。

### 核心功能

三个页面的数字和列表都来自 `src/cases.ts` 中的 12 条案例，不使用另一套写死的示例数据。

**Overview Dashboard**

四张统计卡由案例数组计算：

| 卡片 | 计算方式 |
| --- | --- |
| Total Feedback | 案例数量 |
| Main Concerns | 写有一条 Main Concern 的案例 |
| Unresolved Concerns | 仅统计 `Unresolved`。`Unknown` 不计入未解决 |
| Cases with Evidence | 证据引语非空，并且逐字出现在该案例原文中 |

关切类型分布按实际 `concernType` 计数。近期反馈展示这些案例自己的证据引语。页面带有 Synthetic Data 标识。

**Case Explorer**

- 左侧列表、右侧详情。
- 英文搜索覆盖案例标题、Original Feedback 和 Main Concern。
- 可按项目中实际存在的 Concern Type 筛选，也可按 Resolution Status 筛选（All Statuses、Unknown、Unresolved）。
- 显示结果数量，例如 Showing 5 of 12 cases，并可一键 Clear Filters。
- 没有匹配结果时显示空状态。当前选中案例被筛掉时，自动打开结果中的第一条。
- 详情包含 Case ID、来源渠道、Concern Type、Main Concern、Information Source、Communication Barrier、Resolution Status、反馈原文和 Evidence Quote。

**Insights**

重新计算关切类型分布，并分开显示 Unknown 与 Unresolved。三个分析视角为：

- Understanding Uncertainty：照护者如何理解症状变化，以及来自其他情境或其他家庭的信息。
- Concern Articulation：照护者如何表达、缩短、延后或未能提出关切。
- Information Coordination：照护者如何整理不同家庭成员的观察和就诊相关信息。

每个主题包含一句说明、相关案例编号、一段来自该案例原文的证据引语，以及一条标为“待验证”的 Potential Product Opportunity。这些主题是阅读视角，不是已经完成的独立研究结论。点击案例编号会打开 Case Explorer 中的对应案例。若某条引语不能在原文中逐字找到，页面会提示需要人工审核，而不会另写一句引文。

**CSV 导出**

Insights 页面的 Export CSV 会下载 `concernlens-case-analysis.csv`，12 条案例各一行。文件为带 BOM 的 UTF-8，字段按 CSV 规则转义，便于 Windows Excel 显示中文。Category 列使用数据中的 `scenario` 字段，因为案例类型里没有单独的 category 属性。

### 研究驱动的产品设计

编码字段各有用途，不能互相代替：

| 字段 | 作用 |
| --- | --- |
| Concern Type | 这条反馈属于哪一类关切，例如 Uncertainty 或 Communication Barrier |
| Main Concern | 这条案例记录的那一个主要关切。一条案例只记一条，不拆成多个片段 |
| Information Source | 照护者这段话依赖的信息从哪里来 |
| Communication Barrier | 表达或传递这个关切时遇到的障碍。None reported 表示原文没有报告障碍 |
| Resolution Status | 原文是否支持“已经解决”或“仍未解决”。当前 12 条均为 Unknown |
| Evidence Quote | 必须是该案例 Original Feedback 中的逐字片段 |

Unknown 表示原文不足以作出结论。它不等于 Unresolved，也不会被 Overview 算进未解决关切。

### 技术栈

根据 `package.json` 与当前实现：

| 用途 | 技术 |
| --- | --- |
| 界面 | React 19 |
| 语言 | TypeScript 7 |
| 开发与构建 | Vite 8 |
| 检查 | Oxlint |
| 样式 | 项目自有 CSS |

没有组件库、数据库、登录系统或 AI API。语言选择保存在浏览器的 `concernlens-language`。构建命令会先做 TypeScript 检查，再生成生产包。

### AI 辅助开发过程

界面和交互用 Cursor 做 Vibe Coding：通过对话迭代页面、状态和样式。案例原文、中文翻译、Main Concern、证据引语和解决状态经过人工研究审核。搜索、筛选、洞察页跳转、中英文切换、CSV 下载和生产构建也做了功能测试。

Cursor 用来加快实现。它不分析新的客户反馈，也不自动生成证据引语。

### 项目亮点

- 从照护者不确定性与沟通的研究问题，做成可操作的三页产品原型。
- 每条洞察都能回到原文中的证据引语。
- Overview 与 Insights 的数字随 12 条案例计算，而不是固定展示无关数字。
- 同一套界面支持中英文切换，并保留英文原文。
- 可导出带中文译文的 CSV，供后续表格审阅。

### 本地运行

在本机 Windows 上请使用 `npm.cmd`，避免 PowerShell 调用被执行策略拦住的 `npm.ps1`。

```bat
npm.cmd install
npm.cmd run dev
```

打开 Vite 在终端里打印的本地地址。

```bat
npm.cmd run build
npm.cmd run preview
npm.cmd run lint
```

### 局限性与后续计划

- 尚未支持中文关键词搜索。搜索只匹配英文标题、反馈原文和 Main Concern。
- 数据是固定的 12 条虚构案例，没有账号系统或数据库。
- Insights 是示意性阅读，不是统计结论，也不是自动分析流水线。
- 没有 AI 功能会对新反馈分类或起草证据引语。
- 产品截图尚未放上。

### 截图与在线演示

| 项目 | 状态 |
| --- | --- |
| GitHub 仓库 | [kepler0929/concernlens](https://github.com/kepler0929/concernlens) |
| 在线演示 | [https://concernlens.netlify.app/](https://concernlens.netlify.app/) |
| 产品截图 | 待补充 |

<a id="en"></a>

## English Version

Portfolio prototype. The workspace uses 12 human-reviewed fictional cases about caregivers of children with asthma. The material is synthetic. It is not real patient data and not a finding from a completed study. The product does not diagnose, analyze text with AI, or claim commercial validation.

[中文介绍](#zh)

### Overview

ConcernLens is a customer-insight workspace. It keeps a qualitative comment attached to the concern a reviewer codes, so an uncertain remark is not collapsed into a generic issue count.

The intended setting is B2B insight work: interview notes, after-visit recollections, parent-group posts, and unsent portal drafts. Reviewers need the original wording, separate analytic fields, and a visible limit on what the text can support.

The shell switches between English and 中文. Chrome labels are translated. Case titles, original feedback, and evidence quotes stay in English. A Chinese translation appears only in Chinese mode and is labeled as a translation, not as original data.

### Background

The research interest is how caregivers of children with asthma make sense of symptom change and information from different sources, how they voice, shorten, postpone, or leave a concern unasked, and how family members reconcile what each person noticed.

ConcernLens turns that question into a clickable prototype. Every case sits in the same fictional situation: a caregiver recording asthma-related observations and deciding what to say around a visit. The product question is how an insight tool can leave uncertainty visible instead of filling it in.

### Key Features

Counts and lists are calculated from the 12 cases in `src/cases.ts`. They do not come from a second, hardcoded sample.

**Overview**

| Card | Calculation |
| --- | --- |
| Total Feedback | Number of cases |
| Main Concerns | Cases with one recorded main concern |
| Unresolved Concerns | Cases marked `Unresolved` only. `Unknown` is excluded |
| Cases with Evidence | The evidence quote is non-empty and appears verbatim in that case’s original feedback |

The concern-type chart counts the `concernType` values on those cases. Recent feedback uses their evidence quotes. The page is labeled as synthetic data.

**Case Explorer**

- List on the left, detail on the right.
- English search covers the case title, original feedback, and main concern.
- Filters use the concern types in the dataset and the resolution statuses All Statuses, Unknown, and Unresolved.
- The result count is shown, for example “Showing 5 of 12 cases,” and Clear Filters restores the full list.
- An empty state appears when nothing matches. If the open case is filtered out, the first remaining case is selected.
- The detail shows case ID, source channel, concern type, main concern, information source, communication barrier, resolution status, original feedback, and evidence quote.

**Insights**

The page recalculates the concern-type distribution and reports Unknown and Unresolved separately. Three reading lenses organize the cases:

- Understanding Uncertainty: how caregivers interpret symptom change and information from other situations or families.
- Concern Articulation: how caregivers voice, shorten, delay, or leave a concern unasked.
- Information Coordination: how caregivers organize observations from more than one family member and information related to a visit.

Each lens has a short explanation, related case IDs, a verbatim evidence quote, and a Potential Product Opportunity marked as unverified. The lenses are not results of a separate study. A case ID opens that case in Case Explorer. If a stored quote is not a verbatim span of the original feedback, the card asks for human review and does not invent a replacement.

**CSV export**

Export CSV downloads `concernlens-case-analysis.csv`, with one row for each of the 12 cases. The file is UTF-8 with a BOM and uses standard CSV quoting, so Chinese text is more likely to open correctly in Windows Excel. The Category column is the `scenario` field, because the case type has no separate category property.

### Research-Informed Design

The coded fields do different jobs. They are not interchangeable.

| Field | Role |
| --- | --- |
| Concern Type | The class of concern, such as Uncertainty or Communication Barrier |
| Main Concern | The one concern recorded for that case. It is not split into several episodes |
| Information Source | Where the account in the case draws its information from |
| Communication Barrier | What got in the way of expressing or passing on the concern. None reported means no barrier was reported |
| Resolution Status | Whether the text supports a resolved or unresolved outcome. All 12 current cases are Unknown |
| Evidence Quote | A verbatim span of that case’s original feedback |

Unknown means the text does not support a conclusion. It is not the same status as Unresolved, and Overview does not count it as an unresolved concern.

### Tech Stack

From `package.json` and the current app:

| Role | Choice |
| --- | --- |
| UI | React 19 |
| Language | TypeScript 7 |
| Dev server and build | Vite 8 |
| Lint | Oxlint |
| Styling | Project CSS |

There is no component library, database, authentication, or AI API. The language choice is stored in the browser as `concernlens-language`. The build script typechecks first, then creates the production bundle.

### AI-Assisted Development

The interface was built in Cursor through vibe coding: pages, state, and styling were iterated in conversation. Case wording, Chinese translations, main concerns, evidence quotes, and resolution statuses were checked in human research review. Search, filters, insight links, language switching, CSV download, and the production build were tested in the running app.

Cursor sped up implementation. It does not classify new feedback or draft evidence quotes inside the product.

### Highlights

- A research question about caregiver uncertainty and communication, shaped into a three-view product prototype.
- Each insight can be checked against a quote in the original text.
- Overview and Insights calculate their figures from the 12 cases.
- One interface switches between English and Chinese while keeping the English source text.
- A CSV export includes the Chinese translations for later spreadsheet review.

### Run Locally

On this Windows machine, use `npm.cmd` so PowerShell does not call the execution-policy-blocked `npm.ps1` script.

```bat
npm.cmd install
npm.cmd run dev
```

Open the local address Vite prints.

```bat
npm.cmd run build
npm.cmd run preview
npm.cmd run lint
```

### Limitations and Next Steps

- Chinese keyword search is not implemented. Search matches the English title, original feedback, and main concern only.
- The dataset is a fixed set of 12 fictional cases. There is no account system or database.
- Insights are illustrative readings, not statistical findings or an automated analysis pipeline.
- No AI feature classifies new feedback or drafts evidence quotes.
- Screenshots are not included yet.

### Screenshots and Live Demo

| Item | Status |
| --- | --- |
| GitHub repository | [kepler0929/concernlens](https://github.com/kepler0929/concernlens) |
| Live demo | [https://concernlens.netlify.app/](https://concernlens.netlify.app/) |
| Screenshots | To be added |
