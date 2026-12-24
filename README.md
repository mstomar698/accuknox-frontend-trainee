# AccuKnox — CNAPP Dashboard (Front-End Trainee assignment)

A dynamic CNAPP dashboard built from a single JSON definition. Every category
and widget comes from that JSON, and you can add widgets, remove them, and
search across them — all backed by a Redux Toolkit store.

**Live demo:** _(GitHub Pages link — added once Pages finishes its first build)_

## What it does

- **JSON-driven layout.** The whole dashboard (categories → widgets) is
  described in [`src/data/dashboardData.ts`](src/data/dashboardData.ts).
  Categories: *CSPM Executive Dashboard*, *CWPP Dashboard*, *Registry Scan*,
  and a *Ticket* category.
- **Add a widget.** Click any **+ Add Widget** tile (or the **Add Widget +**
  button in the header) to open the side panel. Pick a category tab
  (CSPM / CWPP / Image / Ticket), tick existing widgets to show them, or type a
  **widget name + text** to add a brand-new one to that category.
- **Remove a widget.** The **×** on any widget card removes it, or untick it in
  the side panel's category list.
- **Search.** The top **"Search anything…"** bar filters the widgets shown
  across every category by name or text. The side panel has its own search too.
- **State management.** All add/remove/toggle/search actions go through a Redux
  Toolkit slice ([`src/store/dashboardSlice.ts`](src/store/dashboardSlice.ts)).

## Tech

React + TypeScript + Vite, Redux Toolkit + React-Redux. Charts are plain SVG
(no chart library), so there are no heavy runtime dependencies.

## Run it locally

Requires Node 18+.

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
```

Other scripts:

```bash
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  data/dashboardData.ts     # the JSON the dashboard is built from
  store/
    store.ts                # Redux store
    dashboardSlice.ts       # add / remove / toggle / search reducers
    hooks.ts                # typed useAppSelector / useAppDispatch
  components/
    Dashboard.tsx           # page shell, owns the panel open-state
    Topbar.tsx              # breadcrumb + global search
    Category.tsx            # one category row + its widget grid
    Widget.tsx              # a widget card (donut / bar / empty / text)
    AddWidgetTile.tsx       # the dashed "+ Add Widget" tile
    AddWidgetPanel.tsx      # slide-over panel: tabs, checkboxes, add form
    DonutChart.tsx          # SVG donut
    BarChart.tsx            # stacked horizontal bar
```

## Deployment

Pushed to `main` triggers the GitHub Actions workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the
app and publishes `dist/` to GitHub Pages.
