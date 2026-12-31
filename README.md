# Santhosh G (Santo) — 15-Template Portfolio

Interactive portfolio for **Santhosh G (Santo)**, Software Engineer at **Kriyatec**, uniting **15 distinct standalone designs** behind a compact on-demand **Themes** launcher. Every template includes **Light & Dark modes**, a naturally graded **real studio portrait**, the custom sticker logo favicon, and verified knowledge grounded in `Santo-Sandy`'s public GitHub repositories.

## Included Templates (`Alt+1`–`Alt+9`, `Alt+M` to open picker, `Alt+T` for Light/Dark)

| Access | Template | Visual Style | Highlights & Labs |
| --- | --- | --- | --- |
| `Alt+1` | **Cyber** (`templates/cyber/`) | Obsidian & Cyan/Violet/Emerald (Dark) / Alabaster (Light) | Constellation canvas, **Go/Redis/PostgreSQL Backend Proof Lab**, `SANTO-OS` terminal + Matrix rain, 5-game arcade, repo deep dives & Q&A |
| `Alt+2` | **Dossier** (`templates/dossier/`) | Swiss Monochrome Paper / Charcoal + Deep Oxblood Burgundy | 6-tab Engineering Sandbox (Offline Conflict, Minimax, Rate Limiter, JWT & RBAC Guard, Frontend Debounce & Rollback, **SQL Index & `EXPLAIN`**), ADR drawer, `Ctrl+K` palette, `DOSSIER://CLI`, repo deep dives & Q&A |
| `Alt+3` | **Atelier** (`templates/atelier/`) | Warm Ivory / Espresso + Terracotta & Smoked Walnut / Ochre | Editorial spreads, case-study sheet, sync storyboard, **Redis Cache & Exponential Retry Lab**, Editorial Console, repo deep dives & Q&A |
| `Alt+4` | **Toon** (`templates/toon/`) | Comic pop-art neo-brutalist (Sunday Paper & Midnight Comic) | Speech-bubble hero, comic issue modal, sticker wall, **Request Pipeline Lab**, `TOON-SHELL`, repo deep dives & Q&A |
| `Alt+5` | **Scraper** (`templates/scraper/`) | Newsprint & Warm Carbon structured feed with Burnt Amber | `schema.org/Person` JSON-LD, HTML/JSON/Markdown/CSV view switcher & exports, **Mock REST API Inspector**, `scraper$` CLI, repo deep dives & Q&A |
| `Alt+6` | **Unix** (`templates/unix/`) | Slate charcoal / crisp paper `tmux` 4-pane tiling window manager | Live `htop` bars, **Idempotent Webhook & Dead-Letter Queue Lab**, virtual FS explorer, `zsh` shell, full profile dossier & Q&A |
| `Alt+7` | **Blueprint** (`templates/blueprint/`) | Architectural slate-navy & drafting vellum CAD sheet | Engineering specs grid, **Distributed Saga & Compensation Rollback Lab**, `dwg>` CLI, full profile dossier & Q&A |
| `Alt+8` | **Bento** (`templates/bento/`) | Titanium obsidian & signal crimson asymmetric grid | SVG sparkline KPI card, **Round-Robin / Least-Connections Load Balancer Lab**, `ti$` CLI, full profile dossier & Q&A |
| `Alt+9` | **Zine** (`templates/zine/`) | Editorial risograph newsprint/charcoal with vermilion & steel blue | Cut-paste headers, tilted collage cards, **Read-Replica Lag & Read-Your-Writes Lab**, `zine>` CLI, full profile dossier & Q&A |
| `theme clay` | **Clay** (`templates/clay/`) | **Claymorphism** — puffy 3D pastel peach / plum-cocoa | Dual inner+outer soft shadows, **SQL `EXPLAIN ANALYZE` & Composite B-Tree Index Lab**, `clay$` shell, full profile dossier & Q&A |
| `theme glass` | **Glass** (`templates/glass/`) | **Glassmorphism** — draggable frosted aurora desktop windows | Overlapping translucent window manager, **PostgreSQL ACID Transaction Isolation Lab**, `glass$` shell, full profile dossier & Q&A |
| `theme neo` | **Neu** (`templates/neo/`) | **Neumorphism** — single-surface extruded alabaster / graphite console | Opposing dual shadows, inset wells, LED dials, **Message Queue / Backoff / DLQ Worker Lab**, `neu>` console, full profile dossier & Q&A |
| `theme skeuo` | **Skeuo** (`templates/skeuo/`) | **Skeuomorphism** — brushed aluminum, brass & walnut studio rack | Corner screws, physical toggle switch, SVG analog error dial, **Circuit Breaker State-Machine Lab**, `rack$` serial, full profile dossier & Q&A |
| `theme liquid` | **Liquid** (`templates/liquid/`) | **Liquid / Spatial Acrylic** — organic morphing fluid blobs | Specular acrylic sheets, **PostgreSQL Connection Pool & Little's Law Simulator**, `liq$` shell, full profile dossier & Q&A |
| `theme executive` | **Executive** (`templates/executive/`) | **Focused Minimalist** — Nordic slate porcelain / graphite & royal sapphire | Strictly focused on **Technical Skills** (5 domains), **Projects Worked** (8 builds with domain filters), and **Engineering Knowledge** (14 searchable GitHub repos, 6 architecture deep dives & 8 Q&A accordions) |

## On-Demand Visual Theme Switching

- **Minimal Launcher**: Click **Themes** (or press `Alt+M`) to open the 15-template picker and Light/Dark switch; selecting a template closes the picker automatically.
- **Inside Any Terminal**: Run `theme` (list/status), `theme light`, `theme dark`, `theme toggle`, or `theme <template>` (for example, `theme executive`).

## View Deterrent Note

`assets/guard.js` disables right-click context menus, image dragging, and common inspection/save shortcuts (`F12`, `Ctrl+Shift+I/J/C/K`, `Ctrl+U/S`, `Cmd+Option+I/J/C/U`), and masks the viewport when a docked desktop inspection panel changes window dimensions. Because browsers must download client-side HTML/CSS/JS to render any web page, this script acts purely as a lightweight casual deterrent and cannot force-close browser developer tools or conceal source files from the browser.

## Running Locally

```bash
python3 -m http.server 4177
```

## Structure

```text
index.html              # Host shell with compact Themes launcher
switcher.css            # Adaptive launcher & 15-template popover styling
switcher.js             # 15-template router, Alt+1..9 / Alt+M / Alt+T
theme-bridge.js         # Shared iframe sync for Light/Dark & terminal theme commands
assets/
  portfolio-data.js     # Canonical profile, experience, edu, awards, 14 repos, architecture & Q&A
  details-section.css   # Theme-adaptive styles for profile dossier & knowledge panels
  details-section.js    # Shared dossier & [data-santo-knowledge] renderer
  guard.js              # Lightweight client-side view deterrent
  logo.png              # Transparent favicon logo (192×192)
  logo-badge.png        # High-resolution logo sticker (512×512)
  portraits/            # 15 naturally graded real studio portraits (<template>.jpg)
templates/
  cyber/ dossier/ atelier/ toon/ scraper/ unix/ blueprint/ bento/ zine/
  clay/ glass/ neo/ skeuo/ liquid/ executive/
```
