# 2023-wcp

**Live demo** https://unctad-infovis.github.io/2023-wcp/

## About

An indicator dashboard for UNCTAD's World Consumer Protection Map. Shows the number of countries with a consumer protection law, policy-making powers, enforcement powers, cooperation agreements and education initiatives, broken down across five topics (product safety, sustainable consumption, dispute resolution, e-commerce, financial services) as animated circular progress badges. Two of the topics (e-commerce, product safety) are also available as standalone single-indicator embeds for use on other unctad.org pages.

## Embedding

### Full page (all 5 topics)

```html
<script type="module" crossorigin="" src="https://storage.unctad.org/2023-wcp/js/2023-wcp.min.js?v=1"></script>
<link rel="stylesheet" crossorigin="" href="https://storage.unctad.org/2023-wcp/css/2023-wcp.min.css?v=1">
<div class="app-root-2023-wcp" id="app-root-2023-wcp">
  Loading...
</div>
<noscript>Your browser does not support Javascript!</noscript>
```

### Standalone E-commerce indicator

```html
<script type="module" crossorigin="" src="https://storage.unctad.org/2023-wcp/js/2023-wcp.min.js?v=1"></script>
<link rel="stylesheet" crossorigin="" href="https://storage.unctad.org/2023-wcp/css/2023-wcp.min.css?v=1">
<div class="app-root-2023-wcp" id="app-root-2023-wcp_ecommerce">
  Loading...
</div>
<noscript>Your browser does not support Javascript!</noscript>
```

### Standalone Product safety indicator

```html
<script type="module" crossorigin="" src="https://storage.unctad.org/2023-wcp/js/2023-wcp.min.js?v=1"></script>
<link rel="stylesheet" crossorigin="" href="https://storage.unctad.org/2023-wcp/css/2023-wcp.min.css?v=1">
<div class="app-root-2023-wcp" id="app-root-2023-wcp_productsafety">
  Loading...
</div>
<noscript>Your browser does not support Javascript!</noscript>
```

All three variants share the same JS/CSS bundle — only the mounted `id` differs, since `src/jsx/Index.jsx` mounts whichever container is present on the page. Update the `?v=` query parameter to match the current build version to bust the cache.

## Used in

* [World consumer protection map](https://unctad.org/topic/competition-and-consumer-protection/consumer-protection-map)
* [Emerging trends and challenges in consumer product safety](https://unctad.org/publication/emerging-trends-and-challenges-consumer-product-safety)
* [Consumer product safety: New global principles adopted at UN](https://unctad.org/news/consumer-product-safety-new-global-principles-adopted-un)

## Rights of usage

Contact Teemo Tebest.

## How to build and develop

This is a Vite + React project.

* `npm install`
* `npm run start`

Project should start at: http://localhost:8080

For developing please refer to `package.json`

## Files and folders

All public assets go to folder `public`.

All source code goes to folder `src`.

### Mount points

This is a single page with three independent mount points, each rendering a different component — only the ones present on a given host page get mounted (see `src/jsx/Index.jsx`):

| DOM id | Component | Content |
|---|---|---|
| `app-root-2023-wcp` | `src/jsx/App.jsx` | All 5 topics ("Highlighted topics") |
| `app-root-2023-wcp_ecommerce` | `src/jsx/ECommerce.jsx` | E-commerce only |
| `app-root-2023-wcp_productsafety` | `src/jsx/ProductSafety.jsx` | Product safety only |

### How to update

The indicator numbers are hardcoded as props on the `<IndicatorContainer>` elements in `App.jsx`/`ECommerce.jsx`/`ProductSafety.jsx` — there's no data file consumed at runtime.

* See folder [Google Drive folder](https://drive.google.com/drive/u/0/folders/1kWLjaDW9EWkY-s_OEAPg6p85Rg1kCJj9)
  * Replace new data in [Google Drive](https://docs.google.com/spreadsheets/d/1Ndu4zsgcfDLRPR6NLZYJ9RSImLITs_LotuwJDmoL-B8/edit?gid=597152891#gid=597152891) file
    * Keep the heading row when doing the copy paste
  * Download the file and convert the `.csv` file to `.json` and update the 2022-wcp project so the flags-animation gets updated. Use [Mr Data Converter](https://shancarter.github.io/mr-data-converter/)
    * Use `JSON - properties`
    * Fix Maldivas
* Copy paste to replace all the charts in Datawrapper
  * Datawrapper data is in [Google Drive](https://docs.google.com/spreadsheets/d/1tenPbzTOAlwrUZwRnvOdG5MV3LzK7ecsGmMpOHWW8RM/edit?gid=743131870#gid=743131870) and the charts in [Datawrapper](https://app.datawrapper.de/archive/team/unctad/173122)
  * Remember to update the legend in the maps
* Update the indicator numbers directly in `App.jsx`/`ECommerce.jsx`/`ProductSafety.jsx`

## Packages

The following packages are used in this project by default.

### Shared UNCTAD packages

* **@unctad-infovis/general-tools** — shared React components (`ButtonAnchor`, `ButtonShare`, `ChartDataWrapper`, `Image`, `ProgressBar`, `Quote`, `Select`, `Tooltip`, `UNCTADSiteHeader`, `BackToTop`, …), helpers (`BasePath`, `LoadFile`, `CsvToJson`, `FormatNr`, `RoundNr`, `UseIsVisible`, …) and base design-token styles

These packages are published from the [`un-init-project`](https://github.com/unctad-infovis/un-init-project) monorepo to GitHub Packages, so installing needs an `.npmrc` with `@unctad-infovis:registry=https://npm.pkg.github.com` and a `GITHUB_PACKAGES_TOKEN` environment variable.

### Project specific

* **react-markdown** — renders the markdown-formatted links in topic description text

### Build & Dev Server

* **vite** — development server with hot module replacement and production bundler, replaces webpack
* **@vitejs/plugin-react** — adds React and JSX support to Vite

### React

* **react** — UI component library
* **react-dom** — renders React components to the DOM

### Formatter & Linter

* **@biomejs/biome** — formats and lints JS, JSX and CSS files on save, replaces ESLint + Prettier

### Minification

* **terser** — minifies the production JavaScript bundle, removes console.logs in production builds
