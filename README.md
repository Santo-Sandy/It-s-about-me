# Santhosh G (Santo) — 9-Template Portfolio

Interactive portfolio for **Santhosh G (Santo)**, Junior Software Engineer at **Kriyatec**, uniting **nine standalone designs** behind a compact on-demand **Themes** launcher. Every template includes **Light & Dark modes**, a custom theme-edited portrait, the custom sticker logo favicon, interactive **frontend & backend engineering labs**, and a working **Terminal** with live `theme` switching.

## Included Templates (`Alt+1` – `Alt+9`, `Alt+M` to open picker, `Alt+T` for Light/Dark)

| Shortcut | Template | Visual Style | Highlights & Labs |
| --- | --- | --- | --- |
| `Alt+1` | **Cyber** (`templates/cyber/`) | Obsidian & Cyan/Violet/Emerald (Dark) / Alabaster (Light) | Constellation canvas, skill gauges, `SANTO-OS` terminal + Matrix rain, 5-game arcade |
| `Alt+2` | **Dossier** (`templates/dossier/`) | Swiss Monochrome Paper / Charcoal + Deep Oxblood Burgundy | 5-tab Engineering Sandbox (Offline Conflict, Minimax, Rate Limiter, **JWT & RBAC Guard**, **Frontend Debounce & Optimistic Rollback**), ADR drawer, `Ctrl+K` palette, `DOSSIER://CLI` terminal |
| `Alt+3` | **Atelier** (`templates/atelier/`) | Warm Ivory / Espresso + Terracotta & Smoked Walnut / Ochre | Editorial spreads, case-study sheet, sync storyboard, **Redis Cache & Exponential Retry Lab**, Editorial Console |
| `Alt+4` | **Toon** (`templates/toon/`) | Cartoon / comic neo-brutalist (Sunday Paper & Midnight Comic) | Speech-bubble hero, halftone portrait, comic issue modal, sticker wall, **Request Pipeline Lab**, `TOON-SHELL` terminal |
| `Alt+5` | **Scraper** (`templates/scraper/`) | Newsprint & Warm Carbon structured feed with Burnt Amber | `schema.org/Person` JSON-LD, HTML/JSON/Markdown/CSV view switcher & exports, **Mock REST API Inspector**, `scraper$` CLI |
| `Alt+6` | **Unix** (`templates/unix/`) | Amber-phosphor CRT & Manila TTY operating shell | Virtual file explorer (`README.md`, `projects.tbl`, `skills.env`, `experience.log`, `profile.json`), **Backend Probe**, `ls`/`cat`/`grep`/`curl` shell |
| `Alt+7` | **Blueprint** (`templates/blueprint/`) | Warm Vellum Linen / Deep Graphite CAD drafting studio | Coordinate grid, **Interactive Request-Flow & Cache Tracer**, project spec sheets, `cad>` terminal |
| `Alt+8` | **Bento** (`templates/bento/`) | Warm Stone / Obsidian Matte modular grid with Burnt Sienna | KPI tiles, **Redis vs DB Benchmark & Debounced Filter Lab**, project grid, integrated `bento$` terminal |
| `Alt+9` | **Zine** (`templates/zine/`) | Risograph crimson & charcoal newsprint broadsheet | Multi-column newspaper layout, **Pressroom Logic Lab**, classifieds stack index, `press>` teletype terminal |

## On-Demand Theme Switching

- **Minimal Launcher**: Only the compact **Themes** button appears in the bottom corner so the full layout stays unobstructed. Click it (or press `Alt+M`) to open the 9-template picker and Light/Dark switch; selecting a template closes the picker automatically.
- **Inside Any Terminal**: Run `theme` (status), `theme light`, `theme dark`, `theme toggle`, or `theme <template>` (`cyber`, `dossier`, `atelier`, `toon`, `scraper`, `unix`, `blueprint`, `bento`, `zine`).

## Running Locally

```bash
python3 -m http.server 4177
```

## Structure

```text
index.html              # Host shell with pre-paint script & hidden-by-default picker
switcher.css            # Adaptive launcher & 9-template popover styling
switcher.js             # 9-template router, Alt+1..9 / Alt+M / Alt+T shortcuts
theme-bridge.js         # Shared iframe sync for Light/Dark & terminal template commands
assets/
  logo.png              # Transparent favicon logo (192×192)
  logo-badge.png        # High-resolution logo sticker (512×512)
  portraits/            # 9 theme-edited portraits (<template>.jpg)
templates/
  cyber/ dossier/ atelier/ toon/ scraper/ unix/ blueprint/ bento/ zine/
```
