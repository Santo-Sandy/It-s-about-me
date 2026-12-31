# Santhosh G (Santo) — 14-Template Portfolio

Interactive portfolio for **Santhosh G (Santo)**, Software Engineer at **Kriyatec**, uniting **14 distinct standalone designs** behind a compact on-demand **Themes** launcher. Every template includes **Light & Dark modes**, a naturally graded **real studio portrait**, the custom sticker logo favicon, **complete experience/education/awards/skills/8-project details**, an interactive **backend-proving engineering lab**, and a live **Terminal** with `theme` switching.

## Included Templates (`Alt+1`–`Alt+9`, `Alt+M` to open picker, `Alt+T` for Light/Dark)

| Access | Template | Visual Style | Backend & Engineering Labs |
| --- | --- | --- | --- |
| `Alt+1` | **Cyber** (`templates/cyber/`) | Obsidian & Cyan/Violet/Emerald (Dark) / Alabaster (Light) | Constellation canvas, **Go/Redis/PostgreSQL Backend Proof Lab**, `SANTO-OS` terminal + Matrix rain, 5-game arcade |
| `Alt+2` | **Dossier** (`templates/dossier/`) | Swiss Monochrome Paper / Charcoal + Deep Oxblood Burgundy | 6-tab Engineering Sandbox (Offline Conflict, Minimax, Rate Limiter, JWT & RBAC Guard, Frontend Debounce & Rollback, **SQL Index & `EXPLAIN`**), ADR drawer, `Ctrl+K` palette, `DOSSIER://CLI` |
| `Alt+3` | **Atelier** (`templates/atelier/`) | Warm Ivory / Espresso + Terracotta & Smoked Walnut / Ochre | Editorial spreads, case-study sheet, sync storyboard, **Redis Cache & Exponential Retry Lab**, Editorial Console |
| `Alt+4` | **Toon** (`templates/toon/`) | Comic pop-art neo-brutalist (Sunday Paper & Midnight Comic) | Speech-bubble hero, comic issue modal, sticker wall, **Request Pipeline Lab**, `TOON-SHELL` |
| `Alt+5` | **Scraper** (`templates/scraper/`) | Newsprint & Warm Carbon structured feed with Burnt Amber | `schema.org/Person` JSON-LD, HTML/JSON/Markdown/CSV view switcher & exports, **Mock REST API Inspector**, `scraper$` CLI |
| `Alt+6` | **Unix** (`templates/unix/`) | Slate charcoal / crisp paper `tmux` 4-pane tiling window manager | Live `htop` bars, **Idempotent Webhook & Dead-Letter Queue Lab**, virtual FS explorer, `zsh` shell, full profile dossier |
| `Alt+7` | **Blueprint** (`templates/blueprint/`) | Architectural slate-navy & drafting vellum CAD sheet | Engineering specs grid, **Distributed Saga & Compensation Rollback Lab**, `dwg>` CLI, full profile dossier |
| `Alt+8` | **Bento** (`templates/bento/`) | Titanium obsidian & signal crimson asymmetric grid | SVG sparkline KPI card, **Round-Robin / Least-Connections Load Balancer Lab**, `ti$` CLI, full profile dossier |
| `Alt+9` | **Zine** (`templates/zine/`) | Editorial risograph newsprint/charcoal with vermilion & steel blue | Cut-paste headers, tilted collage cards, **Read-Replica Lag & Read-Your-Writes Lab**, `zine>` CLI, full profile dossier |
| `theme clay` | **Clay** (`templates/clay/`) | **Claymorphism** — puffy 3D pastel peach / plum-cocoa | Dual inner+outer soft shadows, **SQL `EXPLAIN ANALYZE` & Composite B-Tree Index Lab**, `clay$` shell, full profile dossier |
| `theme glass` | **Glass** (`templates/glass/`) | **Glassmorphism** — draggable frosted aurora desktop windows | Overlapping translucent window manager, **PostgreSQL ACID Transaction Isolation Lab**, `glass$` shell, full profile dossier |
| `theme neo` | **Neu** (`templates/neo/`) | **Neumorphism** — single-surface extruded alabaster / graphite console | Opposing dual shadows, inset wells, LED dials, **Message Queue / Backoff / DLQ Worker Lab**, `neu>` console, full profile dossier |
| `theme skeuo` | **Skeuo** (`templates/skeuo/`) | **Skeuomorphism** — brushed aluminum, brass & walnut studio rack | Corner screws, physical toggle switch, SVG analog error dial, **Circuit Breaker State-Machine Lab**, `rack$` serial, full profile dossier |
| `theme liquid` | **Liquid** (`templates/liquid/`) | **Liquid / Spatial Acrylic** — organic morphing fluid blobs | Specular acrylic sheets, **PostgreSQL Connection Pool & Little's Law Simulator**, `liq$` shell, full profile dossier |

