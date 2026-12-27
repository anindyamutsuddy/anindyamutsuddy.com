# anindyamutsuddy.com: 27 December 2026

A static rebuild of the personal site. The folder is the whole site: upload its
contents to the repository root when it is ready to publish.

## Structure

| Path | Page |
|---|---|
| `index.html` | About, with five tabs: Research, Code, Writings, Credentials, Lab Notes |
| `jv-long-run-performance.html` | MBA (MSc) thesis: worked example, figures, tables and limits |
| `code/companies-house-parser.html` | Reading Companies House iXBRL with ixbrlparse |
| `code/companies-house-parser-independent.html` | An independent parser for the same 260,255 filings |
| `writings/more-money-more-debt.html` | Client case study: satellite township |
| `writings/raw-material-was-everywhere.html` | Client case study: specialty chemicals |
| `writings/the-spreadsheet-wont-save-you.html` | Essay and live Power BI companion |
| `lab-notes/measurement-note-cost-of-debt.html` | Measurement note: a firm-year cost of debt |
| `lab-notes/where-two-parsers-disagree.html` | Parser comparison: 58 filings in 260,255 |
| `lab-notes/csrd-filing-window.html` | CSRD lab note 1: the filing window on filings.xbrl.org |
| `lab-notes/csrd-filing-package.html` | CSRD lab note 2: inside a filing package |
| `lab-notes/csrd-tagging-gap.html` | CSRD lab note 3: the ESRS tagging gap and the hand-coding route |
| `lab-notes/csrd-conformance-gap-measure.html` | CSRD lab note 4: measuring the conformance gap |
| `lab-notes/csrd-conformance-gap-validation.html` | CSRD lab note 5: validating the conformance gap |
| `lab-notes/csrd-conformance-gap-limits.html` | CSRD lab note 6: limits of the conformance gap |
| `lab-notes/csrd-filing-map.html` | CSRD companion note: national portals, populations and coverage |
| `work-authorization.html` | Belgian work authorisation explainer |
| `404.html` | Not found |

The old pages `writing-102-firms-21-years-one-dashboard.html`,
`writing-the-spreadsheet-wont-save-you.html`, `publications.html`, `projects.html`,
`portfolio.html` and `certifications.html` are redirect stubs so existing links do
not break. The old measurement-note URL redirects to Lab Notes. The 102 Firms
essay is no longer part of the site.

## Content decisions

- One canonical thesis entry lives in Research. The thesis is not repeated under
  Work or Publications; separate Publications/Projects pages were retired.
- The BASF figure lives with the thesis, not on the home page.
- The two client case studies and the R&D Power BI model are under Writings.
- Credentials includes education, selected MBA modules, training statuses, tools,
  languages and work authorisation. The CV itself is request-only; no CV PDF is
  published.
- The SSRN paper lists all six authors. The undergraduate CGPA is 3.51 / 4.00.
- The CSRD working paper is listed in Research with an abstract; no public
  manuscript is linked. The public card attributes the two-year postponement to
  Directive (EU) 2025/794 and records the national exemption after FY2024.
- The Companies House work has two Code pages, a measurement note under Lab Notes
  and a parser comparison there as well.
- Lab Notes is a newest-first chronological list using the version date shown on
  each card, not grouped by project. The CSRD series has six notes covering the
  filing window, package anatomy, the ESRS tagging gap, the measure, validation
  and limits, plus a separate companion note on the legal calendar, national
  filing portals, reporting populations and coverage. The two Companies House
  notes share 14 December and remain in the order measurement note, then parser
  comparison.
- The CSRD series uses public source material. Note 2 names the five Belgian
  pilot issuers and reproduces the X-Fab FY2024 reporting and auditor language
  with attribution. It does not publish package hashes, local paths or the
  working paper's internal feasibility audit.
- Version dates for the first three CSRD notes are 9, 12 and 15 December 2026.
  The six were built on 20 December 2026 and last edited on 27 December 2026.
  The companion note is Version 1.0, dated 27 December 2026. Page "Last edited"
  and sitemap dates record actual page edits, not the version dates.
- Pages changed on 27 December 2026 carry a page-level "Last edited" date and a
  matching sitemap `lastmod`. The earlier version dates are separate.
- Lab Notes pages omit the deck or subtitle under the H1. The home-card summaries
  remain as navigation text.
- Lab Notes report observations, scoped inferences and explicitly labelled design
  proposals. Recommendations and evaluative framing are excluded; there is no
  Implications section. Note 1 closes with Sampling constraints, and the former
  validation-priorities section in Note 5 has been removed.
- Both Code pages use the technical-note structure: scope, data model, processing,
  code map, error analysis, validation and limitations.
- The site does not republish the local `.key` or machine paths from the parser
  working directory.

## Theme

Rosé Pine Dawn, taken from the Obsidian vault snippets:
`rose-pine-dawn.css` and the palette in `colored-folders.css`. Lora is used for
prose and interface text, with JetBrains Mono reserved for code and technical
identifiers. The three thesis figures are inline SVG and use Lora; the source
files are in `img/`.

## How it is built

Plain HTML, CSS and JavaScript. No build step, no framework. `style.css` is the
site stylesheet; `print.css` adds print styles for the measurement note. `site.js`
switches the five home-page tabs. The tabs fall back to a stacked page when
JavaScript is off. The thesis uses the local KaTeX styles and fonts in
`vendor/katex` for its pre-rendered equations.

## Local preview

Run a static server from this folder and open `http://localhost:8000/`:

```
python -m http.server 8000
```

## Publishing

GitHub Pages serves the repository root of `main`; `CNAME` points at the custom
domain and `.nojekyll` must remain. Nothing in this folder has been pushed.
