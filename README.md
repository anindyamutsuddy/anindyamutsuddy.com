# anindyamutsuddy.com

The source of [anindyamutsuddy.com](https://anindyamutsuddy.com), the personal site of Anindya Mutsuddy.

## What is here

| File | Page |
|---|---|
| `index.html` | About, selected work, education, skills, writing |
| `projects.html` | Index of research projects |
| `jv-long-run-performance.html` | MBA thesis: worked example, tables and figures |
| `publications.html` | Thesis and published paper |
| `portfolio.html` | Client mandates and the R&D capitalisation model |
| `certifications.html` | Academic and professional certifications |
| `work-authorization.html` | Belgian work authorization |
| `writing-*.html` | One page per post |

## How it is built

Plain HTML, CSS and JavaScript. No build step and no framework, so every file in this repository is served exactly as it stands.

- `data.js` holds the content.
- `app.js` renders each page from it.
- `layout.js` holds the sidebar and navigation.
- `style.css` and `styles-method.css` hold the styling.
- `img/` holds the figures, as static SVG.

Adding a post or a project means appending an entry to the relevant array in `data.js` and copying an existing page shell, then changing its `data-` attribute, its `<title>` and its canonical link.

## Publishing

GitHub Pages serves this repository from the root of the `main` branch. `CNAME` points the site at the custom domain.

## Contact

anindya.mutsuddy@gmail.com