## Separate HR vs. Interview Mode Toggle

All **14 visual themes** stay intact inside the hidden-by-default **Themes** popover (`Alt+M`), while a **separate `HR | Interview` pill toggle** sits right beside it:

- **HR Mode (`Alt+H` or `theme hr`)**: Clean, recruiter-friendly presentation focused on summary, measurable impact (`99.9%` uptime, `+45%` throughput, `-35%` payload, `20+` GitHub repos), hiring snapshot, full experience timeline, education, awards, skills, concise 8-project outcomes, and contact details (heavy labs and technical Q&A stay tucked away).
- **Interview Mode (`Alt+I` or `theme interview`)**: Full technical engineering view unlocking every interactive backend-proving lab across all 14 themes, **14 inspected public GitHub repository deep dives** (`App_Hub`, `access_hub`, `hema-fruits-go`, `hema-fruits-flutter`, `idcard`, `firebase_circle`, `rest_catalog`, `cmp`, `flutter_modules`, `StoreLink`, `Store-link-web`, `trainx`, `TESM & GASCRKNagar`, `E-com`), **6 architecture trade-off deep dives**, and **8 interactive technical interview Q&A accordions**.

## On-Demand Visual Theme Switching

- **Minimal Launcher**: Click **Themes** (or press `Alt+M`) to open the 14-template picker and Light/Dark switch; selecting a template closes the picker automatically while preserving your active `HR` or `Interview` mode.
- **Inside Any Terminal**: Run `theme` (list/status), `theme light`, `theme dark`, `theme toggle`, `theme hr`, `theme interview`, or `theme <template>`.

## View Deterrent Note

`assets/guard.js` disables right-click context menus, image dragging, and common inspection/save shortcuts (`F12`, `Ctrl+Shift+I/J/C/K`, `Ctrl+U/S`, `Cmd+Option+I/J/C/U`), and masks the viewport when a docked desktop inspection panel changes window dimensions. Because browsers must download client-side HTML/CSS/JS to render any web page, this script acts purely as a lightweight casual deterrent and cannot force-close browser developer tools or conceal source files from the browser.

## Running Locally

```bash
python3 -m http.server 4177
```

## Structure

```text
index.html              # Host shell with Themes launcher + separate HR/Interview toggle
switcher.css            # Adaptive launcher, audience toggle & 14-template popover styling
switcher.js             # 14-template router, Alt+1..9 / Alt+M / Alt+T / Alt+H / Alt+I
theme-bridge.js         # Shared iframe sync for Light/Dark, HR/Interview & terminal commands
assets/
  portfolio-data.js     # Canonical experience, edu, awards, 14 repos, architecture & Q&A
  details-section.css   # Theme-adaptive styles for the full profile dossier suite
  audience-mode.css     # HR vs Interview visibility & deep-knowledge panel styles
  details-section.js    # Shared HR/Interview dossier & [data-santo-knowledge] renderer
  guard.js              # Lightweight client-side view deterrent
  logo.png              # Transparent favicon logo (192×192)
  logo-badge.png        # High-resolution logo sticker (512×512)
  portraits/            # 14 naturally graded real studio portraits (<template>.jpg)
templates/
  cyber/ dossier/ atelier/ toon/ scraper/ unix/ blueprint/ bento/ zine/
  clay/ glass/ neo/ skeuo/ liquid/
```
