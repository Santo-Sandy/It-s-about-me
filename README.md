# Santhosh G (Santo) — Multi-Template Portfolio

Interactive portfolio for **Santhosh G (Santo)**, Junior Software Engineer at **Kriyatec**, uniting **five complete standalone designs** behind a lightweight floating switcher dock. Every template features its own **Light & Dark modes**, smooth load/scroll choreography, and an interactive **Terminal** with live `theme` switching.

## Included Templates

| Shortcut | Template | Visual Style & Palette | Interactive Highlights |
| --- | --- | --- | --- |
| `Alt+1` | **Cyber** (`templates/cyber/`) | Executive Obsidian & Champagne Gold (Dark) / Warm Porcelain & Deep Bronze (Light) | Constellation hero canvas, skill gauges, filterable projects, `SANTO-OS` terminal (with gold glyph cascade), 5-game arcade |
| `Alt+2` | **Dossier** (`templates/dossier/`) | Swiss Monochrome Paper & Charcoal with Deep Oxblood Burgundy accents | Dual Architect/Recruiter lens, slide-over ADR drawer, capability matrix, live sandbox, `Ctrl+K` palette, `DOSSIER://CLI` terminal |
| `Alt+3` | **Atelier** (`templates/atelier/`) | Warm Archival Ivory / Espresso monograph with Terracotta & Smoked Walnut / Ochre | Arched portrait cover, bespoke SVG plates, case-study sheet, offline-sync storyboard, scroll-drawn spine, editorial console |
| `Alt+4` | **Toon** (`templates/toon/`) | Cartoon / comic-book neo-brutalist in Sunday Paper & Midnight Comic (Tangerine, Marigold, Berry Coral, Plum Ink) | Speech-bubble hero, tilted sticker badges, comic issue modal cards, sticker stack wall, 4-panel origin strip, `TOON-SHELL` terminal, postcard form |
| `Alt+5` | **Scraper** (`templates/scraper/`) | Newsprint & Warm Carbon structured feed with Burnt Amber accents | Embedded `schema.org/Person` JSON-LD, `data-field` attributes, live **HTML / JSON / Markdown / CSV** view switcher, Copy/Download exports, Scraper CLI terminal |

## Switching Themes & Templates

- **Floating Dock**: Click any of the 5 template buttons or the **Light / Dark** toggle pill (`Alt+T`). Collapse it into the `Themes (5)` pill anytime.
- **In-Template Toggle**: Clicking the Light/Dark button inside any template keeps the host dock and `localStorage` synchronized automatically via [`theme-bridge.js`](theme-bridge.js).
- **Inside Any Terminal**: Every template includes a working terminal supporting:
  - `theme` — show active template and mode
  - `theme light` / `theme dark` / `theme toggle` — switch color mode live
  - `theme cyber` / `theme dossier` / `theme atelier` / `theme toon` / `theme scraper` — switch portfolio template live

## Running Locally

```bash
python3 -m http.server 4177
```

Open the served root URL to launch all 5 templates with full switching and clipboard export support, or open any directory under `templates/` directly for standalone browsing.

## Structure

```text
index.html          # Unified host shell with pre-paint anti-flash script
switcher.css        # Executive non-blue/green adaptive dock styles
switcher.js         # 5-template router, Alt+1..5 / Alt+T shortcuts, message sync
theme-bridge.js     # Shared iframe bridge for Light/Dark & template switching
profile.jpeg        # Shared portrait asset
icon.jpeg           # Shared favicon asset
templates/
  cyber/            # Executive Obsidian/Gold & Porcelain/Bronze template
  dossier/          # Swiss Monochrome & Oxblood Burgundy template
  atelier/          # Warm Ivory/Espresso & Walnut Editorial template
  toon/             # Cartoon / Comic Neo-Brutalist template
  scraper/          # Structured HTML/JSON/MD/CSV Feed template
```
