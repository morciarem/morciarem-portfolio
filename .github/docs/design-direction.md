# Visual Direction & Design Specification — Morci Arem Portfolio

**Portfolio:** `https://www.morciarem.page/`  
**GitHub:** `https://github.com/morciarem/`  
**Target Role:** Werkstudent Softwareentwicklung (Backend & Full-Stack, up to 20h/week)  
**Location:** Passau, Germany  

---

## 1. Visual Direction Exploration

### Concept A: Editorial Engineering
*Inspired by Swiss typographic systems (Josef Müller-Brockmann), architectural monographs, and high-end German industrial design (Braun / Dieter Rams).*
- **Visual Character:** Warm off-white paper canvas (`#F7F6F3`), razor-sharp black ink (`#141413`), asymmetrical 12-column grid, generous negative space, and a single muted industrial accent (Signal Rust or Cobalt). Zero shadows; hierarchy is driven entirely by typographic scale and 1px hairline rules (`#E2E0DB`).
- **Tone:** Cultured, calm, authoritative, deeply intentional.

### Concept B: Technical Minimalism
*Inspired by Stripe Docs, Linear, Vercel, and modern infrastructure tooling.*
- **Visual Character:** Crisp cool-neutral light mode (`#F8FAFC` / `#FFFFFF`) with high-contrast slate ink (`#0F172A`), structured hairline card borders (`#E2E8F0`), subtle monospace metadata (`JetBrains Mono`), and a crisp engineering blue accent (`#1D4ED8`). Sections read like well-documented technical specifications.
- **Tone:** Precise, pragmatic, backend-oriented, systems-focused.

### Concept C: Modern Digital Studio
*Inspired by contemporary European product agencies and creative engineering studios.*
- **Visual Character:** Full-bleed dark-to-light alternating bands, dramatic display typography, large editorial product mockups, and choreographed scroll-linked transitions.
- **Tone:** Expressive, design-led, visual-first.

---

## 2. Strategic Comparison & Recommendation

