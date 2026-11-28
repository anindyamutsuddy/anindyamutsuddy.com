// Last updated: 28 November 2026
// ============================================================
//  SITE DATA · the only file you need to edit
//  No HTML knowledge needed. Follow the patterns below.
// ============================================================

const siteData = {

  // ── INDEX: ABOUT ───────────────────────────────────────────
  // Edit the prose and tags shown on your About section
  about: {
    paragraphs: [
      `Over the past two years I have worked across the whole deal chain, from rebuilding a client's accounting records through to dealroom conversations. What that showed me is where I am actually most useful: <strong>the numbers end</strong>, where the data and the reporting have to be right before anyone can trust a decision.`,
      `Advisory work is episodic. You build the model, the deal closes, the file goes in a drawer. I am more curious about what outlasts it: why a number moved, whether it is right, and whether you could rebuild it from the source and get the same answer.`,
      `My MBA thesis (Cum Laude, KU Leuven) followed <strong>102 European joint ventures across 21 years</strong> to ask whether they actually created value for the parents that formed them. The answer was mostly no, which is the kind of result that makes you trust the method more, not less.`,
      `Currently in Antwerp on a <strong>zoekjaar permit</strong>, open to roles across <strong>finance, control and research</strong> in the Benelux region.`
    ],
    tags: [
      { label: "Antwerp, Belgium",    gold: true },
      { label: "Finance & Control",   gold: false },
      { label: "Financial Modelling", gold: false },
      { label: "Data & Reporting",    gold: false },
      { label: "Empirical Research",  gold: false }
    ],
    // lastUpdated is set automatically · no need to edit this
  },

  // ── INDEX: EXPERIENCE ──────────────────────────────────────
  // Intentionally empty — the formal entries were removed 2026-10-04
  // (positioning + client confidentiality). They are deliberately NOT stashed
  // here: data.js is served publicly, so everything in this file, comments
  // included, is readable by anyone who opens it. Originals kept locally only:
  //   _backup_before-experience-removal_2026-10-04\data.js
  experience: [],

  // ── INDEX: EDUCATION ───────────────────────────────────────
  education: [
    {
      degree:   "Master of Business Administration, Corporate Finance Track",
      year:     "2025",
      school:   "KU Leuven",
      location: "Antwerp, Belgium",
      bullets: [
        "Graduated <strong>Cum Laude</strong>",
        "Thesis: Long-run performance effects of joint ventures in European M&A across the chemical and pharmaceutical sectors (event study)"
      ]
    },
    {
      degree:   "Bachelor of Business Administration, Finance & Banking",
      year:     "2021",
      school:   "Bangladesh University of Professionals",
      location: "Dhaka, Bangladesh",
      bullets: [
        "Cumulative GPA: <strong>3.52 / 4.0</strong>"
      ]
    }
    // Add more: { degree, year, school, location, bullets: [] }
  ],

  // ── INDEX: SKILLS ──────────────────────────────────────────
  skills: {
    technical: [
      { label: "Financial Modelling",    tooltip: "Core skill across all deal work, from startup runway to large-scale syndications" },
      { label: "DCF Analysis",           tooltip: "Applied in feasibility studies and capital raising mandates" },
      { label: "Sensitivity Analysis",   tooltip: "3-scenario models used in live financing decisions" },
      { label: "Valuation",              tooltip: "Delivered across real estate, energy, tech and manufacturing" },
      { label: "Credit Analysis",        tooltip: "Assessed debt capacity and risk for institutional financing" },
      { label: "Due Diligence",          tooltip: "Conducted across multiple business units for growth equity mandates" },
      { label: "Debt & Equity Financing",tooltip: "Structured instruments from syndicated debt to private placements" },
      { label: "Private Placements",     tooltip: "Supported equity offload to institutional investors" }
    ],
    tools: [
      { label: "Excel (Advanced)",      tooltip: "Primary modelling tool across all deal work",          type: "tag" },
      { label: "PowerPoint (Advanced)", tooltip: "Built investor decks and client-facing presentations", type: "tag" },
      { label: "IFRS ↗",               tooltip: "",                                                      type: "tag" },
      { label: "Power BI", tooltip: "Built 5-page event study dashboard from MBA thesis data, 102-firm dataset across chemicals and pharma",  type: "bar", pct: 30 },
      { label: "SAP S/4HANA",          tooltip: "",  type: "bar", pct: 20 }
      // type: "tag" = pill badge | type: "bar" = progress bar (pct: 0-100)
    ],
    soft: [
      { label: "Stakeholder Management",        tooltip: "Managed relationships across clients, regulators and deal teams" },
      { label: "Client Relationships",          tooltip: "Full client lifecycle management from mandate to disbursement" },
      { label: "Cross-functional Collaboration",tooltip: "Coordinated legal, financial and operational teams on transactions" },
      { label: "Presentation & Reporting",      tooltip: "Delivered board-level and investor-facing output" }
    ]
  },

  // ── INDEX: LANGUAGES ───────────────────────────────────────
  languages: [
    { name: "English", level: "C1 · Advanced",   pct: 90  },
    { name: "Bangla",  level: "Native",           pct: 100 },
    { name: "Dutch",   level: "A2 · B1 registered", pct: 30  },
    { name: "French",  level: "A1 · Beginner",    pct: 10  }
    // Add more: { name, level, pct: 0-100 }
  ],

  // ── CERTIFICATIONS PAGE ────────────────────────────────────
  certifications: [
    {
      icon: "🇳🇱",
      name: "Dutch Language",
      issuer: "CVO Encora · NT2 Programme",
      items: [
        { text: "NT2 Richtgraad 1 (Certified · A2)",  sub: "CVO Encora · May 2026", status: "done"    },
        { text: "NT2 Richtgraad 2 / B1 (Registered)", sub: "CVO Encora · 2026",     status: "planned" }
      ]
    },
    {
      icon: "bar-chart-2",
      name: "Power BI",
      issuer: "Microsoft · Pragmatic Works",
      items: [
        { text: "Beginner to Pro Workshop",                    sub: "Pragmatic Works · Sep 2024",  status: "done"     },
        { text: "PL-300: Power BI Data Analyst (In Progress)", sub: "Microsoft Learn · est. 2026", status: "progress" }
      ]
    },
    {
      icon: "monitor",
      name: "SAP S/4HANA",
      issuer: "SAP Training & Certification",
      items: [
        { text: "SAP S/4HANA Fundamentals (In Progress)", sub: "SAP Training · training.sap.com", status: "progress" }
      ]
    },
    {
      icon: "table-2",
      name: "Excel for FP&A",
      issuer: "LinkedIn Learning",
      items: [
        { text: "Excel for Financial Planning & Analysis (In Progress)", sub: "LinkedIn Learning", status: "progress" }
      ]
    },
    {
      icon: "trending-up",
      name: "FP&A Professional (FPAP)",
      issuer: "Corporate Finance Institute",
      items: [
        { text: "Financial Planning & Analysis Professional (Planned)", sub: "CFI · corporatefinanceinstitute.com", status: "planned" }
      ]
    }
    // status options: "done" | "progress" | "planned"
  ],

  // ── PUBLICATIONS PAGE ──────────────────────────────────────
  publications: {
    thesis: {
      title:       "Long-run performance effects of joint ventures: A study on European chemical and pharmaceutical firms",
      institution: "KU Leuven",
      year:        "2025",
      degree:      "Master of Business Administration, Corporate Finance Track",
      honour:      "Cum Laude",
      pdf:         "https://lib.is/lbsn9994646620801471",
      projectSlug: "jv-long-run-performance",
      abstract:    "This study examines whether European parent firms engaging in joint ventures (chemical vs. pharmaceutical; 1998 to 2019) generate long-term abnormal returns. 36-month BHARs were computed for 102 firms and regression analysis was applied to test the role of profitability (ROA) and R&D intensity. Results show chemicals outperform over three years while pharma does not (difference not significant), and a skewness-adjusted test confirms no significant abnormal returns overall. ROA predicts BHAR in pharma (not chemicals), while R&D shows a weak negative relationship in pharma, suggesting investors may prioritize operational efficiency over R&D spend in that sector."
    },
    papers: [
      {
        title:    "Factors Affecting the Success of Female Business Entrepreneurs in Bangladesh",
        authors:  "Anindya Mutsuddy",
        venue:    "SSRN",
        date:     "December 2019 (posted March 2023)",
        url:      "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4381557",
        abstract: "This study examines the factors driving the success of female entrepreneurs in Bangladesh, drawing on survey data from 177 business owners. Using factor analysis and multivariate regression, it identifies key success drivers including efficiency in handling unexpected events, family support, technical skills, and leadership style. This paper represents my foundational exposure to independent research, applying quantitative methods to a real-world economic question before formal postgraduate training."
      }
    ]
  },

  // ── BLOG PAGE ──────────────────────────────────────────────
  blog: [
    {
      title:   "102 Firms, 21 Years, One Dashboard",
      slug:    "102-firms-21-years-one-dashboard",
      date:    "March 2026",
      excerpt: "I spent a good portion of my MBA writing a thesis only corporate finance academicians and practitioners can understand. This is my attempt to present it to everyone else.",
      tags:    ["Power BI", "M&A", "Corporate Finance", "Event Study"],
      body: `
<p>I spent a good portion of my MBA writing a thesis only corporate finance academicians and practitioners can understand. This is my attempt to present it to everyone else.</p>

<h3>What the Thesis Was Actually About</h3>

<p>Mergers and acquisitions have a well-documented reputation for destroying shareholder value. The logic is straightforward enough: the acquiring firm overpays, integration is harder than expected, and the market prices that in fairly quickly. It is one of the more robust findings in corporate finance.</p>

<p>Joint ventures are a different instrument. Two firms agree to collaborate on something, pool resources, share the risk, and split whatever comes out. No full takeover, no integration headache, no single firm bearing all the downside. The question is whether that more measured form of collaboration actually benefits shareholders over time, or whether it is just a more polite way of destroying value.</p>

<p>That is what the thesis set out to test.</p>

<p>We looked at 102 European parent firms that announced joint ventures between 1998 and 2019. Fifty-six were in chemicals, forty-six in pharmaceuticals. To measure performance, we tracked each firm's stock return over the 36 months following the announcement and compared it to the STOXX Europe 600, the benchmark index for European equities. The gap between the two is what we called the buy-and-hold abnormal return, or BHAR. A positive number means the firm outperformed the market. A negative number means it did not.</p>

<p>Three findings came out of this.</p>

<p>First, chemical firms outperformed the benchmark on average, and pharmaceutical firms underperformed. The gap between sectors was visible, but not large enough to be statistically conclusive. In plain terms: the pattern was there, but the data was not strong enough to call it a rule.</p>

<p>Second, profitability before the joint venture mattered, but only in pharmaceuticals. Firms that entered a JV with a stronger return on assets tended to generate higher abnormal returns over the following three years. In chemicals, the same relationship did not hold. What drives performance in one sector does not necessarily drive it in the other.</p>

<p>Third, and most counterintuitively: in pharmaceuticals, higher research and development spending was associated with lower long-run returns. Not dramatically, and not without caveats, but the direction was consistent. More investment in innovation did not translate into better stock performance. If anything, the opposite appeared to be true.</p>

<p>That last finding is the one worth sitting with. It goes against the intuition that R&amp;D-heavy firms in a science-driven sector should be rewarded for that investment. The data, at least in this sample, suggests the market is more sceptical than that.</p>

<h3>Why I Built the Dashboard</h3>

<p>After completing my MBA, I started looking for analyst roles in corporate finance. Excel alone was not going to be enough. Power BI kept appearing in job descriptions, so I picked it up.</p>

<p><a href="#projects" onclick="window.location.hash='projects'" style="color:var(--gold);font-weight:600;text-decoration:none;border-bottom:1px solid var(--gold)">View the interactive dashboard &rarr;</a></p>

<p>Practice datasets are fine for learning the tool. They are less useful for learning whether you actually understand what you are showing. Using my own thesis data solved that problem in both directions. I knew the content well enough to catch a misleading visual. And I cared about the output enough to keep iterating until it said what I meant.</p>

<p>The goal was not to replicate the thesis in chart form. It was to ask: what is the minimum a non-finance reader needs to see in order to genuinely understand what this research found? That question turned out to be harder than the regression work.</p>

<h3>A Tour of the Dashboard</h3>

<p>The dashboard runs across five pages. Each one builds on the last.</p>

<p><strong>Page 1: The Sample.</strong> Before any findings, here is who we looked at. 102 firms, spread across Europe, spanning industries that are similar on the surface but behave quite differently in practice. Chemical firms in the sample were older, more profitable, and spent less on R&amp;D. Pharmaceutical firms were larger, spent more on R&amp;D, and came in with lower profitability. Those differences matter for what comes next.</p>

<p><strong>Page 2: Something Happens.</strong> When a joint venture is announced, stock prices move. Sometimes sharply. This page shows a handful of individual firm trajectories around announcement dates, compared to the broader market. The point is not to draw conclusions. The point is to ask a question: does whatever is happening here persist over three years? That is what the rest of the dashboard answers.</p>

<p><strong>Page 3: The Long-Run Picture.</strong> Across the full sample, the average BHAR was close to zero and not statistically significant. In plain terms, joint ventures did not produce a reliable positive or negative effect on stock performance overall. But the sector split tells a more interesting story. Chemical firms averaged a positive 4.2% above the benchmark. Pharmaceutical firms averaged negative 2.5%. The gap existed. It just was not large enough, given the sample size, to rule out chance.</p>

<p><strong>Page 4: What Drives Returns.</strong> Profitability going into a joint venture predicts long-run stock performance, but only in pharmaceuticals. A one-unit increase in return on assets corresponded to a meaningful increase in BHAR for pharma firms. The same relationship was absent in chemicals. The implication is that sector context shapes whether firm-level fundamentals translate into market outcomes.</p>

<p><strong>Page 5: The Paradox.</strong> Pharmaceutical firms in this sample spent nearly three times as much on R&amp;D relative to total assets as chemical firms. And yet, higher R&amp;D intensity was associated with lower long-run returns in pharma, not higher. The pattern points toward what the literature calls the mining out hypothesis: at some point, additional R&amp;D investment stops generating proportional returns, and the market appears to know it.</p>

<h3>What I Learned Building It</h3>

<p>Translating regression output into a visual that communicates without equations is a different skill from running the regression in the first place. The numbers I understood. Making them legible to someone without a finance background forced a different kind of thinking.</p>

<p>The most useful constraint was imagining an HR generalist reading the dashboard for four minutes before a hiring decision. Every chart title, every callout, every axis label had to earn its place against that standard. Several charts that felt essential in the first version turned out to be noise. Cutting them made the story cleaner.</p>

<p>The most instructive technical challenge was working out how to represent time-series data that does not share a common calendar axis. Each firm's 36-month window starts on a different date, which means you cannot plot them on a standard timeline without some deliberate reshaping. Solving that forced me to think about how Power BI handles data relationships, which turned out to be the most transferable thing I learned from the project.</p>

<h3>What Is Next</h3>

<p>This dashboard is the first in a pipeline of personal projects, each one pairing a real dataset with a genuine question.</p>

<p>Next up is a deeper look at European M&amp;A activity, built on 25 years of EU merger control data. The question is a simple one: of the thousands of deals that crossed the European Commission's desk between 1990 and 2014, what actually got blocked, and why? More on that soon.</p>

<p>The Power BI certification continues. So does the Dutch.</p>
      `
    },
    {
      title:   "The Spreadsheet Won't Save You",
      slug:    "the-spreadsheet-wont-save-you",
      date:    "March 2026",
      excerpt: "A valuation lesson that spreadsheets can't teach.",
      tags:    ["Power BI", "Valuation", "R&D Capitalisation", "Accounting"],
      body: `
<p>My professor passed me on the second attempt, and I am still not sure he should have.</p>

<p>He is a man I genuinely admire. His academic record is the kind that makes your own CV feel like a rough draft written in crayon. He also has, by observable evidence, exceptional taste in watches, which in my personal value system counts for a great deal. None of this helped me pass his class the first time around though. Both of those things can be true simultaneously.</p>

<h3>The Problem</h3>

<p>The subject was valuation. Specifically, the part of valuation where accounting choices stop being abstract and start producing completely different numbers depending on which box someone ticked on a form years earlier. R&amp;D capitalisation is the canonical example of this. It sounds technical. It is, in fact, a simple idea dressed up in enough jargon to feel impossible until the moment it does not. In plainer terms, when a firm spends money on research and development, it has two options for how to report that spending. The first is expensing: the full cost hits the income statement immediately and reduces profit today. The second is capitalisation: the spending is treated as an investment, placed on the balance sheet as an asset, and written off gradually over its useful life.</p>

<p>Now, accountants do not capitalise R&amp;D. Under both IFRS and US GAAP, research and development costs are expensed as incurred, full stop. The standard allows capitalisation of development costs only once technical and commercial feasibility are established, and in practice, most pharmaceutical and biotech firms never clear that bar. The uncertainty is too high. The criteria are too strict. So it all goes straight through the income statement.</p>

<p>Analysts, on the other hand, argue that this produces a fundamentally misleading picture of firms that compete on innovation. A drug that takes twelve years and two billion euros to develop is not a cost. It is an investment. Treating it as a cost makes a research-intensive firm look like a struggling business when it may be building one of the most valuable asset bases in its industry. In essence, same cash left the building, same people did the work. The translation, however, is different financial statements, depending entirely on which convention you are using.</p>

<h3>What I Could Do, and What I Could Not</h3>

<p>I came to my MBA from industry. In practice, R&amp;D capitalisation is something I had encountered, understood, and applied. I have built financial models in Excel that adjusted for it. I have read the accounting policy footnotes of annual reports, noted the treatment, and rebuilt the income statement accordingly. I knew what it was. I knew why it mattered. I could do it. What I could not do, it turned out, was do it with a pen, paper, and a calculator while a clock ticked and a professor watched.</p>

<p>Those are not the same skill. In Excel, the model checks itself. The cells either balance or they do not. You can see immediately when something is wrong. You fix it, move on, and the output updates automatically. On paper, there is no such feedback. Each step has to be right before the next step means anything. The intermediate workings have to be legible. The logic has to be shown. All of it has to happen faster than your anxiety about whether any of it is right.</p>

<p>The first time I sat Dr. Wouter&#8217;s exam, I understood the concept. I had applied it in real client work. I simply could not execute it in that format, at that speed, without a spreadsheet doing the arithmetic for me. Failed. Retook. Scraped through. Thank you for the grace, Dr. Wouter. I mean that without any irony whatsoever.</p>

<h3>The Firm</h3>

<p>Transgene SA is a French biotech company. In 2013, it spent EUR 50.1 million on research and development. It generated EUR 15.7 million in revenue. The ratio of R&amp;D to revenue was approximately three to one, which is the kind of number that looks like a typo until you check the source and realise it is not.</p>

<p>The reported EBIT was negative EUR 42.9 million. The firm held roughly EUR 75 million in cash, carried essentially no financial debt, and had approximately 26.5 million shares outstanding. On paper it was a company spending itself into oblivion. The cash buffer was the only reason it was still standing.</p>

<p>There are funds that would completely disregard this company. The flipside being funds built specifically to sit with firms that look ugly on paper and ask what the business is actually worth. They do the work. They restate the financials. They look through the accounting. But they are the exception, and what interests me is what happens to everyone else. To the screen that runs at midnight and throws out every firm with a negative EBIT before a human being has looked at a single line of the annual report.</p>

<p>A reasonable person might ask why Transgene specifically. The honest answer is that its R&amp;D-to-revenue ratio is extreme enough to make the accounting distortion impossible to ignore, and that extreme cases make for clearer illustrations. The less honest answer is that I needed a firm and this one had the right numbers, and I&#8217;ve known of its numbers from my thesis work.</p>

<h3>The Numbers</h3>

<p><em>Sources: Transgene SA official press releases and AMF filings. Balance sheet figures estimated from public summaries.</em></p>

<p><strong>Transgene SA: Selected Financials (EUR thousands, base year 2013)</strong></p>

<table style="width:100%;border-collapse:collapse;font-size:0.83rem;margin:16px 0 24px;">
  <thead>
    <tr style="background:var(--navy);color:var(--white);">
      <th style="padding:9px 14px;text-align:left;font-weight:600;border-radius:6px 0 0 0;">Item</th>
      <th style="padding:9px 14px;text-align:right;font-weight:600;border-radius:0 6px 0 0;">EUR thousands</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background:rgba(201,168,76,0.12);">
      <td colspan="2" style="padding:7px 14px;font-weight:700;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.09em;color:var(--gold);">Income Statement</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Revenue</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">15,735</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">R&amp;D Expenses</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">50,063</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">EBIT (reported)</td>
      <td style="padding:7px 14px;text-align:right;color:#e53e3e;font-weight:600;">(42,858)</td>
    </tr>
    <tr style="background:rgba(201,168,76,0.12);">
      <td colspan="2" style="padding:7px 14px;font-weight:700;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.09em;color:var(--gold);">Historical R&amp;D: Research Asset Inputs</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">2009</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">30,934</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">2010</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">40,181</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">2011</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">48,679</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">2012</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">48,700</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">2013</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">50,063</td>
    </tr>
    <tr style="background:rgba(201,168,76,0.12);">
      <td colspan="2" style="padding:7px 14px;font-weight:700;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.09em;color:var(--gold);">Balance Sheet (estimated)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Cash &amp; Equivalents</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">75,000</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">Financial Debt</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">0</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Book Value of Equity</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">95,000</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">Shares Outstanding (thousands)</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">26,500</td>
    </tr>
    <tr style="background:rgba(201,168,76,0.12);">
      <td colspan="2" style="padding:7px 14px;font-weight:700;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.09em;color:var(--gold);">Operational Inputs</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Reported Capex</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">2,500</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">Reported D&amp;A</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">1,200</td>
    </tr>
    <tr>
      <td style="padding:7px 14px;color:var(--text);">Delta Non-cash NWC</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">500</td>
    </tr>
  </tbody>
</table>

<p><strong>WACC Assumptions (bottom-up, base year 2013)</strong></p>

<table style="width:100%;border-collapse:collapse;font-size:0.83rem;margin:16px 0 24px;">
  <thead>
    <tr style="background:var(--navy);color:var(--white);">
      <th style="padding:9px 14px;text-align:left;font-weight:600;border-radius:6px 0 0 0;">Input</th>
      <th style="padding:9px 14px;text-align:right;font-weight:600;border-radius:0 6px 0 0;">Value</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Risk-free rate <span style="font-size:0.72rem;color:var(--text-light);">(French 10-yr OAT, 2013)</span></td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">3.0%</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">Unlevered beta <span style="font-size:0.72rem;color:var(--text-light);">(Damodaran biotech industry)</span></td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">1.41</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Equity Risk Premium <span style="font-size:0.72rem;color:var(--text-light);">(Damodaran implied ERP, France 2013)</span></td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">5.5%</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">Tax rate <span style="font-size:0.72rem;color:var(--text-light);">(French marginal corporate rate)</span></td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">33.3%</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">WACC (high-growth period)</td>
      <td style="padding:7px 14px;text-align:right;font-weight:600;color:var(--navy);">10.7%</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--off-white);">
      <td style="padding:7px 14px;color:var(--text);">WACC (stable period)</td>
      <td style="padding:7px 14px;text-align:right;font-weight:600;color:var(--navy);">8.5%</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border);">
      <td style="padding:7px 14px;color:var(--text);">Terminal growth rate</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">3.0%</td>
    </tr>
    <tr>
      <td style="padding:7px 14px;color:var(--text);">Stable after-tax ROIC</td>
      <td style="padding:7px 14px;text-align:right;color:var(--text);">10.0%</td>
    </tr>
  </tbody>
</table>

<h3>The Flip</h3>

<p>In my model, the capitalisation rate is set to 100 percent and left there. The load-bearing assumption is the amortisation life: how many years does this year&#8217;s R&amp;D spending continue to generate returns?</p>

<p>Three years of useful life produces equity value of negative EUR 11 per share. Nine years produces positive EUR 1.07 per share. Fifteen years produces EUR 3.05. The science did not change between these scenarios. The cash did not change. The number of employees and patents and grams of biological material in cold storage did not change. One number changed, and the firm moved from worthless to worth owning.</p>

<p>The nine-year break-even sits within Damodaran&#8217;s stated credible range for pharmaceutical R&amp;D. It does not require an aggressive assumption to produce a positive valuation. It requires a reasonable one.</p>

<p>It is worth being precise about what is happening below eleven years of amortisation life. At L&#8202;=&#8202;9 and L&#8202;=&#8202;10, equity value is positive because of the EUR 75 million cash buffer, not because operations themselves produce positive value. The value of operations remains negative until L equals eleven. The model discloses this. The dashboard discloses this. I am disclosing it here as well. The cash is real. The disclosure is the point.</p>

<p>This is not investment advice. Transgene is being used as an illustration. The underlying science may or may not have produced returns. I genuinely do not know. I do know that the accounting convention made it look worse than any reasonable set of assumptions would suggest it actually was.</p>

<h3>The Simulator</h3>

<p><a href="#portfolio" onclick="event.preventDefault();window.location.hash='portfolio'" style="color:var(--gold);font-weight:600;text-decoration:none;border-bottom:1px solid var(--gold)">View the simulator →</a></p>

<p>What I built is a single-page Power BI dashboard with one slider. Set the amortisation life anywhere between three and twenty years and watch six KPI cards update simultaneously: amortisation charge, adjusted EBIT, ROIC, stage one growth rate, value of operations, and equity value per share. The equity value card is red when the number is negative and turns teal when it crosses zero. There is a line chart showing the full valuation curve across all eighteen assumptions at once, so the shape of the relationship is always visible regardless of where the slider sits. There is a bar chart comparing GAAP EBIT to adjusted EBIT side by side, the right bar climbing and changing colour as the slider moves.</p>

<p>There was also meant to be a waterfall chart. A waterfall chart shows the bridge from GAAP EBIT through the R&amp;D add-back and the amortisation deduction to the adjusted EBIT result. It is a natural visual for this kind of analysis. Power BI&#8217;s waterfall chart, in its current form, does not agree with this assessment. After approximately two hours of discussion, I replaced it with a bar chart. The bar chart makes the same point. Some battles are not worth having.</p>

<p>Translating the model to a plain CSV was an interesting challenge. Hardcoding numbers is a cardinal sin for any analyst, and I&#8217;ve worn down some of my teeth while doing so. The model now lives in the CSV. Power BI is just the interface. This was an experiment of sorts, to see if I can translate my knowledge into an interactable visual.</p>

<h3>The Thing This Is Actually About</h3>

<p>Financial statements are not a photograph of a business. They are a set of choices about how to represent a business, made by accountants operating under specific rules, in a specific regulatory environment, for a specific set of users.</p>

<p>Analysts who use those statements as direct inputs to valuation models without interrogating the underlying choices are not doing valuation. They are doing arithmetic on numbers someone else selected using conventions someone else designed for purposes that may have nothing to do with estimating intrinsic value.</p>

<p>R&amp;D capitalisation is the clearest illustration of this because the effect is so large, and the convention so blunt. Expense everything immediately and a pharmaceutical company looks like a machine that converts cash into losses. Capitalise the development investment and the same company, in the same year, with the same scientists working on the same drugs, looks like a business that may be building something genuinely valuable.</p>

<p>Neither picture is the truth. Both are approximations. The question is which approximation is more useful for the decision you are trying to make.</p>

<h3>An Acknowledgement</h3>

<p>Dr. Wouter taught this material with rigour, good humour, and what I can only describe as the patient air of someone who has watched many students make exactly the same mistakes and has chosen, as a matter of professional dignity, to remain calm about it.</p>

<p>I failed his class. I retook it. I barely passed. And then I went and built a dashboard about R&amp;D capitalisation for fun, after hours, of my own accord, using the exact methodology from his course material applied to a French biotech company&#8217;s published filings.</p>

<p>I think that says something about the quality of his teaching. He would probably prefer I think it says something about my persistence. We can agree to disagree.</p>

<p>The watch collection, for the record, remains an inspiration.</p>

      `
    }
  ],

  // ── PORTFOLIO PAGE ─────────────────────────────────────────
  portfolio: {

    // ── CLIENT / PROFESSIONAL WORK ──────────────────────────────
    // Anonymise client names. Focus on: what you did, what the output was.
    // Fields: sector, type, tags[], desc, status ("done"|"ongoing")
    client: [
    {
      rawHTML: `<div class="ppk-card" data-project-slug="satellite-township">

  <details>
    <summary style="padding:1.75rem 2.5rem;display:flex;flex-direction:column;gap:0.5rem;position:relative;list-style:none;cursor:pointer;">
      <span class="ppk-toggle-hint"></span>
      <span class="ppk-card-meta">🏗 Real Estate Development &nbsp;·&nbsp; Feasibility &amp; Financing &nbsp;·&nbsp; Bangladesh &nbsp;·&nbsp; 2022</span>
      <span class="ppk-card-title">More Money. More Debt. Pick One.</span>
      <span class="ppk-card-subtitle">A satellite township, a financing gap, and a decision the model couldn't make for them.</span>
      <div class="ppk-tag-row">
        <span class="ppk-tag">Feasibility Study</span>
        <span class="ppk-tag">Project Finance</span>
        <span class="ppk-tag">Financial Modelling</span>
        <span class="ppk-tag">Financing Structure</span>
        <span class="ppk-tag">Bangladesh</span>
        <span class="ppk-tag">Excel</span>
      </div>
    </summary>

    <div class="ppk-divider"></div>

    <div class="ppk-card-body" style="padding:2rem 2.5rem;display:flex;flex-direction:column;gap:2rem;">

      <!-- KPI Strip -->
      <div class="ppk-kpi-strip" style="display:grid;grid-template-columns:repeat(3,1fr);gap:1px;">
        <div class="ppk-kpi">
          <span class="ppk-kpi-number">€325M</span>
          <span class="ppk-kpi-label">Total Revenue</span>
        </div>
        <div class="ppk-kpi">
          <span class="ppk-kpi-number">170 ha</span>
          <span class="ppk-kpi-label">Total Site</span>
        </div>
        <div class="ppk-kpi">
          <span class="ppk-kpi-number">4</span>
          <span class="ppk-kpi-label">Scenarios Modelled</span>
        </div>
      </div>

      <!-- Bars -->
      <div class="ppk-scenario-block">
        <div class="ppk-section-heading">The Trade-Off in Full</div>
        <div class="ppk-bar-group">
          <div class="ppk-bar-row">
            <span class="ppk-bar-label">Base Case: Net Surplus</span>
            <div class="ppk-bar-track">
              <div class="ppk-bar-fill ppk-bar-blue-dim" style="width:56%">€163M</div>
            </div>
          </div>
          <div class="ppk-bar-row">
            <span class="ppk-bar-label">Sensitivity: Net Surplus</span>
            <div class="ppk-bar-track">
              <div class="ppk-bar-fill ppk-bar-blue-full" style="width:100%">€290M</div>
            </div>
          </div>
          <div class="ppk-bar-row">
            <span class="ppk-bar-label">Base Case: Peak Financing</span>
            <div class="ppk-bar-track">
              <div class="ppk-bar-fill ppk-bar-red-dim" style="width:47%">€37M</div>
            </div>
          </div>
          <div class="ppk-bar-row">
            <span class="ppk-bar-label">Sensitivity: Peak Financing</span>
            <div class="ppk-bar-track">
              <div class="ppk-bar-fill ppk-bar-red-full" style="width:60%">€78M</div>
            </div>
          </div>
        </div>
        <p style="font-size:0.75rem; color:#555; font-style:italic;">
          Sensitivity = full land acquisition completed before sales resume. Same project. Different sequence.
        </p>
      </div>

      <!-- Table -->
      <div>
        <div class="ppk-section-heading">Scenario Summary</div>
        <table class="ppk-compare-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Base Case</th>
              <th>Sensitivity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Total Revenue</td>
              <td>€325M</td>
              <td class="ppk-highlight">€325M</td>
            </tr>
            <tr>
              <td>Net Cash Surplus</td>
              <td>€163M</td>
              <td class="ppk-highlight">€290M</td>
            </tr>
            <tr>
              <td>Peak Financing Required</td>
              <td>€37M</td>
              <td class="ppk-highlight">€78M</td>
            </tr>
            <tr>
              <td>Contribution Margin</td>
              <td>~50%</td>
              <td class="ppk-highlight">~50%</td>
            </tr>
            <tr>
              <td>Project Horizon</td>
              <td>6 years</td>
              <td class="ppk-highlight">7 years</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mandate -->
      <div>
        <div class="ppk-section-heading">The Mandate</div>
        <div class="ppk-body-text">
          <p>The plot of land was bigger than 50 Belgian football pitches. A major real estate developer was mid-construction on two satellite township projects on the outskirts of Dhaka, totalling approximately 170 hectares of raw land being acquired in tranches.</p>
          <p>One project was already deep in motion, with over 85% of its residential plots pre-sold. The second had barely broken ground. Between them sat approximately €162M in infrastructure to be built, a financing gap that would peak in Year 4 well before the bulk of sales revenue arrived, and a board that needed a defensible set of numbers before approaching any financing institution.</p>
        </div>
      </div>

      <!-- Work -->
      <div>
        <div class="ppk-section-heading">The Work</div>
        <ul class="ppk-work-list">
          <li>Quarterly revenue projections across approximately 64 hectares of saleable residential and commercial land spread across five development sectors, sold in tranches over six years</li>
          <li>Bottom-up infrastructure cost build across 13 workstreams: sand filling, road and bridge construction, sewerage, drainage, water supply, and a 50 MW electricity distribution grid, with quarterly inflation-adjusted unit costs throughout</li>
          <li>Gap financing module tracking working capital drawdowns, peak disbursement timing, and full repayment schedules at a 10% cost of funds</li>
          <li>Integration of an independently commissioned primary market survey covering 1,000 respondents and nine focus group discussions, used to validate price assumptions and stress-test buyer demand</li>
          <li>Four full scenarios modelled: two pricing assumptions crossed with two sales strategies</li>
        </ul>
      </div>

      <!-- Financing -->
      <div>
        <div class="ppk-section-heading">The Financing Question</div>
        <div class="ppk-body-text">
          <p>The sensitivity scenario made a compelling arithmetic case: borrow more upfront, acquire all land before prices move further, and the incremental surplus more than covers the incremental debt. The question was which financing structure kept average cost of funds below the hurdle rate at which that logic held.</p>
        </div>
        <br/>
        <div class="ppk-financing-grid">
          <div class="ppk-financing-item">
            <div class="ppk-financing-name">Senior Construction Finance</div>
            <div class="ppk-financing-desc">The most available option, secured against land and infrastructure assets. Priced at roughly 10% in the local market at the time. Standard covenants, regular LTV monitoring, drawdown conditions. A reliable floor, not a solution.</div>
          </div>
          <div class="ppk-financing-item">
            <div class="ppk-financing-name">Pre-Sale Receivables Monetisation</div>
            <div class="ppk-financing-desc">The first project's pre-sold EMI payment streams represent a structured receivable with predictable timing. Pledging or discounting these to a bank accelerates cash at below construction-finance rates. The project already self-funds this way, without ever calling it that.</div>
          </div>
          <div class="ppk-financing-item ppk-recommended">
            <div class="ppk-financing-name">Syndicated Loan + Internal Treasury ✦ Recommended</div>
            <div class="ppk-financing-desc">A syndicated facility across two or three local banks, anchored by a first-loss participation from the group's own treasury, gave the developer the ticket size the sensitivity scenario required without handing any single lender full covenant control. The treasury participation reduced the blended cost of funds below the standalone bank rate and signalled enough internal conviction to move the syndicate. It also meant the group retained flexibility on drawdown timing, which mattered given the phased nature of land acquisition. The arithmetic closed. The structure held.</div>
          </div>
        </div>
      </div>

      <!-- Verdict -->
      <div class="ppk-verdict">
        Borrowing more, earlier, was the right call, provided the structure was right. A syndicated loan anchored by internal treasury kept the blended cost of funds below the hurdle rate at which the sensitivity scenario's incremental surplus justified the incremental debt.
        <br/><br/>
        The arithmetic, in the end, was the easy part.
      </div>

      <p class="ppk-footnote">Select figures have been adjusted for confidentiality. Methodologies and outcomes are faithfully represented.</p>

    </div>
  </details>

</div>`
    },
    {
      rawHTML: `<div class="ssl-card">
  <details>
    <summary style="padding:1.75rem 2.5rem;display:flex;flex-direction:column;gap:0.5rem;position:relative;list-style:none;cursor:pointer;">
      <span class="ssl-toggle-hint"></span>
      <span class="ssl-card-meta">&#9881; Specialty Chemicals &nbsp;·&nbsp; Debt Capital Markets &nbsp;·&nbsp; MLA &nbsp;·&nbsp; Bangladesh &nbsp;·&nbsp; 2023</span>
      <span class="ssl-card-title">The Raw Material Was Everywhere. No One Had Used It Yet.</span>
      <span class="ssl-card-subtitle">A greenfield specialty chemicals plant, a two-tranche syndicated facility, and a circular economy story written in rice husk ash.</span>
      <div class="ssl-tag-row">
        <span class="ssl-tag">Debt Arrangement</span>
        <span class="ssl-tag">Syndicated Lending</span>
        <span class="ssl-tag">Project Finance</span>
        <span class="ssl-tag">Information Memorandum</span>
        <span class="ssl-tag">Specialty Chemicals</span>
        <span class="ssl-tag">Bangladesh</span>
      </div>
    </summary>

    <div class="ssl-divider"></div>

    <div class="ssl-card-body" style="padding:2rem 2.5rem;display:flex;flex-direction:column;gap:2rem;">

      <!-- KPI Strip -->
      <div class="ssl-kpi-strip" style="display:grid;grid-template-columns:repeat(3,1fr);gap:1px;">
        <div class="ssl-kpi">
          <span class="ssl-kpi-number">~&#8364;14M</span>
          <span class="ssl-kpi-label">Total Debt Arranged</span>
        </div>
        <div class="ssl-kpi">
          <span class="ssl-kpi-number">23.2%</span>
          <span class="ssl-kpi-label">Project IRR</span>
        </div>
        <div class="ssl-kpi">
          <span class="ssl-kpi-number">~50%</span>
          <span class="ssl-kpi-label">EBITDA Margin</span>
        </div>
        <div class="ssl-kpi">
          <span class="ssl-kpi-number">100%</span>
          <span class="ssl-kpi-label">Import Substitution</span>
        </div>
      </div>

      <!-- Capacity bars -->
      <div>
        <div class="ssl-section-heading">Production Capacity at Full Build-Out</div>
        <div class="ssl-bar-group">
          <div class="ssl-bar-row">
            <span class="ssl-bar-label">Green Precipitated Silica: Phase 1</span>
            <div class="ssl-bar-track">
              <div class="ssl-bar-fill ssl-bar-green-phase1" style="width:32%">4,200 t/yr</div>
            </div>
          </div>
          <div class="ssl-bar-row">
            <span class="ssl-bar-label">Green Precipitated Silica: Phase 1 + 2</span>
            <div class="ssl-bar-track">
              <div class="ssl-bar-fill ssl-bar-green-phase2" style="width:100%">13,200 t/yr</div>
            </div>
          </div>
          <div class="ssl-bar-row">
            <span class="ssl-bar-label">Activated Carbon: Phase 1</span>
            <div class="ssl-bar-track">
              <div class="ssl-bar-fill ssl-bar-teal-phase1" style="width:32%">1,200 t/yr</div>
            </div>
          </div>
          <div class="ssl-bar-row">
            <span class="ssl-bar-label">Activated Carbon: Phase 1 + 2</span>
            <div class="ssl-bar-track">
              <div class="ssl-bar-fill ssl-bar-teal-phase2" style="width:28%">3,700 t/yr</div>
            </div>
          </div>
        </div>
        <p style="font-size:0.75rem; color:#555; font-style:italic; margin-top:0.75rem;">
          Phase 1 targets domestic demand. Phase 2 shifts entirely to export markets.
        </p>
      </div>

      <!-- Facility structure -->
      <div>
        <div class="ssl-section-heading">Facility Structure</div>
        <div class="ssl-phase-grid">
          <div class="ssl-phase-cell">
            <div class="ssl-phase-label">Facility 1: Phase 1</div>
            <div class="ssl-phase-item"><span>Amount</span><span>~&#8364;6.4M</span></div>
            <div class="ssl-phase-item"><span>Tenor</span><span>7 years</span></div>
            <div class="ssl-phase-item"><span>Grace Period</span><span>24 months</span></div>
            <div class="ssl-phase-item"><span>Repayment</span><span>20 equal qtly</span></div>
            <div class="ssl-phase-item"><span>Indicative Rate</span><span>9.00% p.a.</span></div>
            <div class="ssl-phase-item"><span>Debt / Equity</span><span>70 / 30</span></div>
          </div>
          <div class="ssl-phase-cell">
            <div class="ssl-phase-label">Facility 2: Phase 2</div>
            <div class="ssl-phase-item"><span>Amount</span><span>~&#8364;7.0M</span></div>
            <div class="ssl-phase-item"><span>Tenor</span><span>7 years</span></div>
            <div class="ssl-phase-item"><span>Grace Period</span><span>18 months</span></div>
            <div class="ssl-phase-item"><span>Repayment</span><span>24 equal qtly</span></div>
            <div class="ssl-phase-item"><span>Indicative Rate</span><span>9.00% p.a.</span></div>
            <div class="ssl-phase-item"><span>Debt / Equity</span><span>70 / 30</span></div>
          </div>
        </div>
      </div>

      <!-- Mandate -->
      <div>
        <div class="ssl-section-heading">The Mandate</div>
        <div class="ssl-body-text">
          <p>Bangladesh imports 100% of its precipitated silica and activated carbon. Both markets were growing at double digits year-on-year. The raw material to make both products domestically was rice husk ash, a by-product of the country's rice industry, abundant, cheap, and being discarded as agricultural waste.</p>
          <p>A specialty chemicals company with an established sponsor track record in the upstream product had developed the technology to close that loop. They needed a Mandated Lead Arranger to structure and syndicate a two-tranche term loan to finance a greenfield precipitated silica and activated carbon plant, located in a government-designated economic zone with full tax holiday protections.</p>
          <p>We were appointed as MLA. The Information Memorandum and full debt structuring were our mandate.</p>
        </div>
      </div>

      <!-- The Work -->
      <div>
        <div class="ssl-section-heading">The Work</div>
        <ul class="ssl-work-list">
          <li>Structured a two-tranche local currency term loan totalling ~&#8364;14M at a 70/30 debt-equity ratio, with differentiated grace periods and repayment schedules aligned to each phase's production ramp-up timeline</li>
          <li>Prepared the full Information Memorandum for syndication, covering market analysis, technical feasibility, financial projections across a 12-year horizon, risk matrix, and full terms and conditions for both facilities</li>
          <li>Modelled projected financials from construction through full Phase 2 operations: revenue reaching approximately &#8364;15.6M by Year 4, EBITDA margins sustained above 47% across the operating period, and a project IRR of 23.2%</li>
          <li>Documented the economic zone incentive package: tax holidays, uninterrupted utilities, and reduced import duties on capital machinery, all of which were load-bearing assumptions in the returns model</li>
          <li>Structured the security package: first charge on fixed assets, co-payee insurance arrangements, personal sponsor guarantees, and a negative pledge covering both tranches</li>
          <li>Assessed and documented the full circular economy process chain, from agricultural waste feedstock through to two distinct saleable product lines at a combined capacity of 16,900 tonnes per year</li>
        </ul>
      </div>

      <!-- Why the deal made sense -->
      <div>
        <div class="ssl-section-heading">Why the Deal Made Sense</div>
        <div class="ssl-highlight-grid">
          <div class="ssl-highlight-item ssl-green">
            <div class="ssl-highlight-title">Captive market, no domestic competition</div>
            No domestic producer of this product existed. The sponsor's existing customer relationships with multinational industrial buyers transferred directly to the new entity. The sales pipeline preceded the plant.
          </div>
          <div class="ssl-highlight-item ssl-green">
            <div class="ssl-highlight-title">Raw material is agricultural waste</div>
            Rice husk ash costs a fraction of conventional silica feedstock, is available domestically in abundance, and carries no ecological liability. Lower input cost flows directly to margin and is not replicable by importers.
          </div>
          <div class="ssl-highlight-item ssl-teal">
            <div class="ssl-highlight-title">Structural protections from day one</div>
            Location in a government-designated economic zone granted tax holidays, guaranteed utility supply, and reduced import duties on machinery. Structural advantages unavailable to any future competitor operating outside the zone.
          </div>
          <div class="ssl-highlight-item ssl-teal">
            <div class="ssl-highlight-title">Two revenue streams, one process</div>
            Activated carbon is produced as a by-product of precipitated silica manufacturing at minimal additional cost. The second product line is effectively a margin enhancement, not a separate capital commitment.
          </div>
        </div>
      </div>

      <!-- Verdict -->
      <div class="ssl-verdict">
        The deal worked because the numbers did not need to be optimistic. At a 9% cost of debt, a 70/30 leverage structure, and conservative capacity utilisation assumptions, the project IRR of 23.2% left substantial headroom. The captive market position, the raw material cost advantage, and the economic zone protections were not the upside case. They were the base case.
        <br/><br/>
        Bangladesh was importing something it had the ingredients to make. That tends to be a good place to start.
      </div>

      <p class="ssl-footnote">Select figures have been converted from BDT at the prevailing 2023 exchange rate and lightly adjusted for confidentiality. Methodologies and outcomes are faithfully represented.</p>

    </div>
  </details>
</div>`
    },
    ],

    // ── PERSONAL / SELF-INITIATED PROJECTS ─────────────────────
    // embed: paste your Power BI "Publish to Web" URL here when ready.
    //        Set to null to show a placeholder instead.
    // Fields: title, tags[], desc, status, embed (URL string or null)
    personal: [
      {
        title:     "R&D Capitalisation in Power BI: A Dial for Your Thoughts",
        slug:      "r-and-d-capitalisation",
        tags:      ["Power BI", "Valuation", "R&D Capitalisation", "Accounting"],
        desc:      "A Power BI simulator applying R&D capitalisation to a French biotech with a 3:1 R&D-to-revenue ratio. Same firm, same cash; adjust the amortisation life from three to twenty years and watch the company move from worthless to worth owning. Six KPIs updating live across eighteen scenarios.",
        status:    "live",
        blogSlug:  "the-spreadsheet-wont-save-you",
        embed:     "https://app.powerbi.com/view?r=eyJrIjoiNzc0YjRlNTYtNThiNy00YTVkLWIyZjEtYjM1MWJhN2I2OTZiIiwidCI6ImMyYzI2MjIxLTY3ZDctNGUwZC05MDYwLWNmY2EyNjJjYzRmZSIsImMiOjl9"
      },

    ]
  },



  // ── PROJECTS PAGE ───────────────────────────────────────────
  // Research artefacts. Each entry emits a question, method, result, limits and
  // whatever artefacts exist. Classify by what it PRODUCES, not who reads it.
  projects: [
    {
      "slug": "jv-long-run-performance",
      "kicker": "Thesis · Long-run event study",
      "title": "Long-run performance effects of joint ventures",
      "thesisTitle": "Long-run performance effects of joint ventures: A study on European chemical and pharmaceutical firms",
      "question": "This thesis examines the long-term performance of European parent firms engaging in joint ventures, across the chemical and pharmaceutical sectors from 1998 to 2019.",
      "sample": "46 firms for the pharmaceutical sector and 56 firms for the chemical sector, yielding a total sample size 102.",
      "dataSource": "The sample of joint ventures spans the years 1998 to 2019 and was acquired from the secondary database Moody's Orbis M&A database. The monthly stock prices were obtained from the S&P Capital IQ Pro database, and prices that were missing were found using the Compustat Global database. Unqualified accounting data such as the working capital, operating revenue, total assets, and R&D expenses were acquired from Moody's Orbis on a firm-by-firm basis.",
      "stack": [
        "SPSS",
        "Stata",
        "R",
        "Excel"
      ],
      "resultHeadline": {
        "value": "0.012",
        "unit": "",
        "label": "Mean 36-month BHAR, full sample",
        "detail": "Mean difference 0.0117537, t = 0.264, one-sided p = 0.396, 95% interval -0.07646321 to 0.09997053."
      },
      "workedExample": {
        "tableNumber": "",
        "tableTitle": "Construction of the buy-and-hold abnormal return for BASF, announced 20 April 2000",
        "tableNote": "Closing prices in euro; index values in index points. Cumulative factors are rebased to 1.0000 at month 0. BHR, buy-and-hold return; BHAR, buy-and-hold abnormal return.",
        "firm": "BASF",
        "event": "20 April 2000",
        "window": "the 36 months to 30 April 2003",
        "benchmark": "STOXX Europe 600",
        "rows": [
          {
            "m": "0",
            "date": "2000-04-28",
            "price": "23.78",
            "firm": "1.0000",
            "index": "499.73",
            "bench": "1.0000"
          },
          {
            "m": "12",
            "date": "2001-04-30",
            "price": "24.00",
            "firm": "1.0095",
            "index": "442.34",
            "bench": "0.8852"
          },
          {
            "m": "24",
            "date": "2002-04-30",
            "price": "23.77",
            "firm": "1.0000",
            "index": "383.08",
            "bench": "0.7666"
          },
          {
            "m": "36",
            "date": "2003-04-30",
            "price": "19.98",
            "firm": "0.8406",
            "index": "263.62",
            "bench": "0.5275"
          }
        ],
        "arithmetic": [
          {
            "label": "Firm BHR",
            "expr": "0.8406 - 1",
            "value": "-15.94%"
          },
          {
            "label": "Benchmark BHR",
            "expr": "0.5275 - 1",
            "value": "-47.25%"
          },
          {
            "label": "BHAR",
            "expr": "-15.94% - (-47.25%)",
            "value": "+31.31%",
            "total": true
          }
        ],
        "note": "The measure is relative. The shares fell over the window and the abnormal return is still positive, because the benchmark fell further.",
        "chart": {
          "number": "",
          "title": "Cumulative factor, BASF against the STOXX Europe 600",
          "src": "img/basf-cumulative-factors.svg",
          "alt": "Two lines from 1.0000 at month 0: BASF ends at 0.8406 and the index at 0.5275 after 36 months.",
          "note": "Plotted from the four observation points in the table above; the lines join them."
        }
      },
      "method": [
        "The chosen buy and hold window were 36 months after the JV announcement was made.",
        "A 36-month window is convenient for measuring long-term market reactions to JV announcements while helping reduce large noise from corporate events that are not linked to the JV in question, which can be more pronounced in a 48 or 60-month window.",
        "A one-sample t test for the mean BHAR was used to see whether it is statistically different from zero.",
        "An ordinary least squares regression on cross-sectional data was applied to estimate the coefficients on the statistical package SPSS.",
        "A hierarchical regression consisting of separate models is used to test for hypothesis 1b, 2a, 2b and 3.",
        "As a second robustness check, an improved version of a t-test along with its bootstrapped version is used."
      ],
      "estimation": {
        "label": "The analysis in SPSS",
        "paragraphs": [
          "Estimates were produced in SPSS. Descriptives and distributions came from DESCRIPTIVES and EXAMINE, the correlation matrix from CORRELATIONS, and the sector comparison from T-TEST, grouping on the chemical joint venture dummy.",
          "The four models were estimated with REGRESSION, which returns the model summary, the ANOVA table, the coefficients, collinearity diagnostics and residual statistics in one pass. The 24-month window was re-estimated with HC3 robust standard errors, obtained through UNIANOVA with the robust covariance option, and the pharmaceutical model was also re-estimated as a generalised linear model with GENLIN.",
          "The event-time panel was built in SPSS as well: the monthly returns were restructured into event months with VARSTOCASES, and the resulting model data folded back with CASESTOCASE."
        ]
      },
      "eventStudy": [
        "The BHAR approach consists of calculating the cumulative returns for a given stock of a firm and the cumulative returns of a given benchmark index as a product for 36 months, and subtracting the return of the benchmark index from the stock return.",
        "The BHAR is computed using the STOXX Europe 600 index as a benchmark in order to compare how the firm performed in terms of accumulated returns.",
        "After calculating the BHAR for each selected parent firm, the mean BHAR for each sector is computed."
      ],
      "equations": [
        {
          "number": "(1)",
          "label": "Buy-and-hold abnormal return",
          "tex": "\\mathrm{BHAR}=\\Big[\\prod_{t=1}^{36}(1+R_{stock,t})-1\\Big]-\\Big[\\prod_{t=1}^{36}(1+R_{benchmark,t})-1\\Big]"
        },
        {
          "number": "(2)",
          "label": "Sector mean abnormal return",
          "tex": "\\overline{\\mathrm{BHAR}}_{K}=\\frac{1}{N_{K}}\\sum_{i\\in K}\\mathrm{BHAR}_{i}"
        },
        {
          "number": "(6)",
          "label": "One-sample t test of mean BHAR",
          "tex": "t_{BHAR}=\\frac{\\overline{\\mathrm{BHAR}}-\\mu_{0}}{\\sqrt{S^{2}/n}}"
        },
        {
          "number": "(7)",
          "label": "Model 1b",
          "tex": "\\mathrm{BHAR}=\\beta_{0}+\\beta_{1}LN(ParentFirmSize)+\\beta_{2}\\,\\mathrm{ChemicalJVDummy}+\\varepsilon"
        },
        {
          "number": "(8)",
          "label": "Model 2a",
          "tex": "\\mathrm{BHAR}=\\beta_{0}+\\beta_{1}LN(ParentFirmSize)+\\beta_{2}\\,\\mathrm{ParentFirmROA}+\\varepsilon"
        },
        {
          "number": "(9)",
          "label": "Model 2b, chemical sample",
          "tex": "\\mathrm{BHAR}_{chemical}=\\beta_{0}+\\beta_{1}LN(ParentFirmSize)+\\beta_{2}\\,\\mathrm{ParentFirmROA}+\\varepsilon"
        },
        {
          "number": "(10)",
          "label": "Model 3, pharmaceutical sample",
          "tex": "\\mathrm{BHAR}_{pharmaceutical}=\\beta_{0}+\\beta_{1}LN(ParentFirmSize)+\\beta_{2}\\,\\mathrm{ParentFirmROA}+\\beta_{3}\\,\\mathrm{ParentFirmRDIntensity}+\\varepsilon"
        }
      ],
      "variablesTable": {
        "number": "",
        "title": "Variables used in the models",
        "columns": [
          {
            "label": "Variable name",
            "align": "left"
          },
          {
            "label": "Construct",
            "align": "left"
          },
          {
            "label": "Type",
            "align": "left"
          },
          {
            "label": "Numerical nature",
            "align": "left"
          },
          {
            "label": "Operationalized metric",
            "align": "left"
          }
        ],
        "rows": [
          [
            "Parent Firm Age",
            "Firm Experience",
            "Main",
            "Continuous",
            "Difference in years between the JV announcement year and the parent firm's incorporation"
          ],
          [
            "Parent Firm Equity in JV",
            "Ownership in JV",
            "Main",
            "Continuous",
            "Percentage of equity owned by parent firm in the JV"
          ],
          [
            "Parent Firm R&D Intensity",
            "Research investment",
            "Main",
            "Continuous",
            "R&D Intensity = (R&D Expenditure) / (total assets) at fiscal year-end before JV announcement"
          ],
          [
            "Parent Firm Size",
            "Firm operation scale",
            "Control",
            "Continuous",
            "Total assets of the parent firm at fiscal year-end before JV announcement, log-transformed into ln(Total Assets)"
          ],
          [
            "Parent firm return on assets",
            "Profitability",
            "Main",
            "Continuous",
            "ROA = net income / total assets, at the fiscal year-end before the JV announcement"
          ]
        ]
      },
      "result": [
        "The test resulted in failing to reject the null hypothesis (one-sided p value = 0.396), meaning that the difference in mean BHAR of the full sample (n = 102) is not statistically significant. H1a is not supported.",
        "Chemical firms showed a positive mean BHAR (+4.23%) while pharmaceutical firms exhibited a negative mean BHAR (-2.54%), though this difference was statistically insignificant (p value = 0.404). H1b is not supported.",
        "The full sample model, Model 2a, was found to be significant (p value &lt; 0.001), and ROA is significant (p value &lt; 0.001). ROA lost significance in the 24-month window, and it can therefore be concluded that H2a is supported but not robust.",
        "Model 2b showed that ROA in the chemical sector was not significant (p value = 0.13), but it was significant in the pharmaceutical sector (p value = 0.045). H2b is not supported.",
        "The coefficient of R&D intensity in Model 3 was negative and was flagged insignificant (b = -1.74, p value = 0.10). In the 24-month robustness test the same coefficient is negative and insignificant (b = -2.4, p value = 0.167 using HC3 robust standard errors). H3 is partially supported."
      ],
      "tables": [
        {
          "number": "Table 2",
          "title": "Summary of models and hypotheses",
          "columns": [
            {
              "label": "Hypothesis",
              "align": "left"
            },
            {
              "label": "Model",
              "align": "left"
            },
            {
              "label": "Equation",
              "align": "right"
            },
            {
              "label": "Detail",
              "align": "left"
            },
            {
              "label": "Prediction",
              "align": "left"
            }
          ],
          "rows": [
            [
              "H1a",
              "T-Test",
              "6",
              "Overall BHAR",
              "BHARs will yield positive returns"
            ],
            [
              "H1b",
              "1",
              "7",
              "Sectoral BHAR difference",
              "Chemical sector BHAR > Pharmaceutical sector BHAR."
            ],
            [
              "H2a",
              "2a",
              "8",
              "ROA impact on BHAR",
              "Higher pre-JV ROA correlates with higher BHARs."
            ],
            [
              "H2b",
              "2b",
              "9",
              "Sector-specific ROA effect",
              "ROA's impact stronger in chemicals"
            ],
            [
              "H3",
              "3",
              "10",
              "R&D intensity in pharmaceuticals",
              "Higher R&D intensity reduces BHAR in pharma"
            ]
          ]
        },
        {
          "number": "Table 3",
          "title": "Sample distribution",
          "columns": [
            {
              "label": "Sector",
              "align": "left"
            },
            {
              "label": "n",
              "align": "right"
            },
            {
              "label": "Frequency",
              "align": "right"
            }
          ],
          "rows": [
            [
              "Pharmaceutical",
              "46",
              "45.09%"
            ],
            [
              "Chemical",
              "56",
              "54.90%"
            ],
            [
              "Total",
              "102",
              "100%"
            ]
          ]
        },
        {
          "number": "Table 4",
          "title": "Descriptive statistics",
          "columns": [
            {
              "label": "Variable",
              "align": "left"
            },
            {
              "label": "Group",
              "align": "left"
            },
            {
              "label": "Var. type",
              "align": "left"
            },
            {
              "label": "Mean",
              "align": "right"
            },
            {
              "label": "Standard dev.",
              "align": "right"
            },
            {
              "label": "Min",
              "align": "right"
            },
            {
              "label": "Max",
              "align": "right"
            }
          ],
          "rows": [
            [
              "BHAR",
              "Full sample",
              "Dependent",
              "0.01175",
              "0.44912",
              "-1.1595",
              "1.244"
            ],
            [
              "Parent Firm age in years",
              "Full sample",
              "Independent",
              "65.81",
              "52.88",
              "1",
              "153"
            ],
            [
              "Parent Firm Equity in JV",
              "Full sample",
              "Independent",
              "0.48",
              "0.105",
              "0",
              "1"
            ],
            [
              "Parent Firm R&D Intensity",
              "Full sample",
              "Independent",
              "0.05059",
              "0.05957",
              "0.00165",
              "0.39779"
            ],
            [
              "Parent firm size (Total Assets in USD)",
              "Full sample",
              "Independent",
              "29,869,330",
              "34,532,512",
              "67,994",
              "206,914,000"
            ],
            [
              "Return on assets",
              "Full sample",
              "Independent",
              "0.03316",
              "0.10266",
              "-0.54609",
              "0.15758"
            ],
            [
              "BHAR",
              "Pharmaceuticals",
              "Dependent",
              "-0.025498",
              "0.4962544",
              "-1.15951",
              "0.85604"
            ],
            [
              "Parent Firm age in years",
              "Pharmaceuticals",
              "Independent",
              "54.13",
              "54.79",
              "1",
              "153"
            ],
            [
              "Parent Firm Equity in JV",
              "Pharmaceuticals",
              "Independent",
              "0.488",
              "0.088",
              "0.09",
              "0.68"
            ],
            [
              "Parent Firm R&D Intensity",
              "Pharmaceuticals",
              "Independent",
              "0.07863",
              "0.07768",
              "0.0075",
              "0.397"
            ],
            [
              "Parent firm size (Total Assets in USD)",
              "Pharmaceuticals",
              "Independent",
              "35,401,610",
              "30,497,334",
              "98,664",
              "104,672,000"
            ],
            [
              "Return on assets",
              "Pharmaceuticals",
              "Independent",
              "0.00936",
              "0.14199",
              "-0.54609",
              "0.15758"
            ],
            [
              "BHAR",
              "Chemical",
              "Dependent",
              "0.042353",
              "0.4084305",
              "-0.78072",
              "1.24408"
            ],
            [
              "Parent Firm age in years",
              "Chemical",
              "Independent",
              "75.41",
              "49.71",
              "2",
              "149"
            ],
            [
              "Parent Firm Equity in JV",
              "Chemical",
              "Independent",
              "0.575",
              "0.106",
              "0.5",
              "0.65"
            ],
            [
              "Parent Firm R&D Intensity",
              "Chemical",
              "Independent",
              "0.02756",
              "0.01955",
              "0.00165",
              "0.06851"
            ],
            [
              "Parent firm size (Total Assets in USD)",
              "Chemical",
              "Independent",
              "25,324,957",
              "37,178,598",
              "67,994",
              "206,914,000"
            ],
            [
              "Return on assets",
              "Chemical",
              "Independent",
              "0.0527",
              "0.0446",
              "-0.17632",
              "0.129"
            ]
          ]
        },
        {
          "number": "Table 5",
          "title": "Tiered correlation table",
          "columns": [
            {
              "label": "Variable",
              "align": "left"
            },
            {
              "label": "1",
              "align": "right"
            },
            {
              "label": "2",
              "align": "right"
            },
            {
              "label": "3",
              "align": "right"
            },
            {
              "label": "4",
              "align": "right"
            },
            {
              "label": "5",
              "align": "right"
            }
          ],
          "rows": [
            [
              "1. BHAR",
              "1",
              "",
              "",
              "",
              ""
            ],
            [
              "2. ChemicalJV_Dummy",
              "0.076",
              "1",
              "",
              "",
              ""
            ],
            [
              "3. LN_Total_Assets",
              "0.201*",
              "-0.033",
              "1",
              "",
              ""
            ],
            [
              "4. ROA",
              "0.404**",
              "0.211",
              "0.596**",
              "1",
              ""
            ],
            [
              "5. RD_Intensity",
              "-0.357**",
              "-0.429**",
              "-0.357**",
              "-0.576**",
              "1"
            ]
          ],
          "note": "** Correlation is significant at the 0.01 level (2-tailed). * Correlation is significant at the 0.05 level (2-tailed)."
        },
        {
          "number": "Table 6",
          "title": "Hypothesis 1a, one-sample test",
          "columns": [
            {
              "label": "Test Value = 0",
              "align": "left"
            },
            {
              "label": "t",
              "align": "right"
            },
            {
              "label": "df",
              "align": "right"
            },
            {
              "label": "One-Sided p",
              "align": "right"
            },
            {
              "label": "Two-Sided p",
              "align": "right"
            },
            {
              "label": "Mean Difference",
              "align": "right"
            },
            {
              "label": "Lower",
              "align": "right"
            },
            {
              "label": "Upper",
              "align": "right"
            }
          ],
          "rows": [
            [
              "BHAR",
              "0.264",
              "101",
              "0.396",
              "0.792",
              "0.0117537",
              "-0.07646321",
              "0.09997053"
            ]
          ]
        },
        {
          "number": "Table 7",
          "title": "Model 1b, ANOVA, coefficients and model summary",
          "panels": [
            {
              "label": "Panel A. Model summary",
              "columns": [
                {
                  "label": "Model",
                  "align": "left"
                },
                {
                  "label": "R",
                  "align": "right"
                },
                {
                  "label": "R squared",
                  "align": "right"
                },
                {
                  "label": "Adjusted R squared",
                  "align": "right"
                },
                {
                  "label": "Std. error of the estimate",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "1b",
                  "0.217",
                  "0.047",
                  "0.028",
                  "0.4428138"
                ]
              ]
            },
            {
              "label": "Panel B. ANOVA",
              "columns": [
                {
                  "label": "Source",
                  "align": "left"
                },
                {
                  "label": "Sum of squares",
                  "align": "right"
                },
                {
                  "label": "df",
                  "align": "right"
                },
                {
                  "label": "Mean square",
                  "align": "right"
                },
                {
                  "label": "F",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "Regression",
                  "0.961",
                  "2",
                  "0.480",
                  "2.450",
                  "0.091"
                ],
                [
                  "Residual",
                  "19.412",
                  "99",
                  "0.196",
                  "",
                  ""
                ],
                [
                  "Total",
                  "20.373",
                  "101",
                  "",
                  "",
                  ""
                ]
              ]
            },
            {
              "label": "Panel C. Coefficients",
              "columns": [
                {
                  "label": "Variable",
                  "align": "left"
                },
                {
                  "label": "B",
                  "align": "right"
                },
                {
                  "label": "Std. error",
                  "align": "right"
                },
                {
                  "label": "Beta",
                  "align": "right"
                },
                {
                  "label": "t",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "(Constant)",
                  "-0.891",
                  "0.422",
                  "",
                  "-2.111",
                  "0.037"
                ],
                [
                  "LN_Total_Assets",
                  "0.053",
                  "0.025",
                  "0.204",
                  "2.075",
                  "0.041"
                ],
                [
                  "ChemicalJV_Dummy",
                  "0.074",
                  "0.088",
                  "0.082",
                  "0.838",
                  "0.404"
                ]
              ]
            }
          ],
          "note": "Predictors: (Constant), ChemicalJV_Dummy, LN_Total_Assets. Dependent Variable: BHAR."
        },
        {
          "number": "Table 8",
          "title": "Model 2a, ANOVA, coefficients and model summary",
          "panels": [
            {
              "label": "Panel A. Model summary",
              "columns": [
                {
                  "label": "Model",
                  "align": "left"
                },
                {
                  "label": "R",
                  "align": "right"
                },
                {
                  "label": "R squared",
                  "align": "right"
                },
                {
                  "label": "Adjusted R squared",
                  "align": "right"
                },
                {
                  "label": "Std. error of the estimate",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "2a",
                  "0.407",
                  "0.166",
                  "0.149",
                  "0.4142846"
                ]
              ]
            },
            {
              "label": "Panel B. ANOVA",
              "columns": [
                {
                  "label": "Source",
                  "align": "left"
                },
                {
                  "label": "Sum of squares",
                  "align": "right"
                },
                {
                  "label": "df",
                  "align": "right"
                },
                {
                  "label": "Mean square",
                  "align": "right"
                },
                {
                  "label": "F",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "Regression",
                  "3.382",
                  "2",
                  "1.691",
                  "9.851",
                  "0.000"
                ],
                [
                  "Residual",
                  "16.992",
                  "99",
                  "0.172",
                  "",
                  ""
                ],
                [
                  "Total",
                  "20.373",
                  "101",
                  "",
                  "",
                  ""
                ]
              ]
            },
            {
              "label": "Panel C. Coefficients",
              "columns": [
                {
                  "label": "Variable",
                  "align": "left"
                },
                {
                  "label": "B",
                  "align": "right"
                },
                {
                  "label": "Std. error",
                  "align": "right"
                },
                {
                  "label": "Beta",
                  "align": "right"
                },
                {
                  "label": "t",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "(Constant)",
                  "0.209",
                  "0.476",
                  "",
                  "0.439",
                  "0.662"
                ],
                [
                  "LN_Total_Assets",
                  "-0.016",
                  "0.030",
                  "-0.062",
                  "-0.540",
                  "0.591"
                ],
                [
                  "ROA",
                  "1.930",
                  "0.500",
                  "0.441",
                  "3.861",
                  "0.000"
                ]
              ]
            }
          ],
          "note": "Predictors: (Constant), ROA, LN_Total_Assets. Dependent Variable: BHAR."
        },
        {
          "number": "Table 9",
          "title": "Model 2b, ANOVA, coefficients and model summary",
          "panels": [
            {
              "label": "Panel A. Model summary",
              "columns": [
                {
                  "label": "Model",
                  "align": "left"
                },
                {
                  "label": "R",
                  "align": "right"
                },
                {
                  "label": "R squared",
                  "align": "right"
                },
                {
                  "label": "Adjusted R squared",
                  "align": "right"
                },
                {
                  "label": "Std. error of the estimate",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "2b",
                  "0.209",
                  "0.044",
                  "0.008",
                  "0.406"
                ]
              ]
            },
            {
              "label": "Panel B. ANOVA",
              "columns": [
                {
                  "label": "Source",
                  "align": "left"
                },
                {
                  "label": "Sum of squares",
                  "align": "right"
                },
                {
                  "label": "df",
                  "align": "right"
                },
                {
                  "label": "Mean square",
                  "align": "right"
                },
                {
                  "label": "F",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "Regression",
                  "0.401",
                  "2",
                  "0.201",
                  "1.212",
                  "0.306"
                ],
                [
                  "Residual",
                  "8.774",
                  "53",
                  "0.166",
                  "",
                  ""
                ],
                [
                  "Total",
                  "9.175",
                  "55",
                  "",
                  "",
                  ""
                ]
              ]
            },
            {
              "label": "Panel C. Coefficients",
              "columns": [
                {
                  "label": "Variable",
                  "align": "left"
                },
                {
                  "label": "B",
                  "align": "right"
                },
                {
                  "label": "Std. error",
                  "align": "right"
                },
                {
                  "label": "Beta",
                  "align": "right"
                },
                {
                  "label": "t",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "(Constant)",
                  "0.487",
                  "0.661",
                  "",
                  "0.736",
                  "0.465"
                ],
                [
                  "LN_Total_Assets",
                  "-0.034",
                  "0.042",
                  "-0.116",
                  "-0.809",
                  "0.422"
                ],
                [
                  "ROA",
                  "1.999",
                  "1.309",
                  "0.219",
                  "1.527",
                  "0.133"
                ]
              ]
            }
          ],
          "note": "Predictors: (Constant), LN_Total_Assets, ROA. Dependent Variable: BHAR."
        },
        {
          "number": "Table 10",
          "title": "Model 3, ANOVA, coefficients and model summary",
          "panels": [
            {
              "label": "Panel A. Model summary",
              "columns": [
                {
                  "label": "Model",
                  "align": "left"
                },
                {
                  "label": "R",
                  "align": "right"
                },
                {
                  "label": "R squared",
                  "align": "right"
                },
                {
                  "label": "Adjusted R squared",
                  "align": "right"
                },
                {
                  "label": "Std. error of the estimate",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "3",
                  "0.557",
                  "0.310",
                  "0.261",
                  "0.4267088"
                ]
              ]
            },
            {
              "label": "Panel B. ANOVA",
              "columns": [
                {
                  "label": "Source",
                  "align": "left"
                },
                {
                  "label": "Sum of squares",
                  "align": "right"
                },
                {
                  "label": "df",
                  "align": "right"
                },
                {
                  "label": "Mean square",
                  "align": "right"
                },
                {
                  "label": "F",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "Regression",
                  "3.435",
                  "3",
                  "1.145",
                  "6.288",
                  "0.001"
                ],
                [
                  "Residual",
                  "7.647",
                  "42",
                  "0.182",
                  "",
                  ""
                ],
                [
                  "Total",
                  "11.082",
                  "45",
                  "",
                  "",
                  ""
                ]
              ]
            },
            {
              "label": "Panel C. Coefficients",
              "columns": [
                {
                  "label": "Variable",
                  "align": "left"
                },
                {
                  "label": "B",
                  "align": "right"
                },
                {
                  "label": "Std. error",
                  "align": "right"
                },
                {
                  "label": "Beta",
                  "align": "right"
                },
                {
                  "label": "t",
                  "align": "right"
                },
                {
                  "label": "p",
                  "align": "right"
                }
              ],
              "rows": [
                [
                  "(Constant)",
                  "0.388",
                  "0.768",
                  "",
                  "0.506",
                  "0.616"
                ],
                [
                  "LN_Total_Assets",
                  "-0.018",
                  "0.046",
                  "-0.074",
                  "-0.389",
                  "0.699"
                ],
                [
                  "ROA",
                  "1.420",
                  "0.689",
                  "0.406",
                  "2.062",
                  "0.045"
                ],
                [
                  "RD_Intensity",
                  "-1.741",
                  "1.043",
                  "-0.273",
                  "-1.670",
                  "0.102"
                ]
              ]
            }
          ],
          "note": "Predictors: (Constant), RD_Intensity, LN_Total_Assets, ROA. Dependent Variable: BHAR."
        },
        {
          "number": "Table 11",
          "title": "Robustness test, skewness-adjusted t test",
          "columns": [
            {
              "label": "Sector",
              "align": "left"
            },
            {
              "label": "Observed tSA",
              "align": "right"
            },
            {
              "label": "95% Percentile Confidence Interval",
              "align": "left"
            },
            {
              "label": "Conclusion",
              "align": "left"
            }
          ],
          "rows": [
            [
              "Pharmaceutical",
              "-0.35",
              "(-2.50, 2.10)",
              "Insignificant BHARs"
            ],
            [
              "Chemical",
              "0.8",
              "(-1.82, 2.51)",
              "Insignificant BHARs"
            ],
            [
              "Full sample",
              "0.26",
              "(-1.91, 2.26)",
              "Insignificant BHARs"
            ]
          ]
        },
        {
          "number": "Table 13",
          "title": "Summary, hypothesis testing",
          "columns": [
            {
              "label": "Hypothesis",
              "align": "left"
            },
            {
              "label": "Detail",
              "align": "left"
            },
            {
              "label": "Prediction",
              "align": "left"
            },
            {
              "label": "Result",
              "align": "left"
            }
          ],
          "rows": [
            [
              "H1a",
              "Positive BHAR for Parent Firms",
              "Parent firms engaging in JVs would exhibit positive BHARs over 3 years",
              "Not supported"
            ],
            [
              "H1b",
              "Sectoral BHAR Difference",
              "Chemical sector BHAR > Pharmaceutical sector BHAR.",
              "Not supported"
            ],
            [
              "H2a",
              "ROA Impact on BHAR",
              "Higher pre-JV ROA correlates with higher BHARs",
              "Partially Supported"
            ],
            [
              "H2b",
              "Sector-Specific ROA Effect",
              "ROA's impact stronger in chemicals",
              "Not supported"
            ],
            [
              "H3",
              "R&D Intensity in Pharma",
              "Higher R&D intensity reduces BHAR in pharma",
              "Partially Supported"
            ]
          ]
        }
      ],
      "robustness": {
        "title": "The 24-month window and the skewness adjustment",
        "paragraphs": [
          "In the pharmaceutical sector, reducing the window to 24 months raises the adjusted R squared to 19% and yields a significant model (p value = 0.006). Compared to the 36-month model, ROA lost significance in the 24-month model. R&D intensity was therefore the only predictor that was flagged as significant in the 24-month pharmaceutical model (p value = 0.026).",
          "In the chemical sector, no predictor was found to be significant. The model was flagged as insignificant (p value = 0.399).",
          "In all three versions of the test, the observed skewness-adjusted test statistic fell within the bootstrapped confidence interval, so the null hypothesis cannot be rejected (95% CI -1.91 to 2.26). Aligning with our original findings, the non-parametric tests confirmed no significant BHARs in either sector nor in the full sample."
        ]
      },
      "limits": [
        "The first limitation is that the sample size for each sector is small and therefore hinders the degree to which reliable inferences can be made.",
        "The second limitation is that the BHAR methodology used is susceptible to confounding events, possibly contaminating the impact of the predictors measured by the model.",
        "Third, the study is prone to model misspecification risk and cross-correlated errors (Kothari and Warner, 1997; Kolari et al., 2018), which could inflate p values reported in the study.",
        "R&D costs could further be narrowed down by stage of development, for example clinical trial phase, which could disentangle the relationship more clearly instead of lumping all R&D costs into one total figure."
      ],
      "repo": null,
      "paper": "https://lib.is/lbsn9994646620801471",
      "blogSlug": "102-firms-21-years-one-dashboard",
      "methodChart": {
        "number": "",
        "title": "The 36-month window and the 24-month robustness window",
        "src": "img/window-timeline.svg",
        "alt": "Two bars from the announcement month: a 36-month window to April 2003 and a nested 24-month window to April 2002.",
        "note": "Both windows start in the month of the announcement."
      },
      "sampleFigure": {
        "label": "Sample",
        "intro": "A search through the Orbis M&A platform yielded a sample size for the chemical sector in the Europe region of 250 parent firms and 112 parent firms for the pharmaceutical sector.",
        "chart": {
          "number": "",
          "title": "How the sample was built",
          "src": "img/sample-funnel.svg",
          "alt": "Three stages: 250 chemical and 112 pharmaceutical parent firms from the Orbis M&A search, 149 and 100 in the preliminary sample, 56 and 46 in the final sample, 102 in all.",
          "note": "Parent firms that were not publicly listed or could not be corroborated through news announcements were excluded before the preliminary sample. The final sample follows verification of each joint venture by checking multiple news sources."
        }
      }
    }
  ],

  // ── BLOG: PINNED READS ─────────────────────────────────────
  // Add articles, essays or Substacks you've read and want to share.
  // Fields: title, source, url, tag, date, note (your 1-2 sentence take)

  reads: [
    {
      title:  "The Best Venture Firm You've Never Heard Of",
      source: "The Generalist",
      url:    "https://www.generalist.com/p/hummingbird",
      tag:    "Venture Capital",
      date:   "Dec 2023",
      note:   "A good reminder that conviction and discipline compound quietly."
    },
    {
      title:  "AI and The Burden of Knowledge",
      source: "The Generalist",
      url:    "https://www.generalist.com/p/ai-and-the-burden-of-knowledge",
      tag:    "AI · Markets",
      date:   "Jun 2023",
      note:   "What skills truly remain valuable? For AI does not age or forget."
    }
  ],

};