# mistermoon.dev

Personal site. React, TypeScript and Vite, styled as a green phosphor terminal. Navigation is entirely by mouse: the title returns home, projects open their own page, papers open as PDFs in a new tab, and project pages have a back button in the bottom right.

- `src/App.tsx` is the whole page: routing, the typewriter animation and the page layout.
- `src/data.ts` holds all the text: about, projects and papers.
- `src/socials.tsx` is the row of social icons in the top right.
- `src/index.css` is all the styling.
- `bazaar-bulletin/` is a standalone application (see below).

## Adding a project

Add an entry to `PROJECTS` in `src/data.ts`. It appears on the home page and gets a page at `#/<id>`. To add a paper, put the PDF in `public/` and add an entry to `PAPERS` (set `project` to list it on that project's page too).

## Applications

Each application is a separate page that shares no code or styling with the terminal site. It lives in its own folder at the repo root with its own `index.html`, and is served at `/<folder>/`.

To add one: create the folder (copy `bazaar-bulletin/` as a starting point), add its name to `APPS` in `vite.config.ts`, add the folder to `include` in `tsconfig.app.json`, and add an entry to `APPLICATIONS` in `src/data.ts`.

The Bazaar Bulletin (`bazaar-bulletin/`):

- `items.ts` defines the `Item` type and the `ITEMS` list. Copy an entry and change it to add an item; it appears on the shelf automatically.
- `board.ts` holds the 10-slot board rules (`canPlace`, `clampStart`).
- `App.tsx` renders the board and shelf and handles the drag and drop.
- `style.css` is its own stylesheet.

## Develop

```
npm install
npm run dev
npm run build
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
