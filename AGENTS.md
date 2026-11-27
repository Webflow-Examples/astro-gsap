# AGENTS.md

## Developer Commands
- `npm start` – Start local dev server (`astro dev`)
- `npm run check` – Run Astro typecheck (`astro check`)
- `npm run build` – Build production site (`astro build`) — triggers PurgeCSS in production
- `npm run preview` – Preview production build locally

## Architecture & Code Conventions
- **Framework & Icons:** Astro 6 with `@lucide/astro` icon components.
- **Styling (Bootstrap SCSS):**
  - Theme colors map directly onto Bootstrap SCSS variables (`$primary`, `$secondary`, `$dark`, `$body-bg`, etc.) in `src/styles/_variables.scss`. Avoid creating custom SCSS color variables.
  - Use Bootstrap utility classes (`py-5`, `d-flex`) for instance-specific spacing and layout. Centralize universal styling for repeated HTML elements in `src/styles/` SCSS partials (`_base.scss`, `index.scss`).
- **Animations (GSAP):**
  - GSAP modules reside in `src/lib/` (`reveal.js`, `parallax.js`, `tilt3d.js`, `candle.js`) and are imported into the client `<script>` block in `src/layouts/Layout.astro`.
  - Import GSAP and its plugins directly in individual files (e.g., `import { ScrollTrigger } from 'gsap/ScrollTrigger'`). Note: `src/lib/gsap.js` referenced in README does not exist.
- **Production Build Quirks:**
  - `astro.config.mjs` applies PurgeCSS in production (`NODE_ENV === 'production'`), scanning `./src/**/*.astro`. Utility classes applied only via JS in `src/lib/*.js` may be purged unless safely referenced in `.astro` files or defined in SCSS.


**Several MCP Servers available:** Astro Docs MCP, chrome-devtools, composio (this gives access to more mcp servers/tools in my account), gemini-api-docs-mcp & microsoft-learn

## Info
Detailed information about the project can be found at: `docs/`.

## Before writing any code
Take the first option that fully works:
1. Does this need to be built at all? (YAGNI)
2. Already in this codebase? Use it.
3. Does the Bootstrap library already do this? Use it.
4. Does a native platform feature cover it? Use it.
5. Does Astro have a native feature doing/covering it? Use it
6. Does an already-installed dependency solve it? Use it.
7. Can this be one line? Make it one line.
8. Otherwise: the minimum code that works.

## Rules:
- Semantic HTML5 always
- No class constructors in JavaScript — clean, named functions only
- TypeScript only where necessary; keep it minimal
- Centralize design tokens as Bootstrap SCSS variable overrides, not inline styles
- No abstractions that weren't explicitly requested.
- No new dependency if it can be avoided.
- No boilerplate nobody asked for.
- Deletion over addition. Boring over clever. Fewest files possible.
- Question complex requests: "Do you actually need X, or does Y cover it?"
- Pick the edge-case-correct option when two stdlib approaches are the same size, lazy means less code, not the flimsier algorithm.
- Mark intentional simplifications with a `ponytail:` comment. If the shortcut has a known ceiling (global lock, O(n²) scan, naive heuristic), the comment names the ceiling and the upgrade path.

**Not lazy about**: input validation at trust boundaries, error handling that prevents data loss, security, accessibility, the calibration real hardware needs (the platform is never the spec ideal, a clock drifts, a sensor reads off), anything explicitly requested. Lazy code without its check is unfinished: non-trivial logic leaves ONE runnable check behind, the smallest thing that fails if the logic breaks (an assert-based demo/self-check or one small test file; no frameworks, no fixtures). Trivial one-liners need no test.