| Criteria | A. Editorial Engineering | B. Technical Minimalism | C. Modern Digital Studio |
| :--- | :--- | :--- | :--- |
| **German Recruiter Fit** | Very High (signals maturity & restraint) | **Highest** (familiar, scannable, low friction) | Moderate (can feel overly agency/frontend) |
| **Backend & Security Credibility** | High | **Highest** (matches dev-tool aesthetics) | Low-Moderate |
| **Content Readability** | Very High | **Highest** (clear metadata & hierarchy) | Moderate |
| **Implementation Effort (React)** | Low-Medium | **Low** (component-driven, CSS Grid) | High (heavy asset & motion overhead) |
| **Risk of Looking "Generic"** | Very Low | Low (if typography & spacing are strict) | High (if motion isn't spotless) |

### Recommended Direction: **B. Technical Minimalism (with light Swiss Grid discipline)**
For a Master’s student at the University of Passau targeting *Werkstudent Softwareentwicklung* roles in backend, full-stack, and application security, **Technical Minimalism** is the strongest strategic fit.

German engineering managers immediately recognize and trust clean documentation-grade aesthetics. It signals maintainable code, architectural thinking, and maturity over flashiness. Using a **Light Mode primary canvas** prevents the cliché "hacker/neon dark mode" look and ensures effortless readability on office monitors and laptops during recruiting reviews.

---

## 3. Complete Visual Design System

### Color Palette (HEX)

| Token Name | CSS Variable | HEX Value | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Primary** | `--bg-canvas` | `#F8FAFC` | Main page background (soft cool gray) |
| **Surface Elevated** | `--bg-surface` | `#FFFFFF` | Project cards, detail containers, inputs |
| **Surface Subtle** | `--bg-subtle` | `#F1F5F9` | Tech tags, code/architecture callouts, hover states |
| **Border Default** | `--border-default` | `#E2E8F0` | Card borders, section dividers, header border |
| **Border Strong** | `--border-strong` | `#CBD5E1` | Hover borders, interactive outlines |
| **Ink Primary** | `--text-primary` | `#0F172A` | Headings, project titles, primary UI text |
| **Ink Secondary** | `--text-secondary` | `#475569` | Body paragraphs, descriptions |
| **Ink Muted** | `--text-muted` | `#64748B` | Captions, metadata, timestamps, labels |
| **Accent Primary** | `--accent-primary` | `#1D4ED8` | Primary buttons, active links, focus rings |
| **Accent Hover** | `--accent-hover` | `#1E40AF` | Primary button hover state |
| **Accent Tint** | `--accent-tint` | `#EFF6FF` | Subtle active badge / availability background |
| **Status Success** | `--status-available` | `#15803D` | "Available for Werkstudent" dot indicator |

### Typography System (Google Fonts)
- **Primary Sans (Headings & Body):** `Inter` (Weights: `400`, `500`, `600`, `700`)
- **Monospace (Metadata, Tags, Architecture Labels):** `JetBrains Mono` (Weights: `400`, `500`)

| Element | Font | Size (Desktop / Mobile) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Inter` | `44px` / `32px` | `700` | `1.12` | `-0.03em` |
| **Section H2** | `Inter` | `28px` / `24px` | `600` | `1.25` | `-0.02em` |
| **Card Title H3** | `Inter` | `20px` / `18px` | `600` | `1.30` | `-0.015em` |
| **Body Large** | `Inter` | `18px` / `16px` | `400` | `1.60` | `-0.01em` |
| **Body Default** | `Inter` | `15px` / `15px` | `400` | `1.65` | `0em` |
| **Meta / Eyebrow** | `JetBrains Mono` | `12px` / `11px` | `500` | `1.40` | `0.04em` (UPPERCASE) |
| **Tech Tag** | `JetBrains Mono` | `12px` / `11px` | `400` | `1.00` | `0em` |

### Spacing, Grid & Elevation
- **Spacing Base:** `4px` incremental scale (`4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`).
- **Max Container Width:** `1120px` centered with `20px`–`24px` horizontal padding on mobile, `32px` on tablet/desktop.
- **Grid:** 12-column CSS Grid (`gap: 24px`).
- **Border Radius:**
  - Cards & Mockup frames: `8px` (`--radius-md`)
  - Buttons & Inputs: `6px` (`--radius-sm`)
  - Tech Tags: `4px` (`--radius-xs`)
- **Shadows:** Rely on `1px solid #E2E8F0` borders instead of heavy drop shadows.
  - Card rest: `0 1px 2px rgba(15, 23, 42, 0.04)`
  - Card hover: `0 8px 24px -8px rgba(15, 23, 42, 0.08)`

---

## 4. Homepage Architecture (Desktop 1440px & Mobile 390px)

### Desktop Wireframe Layout (1440px viewport, 1120px container)

```text
+-----------------------------------------------------------------------------+
| [M. Arem]                      Projects   Skills   About   Contact   [CV ↗] | <- Sticky 64px Header
+-----------------------------------------------------------------------------+
|                                                                             |
|  ● Available for Werkstudent Softwareentwicklung (up to 20h/week)           |
|                                                                             |
|  Morci Arem                                                                 |
|  Backend & Full-Stack Software Engineer                                     |
|  building reliable, secure web systems.                                     |
|                                                                             |
|  M.Sc. Computer Science student (5th semester) at the University of Passau, |
|  Germany. Focused on backend architecture, full-stack TypeScript/Node.js    |
|  applications, and application security.                                    |
|                                                                             |
|  [ View Selected Projects ]   [ Download CV (PDF) ]   [ GitHub ↗ ]          |
|                                                                             |
|  CORE STACK:  React · TypeScript · Node.js · Python · SQL · Java · C / C++  |
|-----------------------------------------------------------------------------|
|  01 / INTRODUCTION                                                          |
|  [ Left 4-col label ]         [ Right 8-col concise engineering bio ]       |
|  Passau, Germany              Clear, factual summary of engineering         |
|  M.Sc. CS, 5th Sem.           approach, academic grounding, and readiness   |
|                               to contribute to German engineering teams.    |
|-----------------------------------------------------------------------------|
|  02 / SELECTED PROJECTS                                                     |
|                                                                             |
|  +-----------------------------------------------------------------------+  |
|  | [ 16:10 Clean UI Mockup / Diagram ]  | 01 · FULL-STACK APPLICATION    |  |
|  |                                      | Furniture Management System    |  |
|  |                                      | Brief problem & outcome...     |  |
|  |                                      | [React] [Node.js] [SQL]        |  |
|  |                                      | [Case Study →] [GitHub ↗]      |  |
|  +-----------------------------------------------------------------------+  |
|                                                                             |
|  +-----------------------------------+  +--------------------------------+  |
|  | [ Architecture / Code Mockup ]    |  | [ Lab Topology Diagram ]       |  |
|  | 02 · BACKEND & SECURITY           |  | 03 · APPLICATION SECURITY      |  |
|  | Confirmi — Auth Service           |  | Malware Analysis Home Lab      |  |
|  | Brief description...              |  | Brief description...           |  |
|  | [Node.js] [TypeScript] [SQL]      |  | [Python] [Networking] [Linux]  |  |
|  | [Case Study →] [GitHub ↗]         |  | [Case Study →] [GitHub ↗]      |  |
|  +-----------------------------------+  +--------------------------------+  |
|-----------------------------------------------------------------------------|
|  03 / TECHNICAL SKILLS                  |  04 / EDUCATION & BACKGROUND      |
|  Structured 2×2 matrix (no % bars):     |  M.Sc. Computer Science           |
|  • Languages: TS, Python, Java, C, C++  |  University of Passau, Germany    |
|  • Frontend: React, HTML/CSS            |  5th Semester · Current           |
|  • Backend & Data: Node.js, SQL         |                                   |
|  • Security & Systems: Auth, Lab Env    |  05 / INTERESTS & LANGUAGES       |
|                                         |  Arabic (Native) · English (B2/C1)|
|                                         |  French (B2) · German (A2)        |
|-----------------------------------------------------------------------------|
|  06 / CONTACT                                                               |
|  Looking for a Werkstudent developer? Let’s talk.                           |
|  [ Email Me ]   [ GitHub ↗ ]   [ LinkedIn ↗ ]   [ CV (PDF) ]                |
+-----------------------------------------------------------------------------+
|  © 2026 Morci Arem · Passau, Germany                    morciarem.page      |
+-----------------------------------------------------------------------------+
```

### Section-by-Section Content Direction
1. **Navigation Bar:** Height `64px`, subtle `backdrop-filter: blur(8px)` with `rgba(248, 250, 252, 0.85)` and bottom border `#E2E8F0`. Left: `Morci Arem` (or `M. Arem`). Center/Right: `Projects`, `Skills`, `About`, `Contact` + outlined button `CV ↗`.
2. **Hero Section:**
   - Availability pill with `#15803D` dot: `Available for Werkstudent · Passau / Remote DE · Up to 20h/wk`
   - Headline: Name + role (`Backend & Full-Stack Software Engineer`).
   - Subhead: University of Passau M.Sc. Computer Science (5th semester) + focus areas.
   - CTAs: Solid `#1D4ED8` primary button (`View Projects`), secondary outlined button (`Download CV`), text link (`GitHub ↗`).
   - Stack Strip: Inline monospace list (`React · TypeScript · Node.js · Python · SQL · Java · C · C++`).
3. **Technical Skills (Zero Percentage Bars):** 4-group structured grid separated by `1px` borders: *Languages*, *Backend & Data*, *Frontend*, and *Security & Architecture*.
4. **Education, Technical Interests & Languages:** Balanced 2-column layout. Languages explicitly show CEFR levels (`Arabic — Native`, `English — B2/C1`, `French — B2`, `German — A2`) in aligned tabular columns.

### Mobile Adaptation (390px)
- **Navigation:** Brand name left + compact menu drawer toggle right (`48px` tap targets inside drawer).
- **Hero:** Single-column stack. Headline drops to `32px`. CTAs become full-width stacked buttons (`View Projects` above `Download CV`).
- **Project Cards:** Featured horizontal card converts to vertical stack (16:10 image top, metadata/copy bottom). Secondary cards stack into a single vertical column with `20px` gap.
- **Spacing:** Section vertical padding compresses from `96px` to `64px`; horizontal container padding is `20px`.

---

## 5. Project Presentation & Detail Page Template

### Prioritized Project Cards
Treat **Furniture Management System** as the wide featured flagship card (12 columns on desktop), followed by **Confirmi** and **Malware Analysis Home Lab** side-by-side (6 columns each).

- **Visual Treatment:** Every card opens with a `16:10` crisp media container (`#F1F5F9` background with `1px` inner border).
  - *Furniture Management System:* Clean cropped browser-frame screenshot of the actual dashboard/table UI.
  - *Confirmi – Backend Authentication Project:* Clean architectural sequence diagram (Client → Auth Middleware → Token/Session Store → DB).
  - *Malware Analysis Home Lab:* Clean network topology schematic showing isolated VM segmentation (Host → NAT/Host-Only Bridge → Analysis VM → Monitoring Tools).
- **Card Anatomy:** Eyebrow category (`JetBrains Mono`) → Title (`20px` bold) → 2-line concise description → Tech tag row (max 4 tags) → Footer action row (`Read Case Study →`, `GitHub ↗`, and `Live Demo ↗` only when available).

### Reusable Project Detail Page Template
(`max-width: 780px` for prose, `1040px` for diagrams/screenshots):
1. **Header Block:** Breadcrumb (`← Back to Projects`), Category Eyebrow, Project Title, 1-sentence summary, and 4-column metadata bar (`Role`, `Stack`, `Category`, `Links: GitHub / Live`).
2. **Hero Visual:** Full-width framed screenshot or clean architecture diagram with caption.
3. **01 / Problem:** Concrete engineering problem being solved (2–3 concise sentences).
4. **02 / Solution:** High-level system design and how the application addresses the problem.
5. **03 / My Contribution:** Bullet list of exact modules, APIs, schemas, or lab setups built personally.
6. **04 / System Architecture & Tech Stack:** Clean diagram + rationale for technology choices.
7. **05 / Technical Challenges:** 2–3 real engineering hurdles and how they were resolved.
8. **06 / Screenshots & Evidence:** Grid of clean UI captures or terminal/log outputs with factual captions.
9. **07 / Results & Verification:** Strictly verifiable outcomes only (zero fabricated metrics).

---

## 6. Reusable UI Component Specs

| Component | Styling & States (for React / CSS) |
| :--- | :--- |
| **Primary Button** | `bg: #1D4ED8`, `color: #FFFFFF`, `padding: 10px 20px`, `radius: 6px`, `font: 500 14px Inter`. Hover: `bg: #1E40AF`. Focus: `outline: 2px solid #93C5FD; outline-offset: 2px`. |
| **Secondary Button** | `bg: #FFFFFF`, `border: 1px solid #CBD5E1`, `color: #0F172A`, `padding: 10px 20px`, `radius: 6px`. Hover: `bg: #F8FAFC; border-color: #94A3B8`. |
| **Tech Tag** | `bg: #F1F5F9`, `border: 1px solid #E2E8F0`, `color: #334155`, `padding: 4px 8px`, `radius: 4px`, `font: 400 12px JetBrains Mono`. |
| **Project Card** | `bg: #FFFFFF`, `border: 1px solid #E2E8F0`, `radius: 8px`, `overflow: hidden`. Hover: `border-color: #CBD5E1`, `transform: translateY(-2px)`, subtle shadow. |
| **Icons** | `lucide-react` exclusively. Stroke width `1.5px`–`1.75px`, sizes `16px` (inline links) and `20px` (section headers). |

---

## 7. Interaction & Motion Specifications

- **Easing curve:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Project Card Hover:** `200ms` transition on `border-color`, `box-shadow`, and `transform: translateY(-2px)`. Inside the card, the screenshot scales slightly (`scale(1.015)`).
- **Link & Button Feedback:** `150ms` color/background transition. Arrow icons (`→` / `↗`) shift `2px` along their axis on hover.
- **Section Reveals:** Subtle entrance on scroll (`opacity: 0 → 1` and `translateY(12px) → 0` over `400ms`), triggered once via `IntersectionObserver`.
- **Accessibility:** Respect `@media (prefers-reduced-motion: reduce)` by disabling transforms/transitions for reduced-motion users.

---

## 8. React Implementation Guidelines (For GitHub Copilot)

1. **Tokenize First:** Place all colors, fonts, radii, and spacing variables in `src/styles/tokens.css` using CSS Custom Properties. Never hardcode HEX values inside components.
2. **Data-Driven Projects:** Store all project metadata, tags, GitHub links, and case study sections in `src/data/projects.ts`.
3. **Recommended Folder Structure:**
   - `src/components/layout/` — `Navbar.tsx`, `Footer.tsx`, `SectionHeader.tsx`
   - `src/components/ui/` — `Button.tsx`, `Tag.tsx`, `StatusBadge.tsx`
   - `src/components/projects/` — `ProjectCard.tsx`, `ProjectDetailLayout.tsx`
   - `src/data/` — `projects.ts`, `profile.ts`
4. **Image Treatment:** Use `aspect-ratio: 16 / 10; object-fit: cover;` on all project preview frames so cards stay mathematically aligned across desktop, tablet (`768px`), and mobile (`390px`) breakpoints.
5. **Typography Loading:** Load `Inter` and `JetBrains Mono` from Google Fonts with `display=swap` in `index.html`, and enable `font-variant-numeric: tabular-nums;` on metadata/dates.