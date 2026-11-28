# anindyamutsuddy.com

Static site. Five pages plus one page per artefact. No build step; every file
here is exactly what GitHub Pages serves.

```
index.html                     About (+ Writing)
certifications.html            Academic and professional certifications
portfolio.html                 Client mandates and the R&D capitalisation model
projects.html                  Index of research projects
jv-long-run-performance.html   MBA thesis: worked example, tables and figures
publications.html              Thesis and published paper
writing-<slug>.html            One page per post
work-authorization.html        Belgian work authorization (not in the main nav)

style.css     all styling
layout.js     sidebar, nav, scroll progress, scrollspy
app.js        page renderers, reads everything from data.js
data.js       all content
```

## Editing content

Almost all text lives in `data.js`, not in the HTML. Change it there and every
page picks it up.

- New **post**: append to the `blog` array in `data.js`, copy any
  `writing-*.html`, then change three things in the copy: `data-post` on
  `<body>`, the `<title>`, and `rel="canonical"`.
- New **project**: append to the `projects` array, copy
  `jv-long-run-performance.html`, change `data-project`, `<title>`, canonical.

## Pre-flight before publishing

- [x] `pfp.jpg` and `og-image.png` present, so the sidebar portrait and the
      social card resolve.
- [x] `dataSource` is filled in `projects[0]`; the amber "not yet documented"
      note no longer appears.
- [x] The thesis page was rebuilt from the thesis on 28 November 2026: the BASF
      worked example, tables 2 to 11 and 13, and the thesis's own sentences for
      method, results and limitations.
- [ ] `repo` is still `null` in `projects[0]`; there is no public replication
      package.
- [ ] The thesis post still promises "25 years of EU merger control" as next up.
      That project was cut, and the sentence needs replacing.

## Publishing

Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder
`/ (root)`. `CNAME` points the site at `anindyamutsuddy.com`; delete that file
if you'd rather use the `github.io` address, and update the canonical and
`og:url` tags in each page if the domain changes.
