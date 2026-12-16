# anindyamutsuddy.com: 16 December 2026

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
  manuscript is linked.
- The Companies House work has two Code pages, a measurement note under Lab Notes
  and a parser comparison there as well.
- Pages changed on 15 December 2026 carry a page-level "Last edited" date and a
  matching sitemap `lastmod`. The 14 December version dates are separate.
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
