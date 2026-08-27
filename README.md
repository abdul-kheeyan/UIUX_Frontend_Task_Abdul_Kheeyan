# DroneTV — Redesign

A modern, responsive redesign concept for [dronetv.in](https://www.dronetv.in), built for the IPAGE Group UI/UX Designer & Frontend Developer Internship practical assignment.

> This is an original UI/UX concept inspired by DroneTV's brand and business context (India's drone, GIS and AI ecosystem) — it is **not** a copy of the existing site.

## Project description

DroneTV is repositioned as a "flight console" for India's drone economy: a single place to discover products, get trained and certified, and follow industry news. The design language leans into the subject matter itself — telemetry-style readouts (altitude, GPS, signal), a contour-line map texture, and a beacon-amber / contour-teal color system on an ink-navy "airspace" background — rather than a generic template look.

**Pages included:**

| Page | File | Description |
|---|---|---|
| Home / Landing | `index.html` | Hero, live stats, services, courses, featured content, final CTA |
| Services | `services.html` | Six core services + a 4-step "how it works" process |
| Courses / Training | `courses.html` | Filterable course catalog (Beginner / Intermediate / Advanced / Certification) |
| Login | `login.html` | Split-screen auth form with client-side validation |
| User Dashboard | `dashboard.html` | Sidebar navigation, stat cards, course progress, saved products, certificates, settings |

## Technologies used

- **HTML5** — semantic structure across all 5 pages
- **CSS3** — custom design-token system (CSS variables), CSS Grid & Flexbox, responsive breakpoints, no framework/library
- **JavaScript (vanilla)** — mobile nav toggle, sticky header state, scroll-reveal animation, animated stat counters, course filtering, login form validation, dashboard sidebar collapse and section switching, newsletter form feedback
- **Google Fonts** — Space Grotesk (display), Inter (body), JetBrains Mono (data/telemetry labels)
- No React, Vue, Angular, or any other frontend framework, per the assignment brief.

## How to run the project

No build step or server is required — it's a static site.

**Option 1 — Open directly**
Double-click `index.html` (or any page) to open it in your browser.

**Option 2 — Local server (recommended, avoids any relative-path quirks)**
```bash
# from the project root
python3 -m http.server 8000
# then visit http://localhost:8000
```
or, with Node installed:
```bash
npx serve .
```

Navigate between pages using the header nav (Home, Services, Courses, Login). Logging in from `login.html` with any valid-looking email and a password of 6+ characters will redirect to `dashboard.html`.

## Folder structure

```
dronetv-redesign/
├── index.html
├── services.html
├── courses.html
├── login.html
├── dashboard.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── screenshots/
│   ├── 01_home_desktop.png
│   ├── 02_services_desktop.png
│   ├── 03_courses_desktop.png
│   ├── 04_login_desktop.png
│   ├── 05_dashboard_desktop.png
│   ├── 06_home_mobile.png
│   ├── 07_dashboard_mobile.png
│   └── 08_login_mobile.png
└── README.md
```

## Screenshots

**Desktop**

| Home | Services |
|---|---|
| ![Home desktop](screenshots/01_home_desktop.png) | ![Services desktop](screenshots/02_services_desktop.png) |

| Courses | Login |
|---|---|
| ![Courses desktop](screenshots/03_courses_desktop.png) | ![Login desktop](screenshots/04_login_desktop.png) |

| Dashboard |
|---|
| ![Dashboard desktop](screenshots/05_dashboard_desktop.png) |

**Mobile**

| Home | Dashboard | Login |
|---|---|---|
| ![Home mobile](screenshots/06_home_mobile.png) | ![Dashboard mobile](screenshots/07_dashboard_mobile.png) | ![Login mobile](screenshots/08_login_mobile.png) |

## Responsive behavior

Tested at desktop (1440px), laptop, tablet and mobile (390px) widths:
- Sticky header collapses into a hamburger menu with a full mobile nav panel below 900px
- Card grids reflow from 3–4 columns → 2 → 1 as the viewport narrows
- The dashboard's left sidebar becomes a horizontally scrollable tab bar on mobile so every section stays reachable with no dead-ends
- Hero, stats, and CTA sections stack vertically with no horizontal scrolling or text overflow at any breakpoint

## Figma link

_Add your Figma design + prototype link here before submitting:_
`[https://www.figma.com/make/pKUevQn43XFn2T31HXk3yH/Create-User-Interface?p=f&t=p8PHVHBlCrd4sHqA-0]`

## Live demo link

_Add a live deployment link here if you host this (e.g. GitHub Pages, Netlify, Vercel) — optional:_
`[https://tutu-swirl-28205876.figma.site/]`

## Design notes

- **Color:** ink-navy background (`#0B1220`) with a beacon-amber accent (`#FF7A1A`) for primary actions and a contour-teal accent (`#33D6C0`) for secondary/data emphasis — chosen to echo drone strobe lights and topographic map lines rather than a generic dark theme.
- **Type:** Space Grotesk for headings (technical, geometric), Inter for body copy, JetBrains Mono for telemetry-style labels (altitude, GPS coordinates, stat eyebrows) used throughout as a recurring signature motif instead of generic numbered markers.
- **Accessibility:** visible keyboard focus states, semantic landmarks (`header`, `main`, `footer`, `nav`), reduced-motion support, and form fields with associated labels and inline error messaging.
