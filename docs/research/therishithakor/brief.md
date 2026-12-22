# Reference Analysis & Portfolio Mapping Brief

- **Reference URL:** `https://therishithakor.com/home`
- **Target Identity:** Viswa Dharshan S — Mechatronics & Automation Engineering Student | AI & ML Enthusiast | Developer
- **Host-observed origin:** `https://therishithakor.com` (desktop `1440×900` & mobile `390×844` inspected)

## Source-to-Local Route Map

| Reference Element / Route | Local Destination | Notes |
|---|---|---|
| `/` (`/home` hero + doors + story + footer) | `/` (`src/app/page.tsx`) | Full portfolio adapting the reference architecture, palette, typography, doors wall, odometer story, and rounded dark footer |
| `/web-developer/` etc. sticky stacked cards | `#projects` section + `/projects/[discipline]` (`src/app/projects/[discipline]/page.tsx`) | Interactive discipline rooms accessible from the 5 doors, nav, and footer, plus full inline stacked project deck so all 10 projects are immediately discoverable |
| `dialog.holo` 3D ability card | `ProfileCardModal` component | Interactive 3D tilt/glare engineering profile card for Viswa (no fake numeric skill scores) |
| `.modal` 5-step contact sheet | `ContactModal` component | Clean editorial contact modal with quick copy-email, `mailto:` launcher, and inquiry composer |
| Pull-cord `<canvas>` dark/light switch | `PullCord` component | Fixed top-right physics-driven braided cord toggling `data-mode="dark"` |

## Key Visual Tokens Preserved

- **Font:** `Onest` (loaded via `next/font/google` weights 300–800) + monospace metadata (`Geist Mono` / system mono, `tabular-nums`)
- **Light Mode:** `--background: #E8E4E0`, `--foreground: #1A1818`, `--wall: #DAD4CF`, `--casing: #F2EFEC`, `--card: #F3F0EC`, `--panel: #F0ECE9`, `--footer: #1A1818`
- **Dark Mode:** `--background: #1A1818`, `--foreground: #E8E4E0`, `--wall: #1F1C1C`, `--casing: #3A3434`, `--card: #232020`, `--panel: #221F1F`, `--footer: #0F0E0E`
- **5 Door Discipline Colors:** Deep Navy `#2C3E57`, Plum `#4A3540`, Sage `#7A8670`, Terracotta `#A4552C`, Slate Brass `#5D534A`
- **Architectural Details:** Rounded hero bottom edge (`2rem`) overlapping the doors wall, moulded casing + fluted 3D arched doors with brass nameplates & lever handles, sticky odometer year dial + ambient edge glows in Story section, sticky stacked project cards with desktop bezel mockups, rounded top dark footer (`-2rem` overlap), and floating Back-to-Top SVG progress ring.

## Original Assets Policy

Zero personal photos, names, text, or proprietary assets from `therishithakor.com` are reused. All imagery is newly generated editorial studio artwork saved in `public/images/portfolio/`.
