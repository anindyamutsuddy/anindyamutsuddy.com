// Last updated: 4 October 2026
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
      dashboard:   "https://app.powerbi.com/view?r=eyJrIjoiNjRkYjhmNmUtMzI3Mi00OTg5LWI0MDAtMDhmODNlZmFhMWUzIiwidCI6ImMyYzI2MjIxLTY3ZDctNGUwZC05MDYwLWNmY2EyNjJjYzRmZSIsImMiOjl9",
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
      slug:     "jv-long-run-performance",
      kicker:   "Thesis · Long-run event study",
      title:    "Do joint ventures create value for European parent firms?",
      thesisTitle: "Long-run performance effects of joint ventures: A study on European chemical and pharmaceutical firms",
      question: "Do firms announcing European joint ventures earn abnormal returns over the three years that follow, and do pre-announcement profitability and R&D intensity predict those returns?",
      sample:   "102 parent firms (56 speciality chemicals, 46 pharmaceuticals) announcing joint ventures between 1998 and 2019.",
      dataSource: "Announcement data are drawn from Moody's Orbis M&A for 1998 to 2019, from which 249 candidate parents were screened to 102 following listing checks and news verification. Monthly closing prices are taken from S&P Capital IQ Pro, with gaps completed from Compustat Global. Firm-year accounting variables are taken from Moody's Orbis and collected on a firm-by-firm basis.",
      method: [
        "Thirty-six-month buy-and-hold abnormal returns (BHAR) measured against the STOXX Europe 600 and constructed month by month from closing prices.",
        "Johnson's skewness-adjusted t statistic, following Lyon, Barber and Tsai (1999), in preference to a conventional t test, because the distribution of BHARs is skewed.",
        "Cross-sectional ordinary least squares of BHAR on pre-announcement ROA and R&D intensity, estimated on the pooled sample and separately by sector.",
        "Bootstrap inference on the skewness-adjusted statistic, with 1,000 resamples per sector, computed in R."
      ],
      result: [
        "H1a, that parent firms earn positive abnormal returns over three years, is not supported. Mean BHAR is 0.012 (t = 0.264, p = 0.396), which is not distinguishable from zero.",
        "H1b, that chemical parents outperform pharmaceutical parents, is not supported. The chemical subsample averages +4.2% against the benchmark and the pharmaceutical subsample −2.5%, but the difference is not significant (p = 0.404).",
        "H2a, that pre-announcement ROA predicts higher BHAR, is partially supported. The coefficient is positive and significant in the pooled sample (b = 1.93, p < 0.001), but it loses significance when the window is shortened to 24 months.",
        "H2b, that the ROA effect is stronger in chemicals, is not supported. ROA is significant in the pharmaceutical subsample (b = 1.42, p = 0.045) and not in the chemical subsample (b = 2.00, p = 0.133).",
        "H3, that R&D intensity reduces BHAR among pharmaceutical parents, is partially supported. The coefficient is negative (b = −1.74, p = 0.102) and increases in magnitude under a 24-month window."
      ],
      limits: [
        "Sectoral samples are small (56 chemical, 46 pharmaceutical), which limits the power available for the sub-sample tests.",
        "The sectoral difference cannot be distinguished from sampling variation at n = 102; it is a pattern in the data rather than an established finding.",
        "BHARs measured over long horizons are susceptible to confounding corporate events that occur inside the window.",
        "Model misspecification and cross-correlated errors may inflate the reported p values (Kothari and Warner, 1997).",
        "A 36-month window and a single broad European benchmark introduce the event-study biases documented in the long-run performance literature."
      ],
      provenance: "The command record presented below is not a reconstruction. Each SPSS output file stores the Notes attached to the procedures that produced it, and those Notes retain the command and subcommand lines. Thirty output files were examined, from which 170 distinct command lines were recovered. Every line marked [RECOVERED] is quoted from that record. Lines marked [RECONSTRUCTED] were written to join the recovered lines into a runnable program and are not evidence of what was originally executed.",
      eventStudy: [
        "Monthly return. The return on the firm's equity in each month of the window, computed from the monthly closing price as \\(R_t=(P_t-P_{t-1})/P_{t-1}\\).",
        "Cumulative factor. The product of \\((1+R_t)\\) taken over the 36 months from the announcement date, so that the final value embodies the entire window.",
        "Firm holding-period return. The cumulative factor at month 36 less one.",
        "Benchmark holding-period return. The same construction applied to the STOXX Europe 600 index level over the corresponding 36 months.",
        "Abnormal return. The firm's holding-period return less the benchmark's, computed for each firm and then averaged within sector.",
        "Re-anchoring. Because each firm's window begins on its own announcement date, the index series is aligned to that firm's event month rather than shared across the sample."
      ],
      resultHeadline: {
        value: "0.012",
        unit: "",
        label: "Mean 36-month BHAR, pooled sample",
        detail: "t = 0.264, p = 0.396, n = 102. The estimate is not distinguishable from zero."
      },
      equations: [
        {
          number: "(1)",
          label: "Buy-and-hold abnormal return for firm i",
          tex: "\\mathrm{BHAR}_i=\\Big[\\prod_{t=1}^{36}(1+R_{i,t})-1\\Big]-\\Big[\\prod_{t=1}^{36}(1+R_{m,t})-1\\Big]"
        },
        {
          number: "(2)",
          label: "Sector mean abnormal return",
          tex: "\\overline{\\mathrm{BHAR}}_{K}=\\frac{1}{N_{K}}\\sum_{i\\in K}\\mathrm{BHAR}_{i}"
        },
        {
          number: "(3)",
          label: "Skewness-adjusted test statistic",
          tex: "t_{sk}=\\sqrt{n}\\Big(S+\\tfrac{1}{3}\\gamma S^{2}+\\tfrac{1}{6n}\\gamma\\Big),\\qquad S=\\frac{\\bar{x}}{s}"
        },
        {
          number: "(4)",
          label: "Model 1b, estimated by ordinary least squares",
          tex: "\\mathrm{BHAR}_{i}=\\beta_{0}+\\beta_{1}\\ln(\\mathrm{TA}_{i})+\\beta_{2}\\,\\mathrm{Chem}_{i}+\\varepsilon_{i}"
        }
      ],
      workedExample: {
        tableNumber: "Table 1",
        tableTitle: "Construction of the buy-and-hold abnormal return for BASF, announced 20 April 2000",
        tableNote: "Closing prices in euro; index values in index points. Cumulative factors are rebased to 1.0000 at month 0. BHR = buy-and-hold return; BHAR = buy-and-hold abnormal return.",
        firm: "BASF",
        event: "20 April 2000",
        window: "36 months to 30 April 2003",
        benchmark: "STOXX Europe 600",
        rows: [
          { m: "0",  date: "2000-04-28", price: "23.78", firm: "1.0000", index: "499.73", bench: "1.0000" },
          { m: "12", date: "2001-04-30", price: "24.00", firm: "1.0095", index: "442.34", bench: "0.8852" },
          { m: "24", date: "2002-04-30", price: "23.77", firm: "1.0000", index: "383.08", bench: "0.7666" },
          { m: "36", date: "2003-04-30", price: "19.98", firm: "0.8406", index: "263.62", bench: "0.5275" }
        ],
        arithmetic: [
          { label: "Firm BHR", expr: "0.8406 − 1", value: "−15.94%" },
          { label: "Benchmark BHR", expr: "0.5275 − 1", value: "−47.25%" },
          { label: "BHAR", expr: "−15.94% − (−47.25%)", value: "+31.31%", total: true }
        ],
        note: "The firm's holding-period return was −15.94% over the three years, against −47.25% for the benchmark. The abnormal return is positive despite a negative absolute return because the measure is relative: it compares the firm with the market rather than recording whether the firm gained or lost value."
      },
      figures: [
        {
          number: "Figure 1",
          title: "Construction of the buy-and-hold window",
          src: "img/bhar-window.svg",
          alt: "Two lanes, firm and benchmark, running from the announcement month to month 36, with cumulative factors at each end.",
          note: "Both series are rebased to 1.0000 at the announcement month and compounded forward over 36 months. The abnormal return is the difference between the two terminal values."
        },
        {
          number: "Figure 2",
          title: "Calendar time and event time",
          src: "img/window-alignment.svg",
          alt: "Three event windows staggered on a shared calendar, then re-anchored to month zero.",
          note: "Each firm's 36 months begin on its own announcement date, so the event occupies a different position in every series on a shared calendar. Re-anchoring to month zero makes the windows comparable, and required the wide-to-long restructuring recorded in the command record."
        }
      ],
      diagnostics: [
        { name: "Residual normality", why: "Histogram and normal probability plot of the standardised residuals, examined for each estimated model.", cmd: "/RESIDUALS HISTOGRAM(ZRESID) NORMPROB(ZRESID)", ref: "Appendix 1, Tables A1 a to A1 j" },
        { name: "Homoskedasticity plots", why: "Studentised residuals plotted against standardised predicted values to assess dispersion.", cmd: "/SCATTERPLOT=(*ZRESID ,*ZPRED)", ref: "" },
        { name: "White's test", why: "Squared residuals regressed on their own fitted values, giving a White-type test conducted directly rather than through a menu procedure.", cmd: "/DEPENDENT RES1_SQ /METHOD=ENTER PRE_2 pre_2_squared_2.", ref: "Appendix 1, Tables A1 b, A1 f, A1 i" },
        { name: "Breusch–Pagan test", why: "A second heteroskedasticity test, reported alongside White's so that the conclusion does not rest on a single procedure.", cmd: "Squared residuals on the fitted values, chi-squared criterion", ref: "Appendix 1, Table A1 c" },
        { name: "Collinearity", why: "Tolerance and variance inflation factors for every predictor, with an explicit tolerance floor.", cmd: "/STATISTICS COEFF OUTS R ANOVA COLLIN TOL /CRITERIA=TOLERANCE(.0001)", ref: "" },
        { name: "Influence", why: "Leverage values and DFBETA statistics retained for each observation.", cmd: "/SAVE PRED ZPRED RESID ZRESID DFBETA SDBETA", ref: "" },
        { name: "Distributional inspection", why: "Percentiles and extreme values inspected before any test was applied.", cmd: "/PERCENTILES(5,10,25,50,75,90,95) HAVERAGE", ref: "" },
        { name: "Bootstrap inference", why: "The skewness-adjusted statistic resampled 1,000 times per sector, giving confidence intervals that do not rely on asymptotic normality.", cmd: "R, 1,000 resamples per sector", ref: "Appendix 2, Tables A2 m to A2 o" },
        { name: "Linear model cross-check", why: "The specification re-estimated as an analysis of covariance with factors and covariates.", cmd: "UNIANOVA BHAR BY ... WITH RD_Intensity ROA", ref: "" }
      ],
      robustness: {
        title: "The 24-month window",
        paragraphs: [
          "Both models were re-estimated with a shorter buy-and-hold window of 24 months, in order to test whether the results depend on the length of the horizon rather than on the corporate event itself.",
          "Model 2a is the specification most sensitive to the change. The ROA coefficient remains positive but loses significance at 24 months, so the support it offers H2a should be read as conditional on the 36-month horizon.",
          "In the pharmaceutical specification the R&D coefficient remains negative and increases in magnitude from −1.74 to −2.4. The direction predicted by H3 is therefore not reversed by shortening the window."
        ]
      },
      variablesTable: {
        number: "Table 2",
        title: "Variables used in the cross-sectional models",
        columns: [
          { label: "Variable", align: "left" },
          { label: "Construct", align: "left" },
          { label: "Role", align: "left" },
          { label: "Measurement", align: "left" }
        ],
        rows: [
          ["Parent firm age", "Firm experience", "Main", "Years between the JV announcement and the parent firm's incorporation"],
          ["Equity in JV", "Ownership in JV", "Main", "Percentage of equity held by the parent in the joint venture"],
          ["R&D intensity", "Research investment", "Main", "R&D expenditure divided by total assets, at the fiscal year end before announcement"],
          ["Parent firm size", "Operating scale", "Control", "Natural logarithm of total assets, at the fiscal year end before announcement"],
          ["ROA", "Profitability", "Main", "Net income divided by total assets, at the fiscal year end before announcement"]
        ],
        note: "Age and equity share were explored in preliminary specifications and excluded from the reported models on grounds of parsimony and statistical power."
      },
      resultsTable: {
        number: "Table 3",
        title: "Estimated 36-month buy-and-hold abnormal return models",
        panels: [
          {
            label: "Panel A. Model fit",
            columns: [
              { label: "Model", align: "left" },
              { label: "Sample", align: "left" },
              { label: "n", align: "right" },
              { label: "R²", align: "right" },
              { label: "F", align: "right" },
              { label: "p", align: "right" }
            ],
            rows: [
              ["1b", "Full sample", "102", "0.047", "2.450", "0.091"],
              ["2a", "Full sample", "102", "0.166", "9.851", "0.001"],
              ["2b", "Chemical", "56", "0.044", "1.212", "0.306"],
              ["3", "Pharmaceutical", "46", "0.310", "6.288", "0.001"]
            ]
          },
          {
            label: "Panel B. Predictors significant at the 5% level",
            columns: [
              { label: "Model", align: "left" },
              { label: "Predictor", align: "left" },
              { label: "b", align: "right" },
              { label: "p", align: "right" },
              { label: "Sign", align: "right" }
            ],
            rows: [
              ["1b", "Ln total assets", "0.053", "0.041", "+"],
              ["2a", "ROA", "1.93", "0.001", "+"],
              ["3", "ROA", "1.42", "0.045", "+"]
            ]
          }
        ],
        note: "Dependent variable is the 36-month BHAR in every model. Models 2a and 2b share a specification and differ only in the estimation sample. Predictors absent from Panel B are not significant at conventional levels."
      },
      hypothesesTable: {
        number: "Table 4",
        title: "Hypotheses and outcomes",
        columns: [
          { label: "", align: "left" },
          { label: "Prediction", align: "left" },
          { label: "Outcome", align: "left" }
        ],
        rows: [
          ["H1a", "Parent firms earn positive abnormal returns over three years", "Not supported"],
          ["H1b", "Chemical parents outperform pharmaceutical parents", "Not supported"],
          ["H2a", "Higher pre-announcement ROA is associated with higher BHAR", "Partially supported"],
          ["H2b", "The ROA effect is stronger in the chemical sector", "Not supported"],
          ["H3", "Higher R&D intensity reduces BHAR among pharmaceutical parents", "Partially supported"]
        ],
        note: "Partially supported denotes a coefficient in the predicted direction that reaches significance in one specification but not in the corresponding sub-sample."
      },
      codeGroups: [
        {
          title: "The four reported models",
          lines: [
            "/DEPENDENT BHAR",
            "/METHOD=ENTER LN_Total_Assets ChemicalJV_Dummy",
            "/METHOD=ENTER LN_Total_Assets ROA",
            "/METHOD=ENTER LN_Total_Assets ROA RD_Intensity",
            "/STATISTICS COEFF OUTS R ANOVA COLLIN TOL",
            "/CRITERIA=PIN(.05) POUT(.10) TOLERANCE(.0001)"
          ]
        },
        {
          title: "Diagnostics carried out on every model",
          lines: [
            "/RESIDUALS HISTOGRAM(ZRESID) NORMPROB(ZRESID)",
            "/SCATTERPLOT=(*ZRESID ,*ZPRED)",
            "/SAVE PRED ZPRED RESID ZRESID DFBETA SDBETA",
            "/SAVE RESID(RES_1) LEVER(LEV_1)",
            "/PERCENTILES(5,10,25,50,75,90,95) HAVERAGE"
          ]
        },
        {
          title: "Heteroskedasticity test on squared residuals",
          lines: [
            "/DEPENDENT RES1_SQ",
            "/METHOD=ENTER PRE_2 pre_2_squared_2.",
            "/STATISTICS COEFF OUTS R ANOVA"
          ]
        },
        {
          title: "Remedy: robust covariance",
          lines: [
            "/CRITERIA SCALE=MLE COVB=ROBUST PCONVERGE=1E-006(ABSOLUTE) SINGULAR=1E-012 ANALYSISTYPE=3(WALD)",
            "/PRINT CPS DESCRIPTIVES MODELINFO FIT SUMMARY SOLUTION",
            "/METHOD=SSTYPE(3)",
            "/PRINT PARAMETER"
          ]
        },
        {
          title: "Specifications tested and set aside",
          lines: [
            "/METHOD=ENTER LN_Total_Assets ChemicalJV_Dummy LN_Total_Assets_SQ ChemicalJV_Dummy_SQ",
            "/METHOD=ENTER ChemicalJV_Dummy Age_C DomesticJV_Dummy RDInt_C ROA_C LNAssets_C",
            "/METHOD=ENTER RD_Intensity LN_Total_Assets ROA RD_Intensity_SQ ROA_SQ LN_Total_Assets_SQ RDxROA",
            "/METHOD=ENTER ParentFirmRDxChemicalJV DomesticJVxChemicalJV Firm_Equity_stakexChemicalJV"
          ]
        },
        {
          title: "Event-time restructuring",
          lines: [
            "/VARIABLES=BHAR_1 TO BHAR_46",
            "/VARIABLES=BHAR.1.00 TO BHAR.46.00",
            "/VARIABLES=BHAR_Firm1 TO BHAR_FirmN"
          ]
        }
      ],
      codeDownloads: [
        { label: "SPSS analysis syntax (.sps)", href: "code/spss-analysis.sps" },
        { label: "Recovered command record", href: "code/spss-record.md" }
      ],
      stack:    ["SPSS", "Stata", "R", "Excel"],
      repo:     null,
      paper:    "https://lib.is/lbsn9994646620801471",
      dashboard: "https://app.powerbi.com/view?r=eyJrIjoiNjRkYjhmNmUtMzI3Mi00OTg5LWI0MDAtMDhmODNlZmFhMWUzIiwidCI6ImMyYzI2MjIxLTY3ZDctNGUwZC05MDYwLWNmY2EyNjJjYzRmZSIsImMiOjl9",
      blogSlug: "102-firms-21-years-one-dashboard"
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