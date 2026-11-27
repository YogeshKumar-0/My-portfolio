# Development Log — Portfolio Premium Redesign

## Project Snapshot
- **Owner**: Yogesh Kumar Mallik (Final Year CSE, Software Developer Intern @ Nexovian)
- **Stack**: React 18 + Vite 5 + Tailwind CSS 3 + Framer Motion + tsparticles
- **Type**: Single-page scroll portfolio (mobile-first)
- **Date**: 2026-11-26

## Goals (from brief)
- Make the website feel premium.
- Use animations and high-quality components; take inspiration from 21st.dev component patterns.
- Add dark and light mode with a toggle.
- Mobile-first, but polished on desktop.
- Maintain this `.md` file with development decisions and reasons.

## Audit Findings (current state)
| Area | Finding | Impact |
|---|---|---|
| Theme | Only `dark` / `aurora` (both dark). No real light mode. | Does not meet brief. |
| Theme tokens | Many hardcoded hex colors (`#0a192f`, `#112240`, `#64ffda`) across components. | Light mode refactor is invasive without tokens. |
| Nav active state | `activeSection` hardcoded to `"home"` in `App.jsx`; `useActiveSection` exists but unused. | Broken navigation feedback. |
| Background | `SnowBackground` has a bug in spotlight gradient (theme ternary inside string literal). | Spotlight effect not theme-correct. |
| Accessibility | Toggle has no aria-label; some contrast/semantic gaps; mobile menu lacks focus handling. | Polish/accessibility gap. |
| Content | No explicit Nexovian internship/experience highlight; CTA/contact flow is light. | Misses key personal branding. |
| Components | `ProjectCard`, `AnimatedPage`, `PageTransition` unused; duplication/legacy. | Minor cleanup opportunity. |

## Design Direction
**"Premium editorial tech"** — clean layout, confident typography, restrained accent color, depth through glass/surface layers, motion that supports hierarchy (not decoration overload).

### Visual decisions
- **Dark mode**: deep navy/ink base, cyan accent (`#64ffda`) retained for brand continuity, soft glass cards, subtle grid/noise texture.
- **Light mode**: warm off-white base, slate text, teal/emerald accent tuned for contrast, subtle shadow/glass surfaces.
- **Typography**: Keep Inter for body; use a distinctive display font for headings/name (replace generic Righteous usage with a premium pairing). *Reason*: typography is the fastest premium upgrade.
- **Motion**: staggered reveals, hover lift/glow, smooth theme transition, scroll progress, micro-interactions on buttons/cards. Respect `prefers-reduced-motion`.
- **Layout**: mobile-first spacing/typography, max-width container, stronger desktop hero composition.

## 21st.dev Inspiration Mapping
I reviewed 21st.dev community patterns (hero sections, portfolio heroes, animated heroes, dark hero sections). Direct component source is not vendored; patterns are reimplemented/customized to fit this codebase and license safety.

| 21st.dev pattern inspiration | Planned implementation | Reason |
|---|---|---|
| Minimalist spotlight/animated hero | Hero with spotlight aura, animated role text, strong name typography, CTA pair | Premium first impression. |
| Glassmorphic nav / floating nav | Fixed blurred nav with scroll progress, active section, theme toggle | Modern, clear navigation. |
| Project showcase cards | 3D/hover project cards with tags, links, subtle gradient border/glow | Highlights work clearly. |
| Scroll reveal / stagger sections | Reusable Reveal + section heading pattern | Polished flow without heavy libraries. |
| Tech marquee / skill badges | Marquee + grouped skill cards | Communicates breadth quickly. |

## Implementation Plan

### Phase 1 — Foundation
- [ ] Add Tailwind `darkMode: 'class'` and semantic color tokens.
- [ ] Rebuild CSS variables for light/dark themes; add base styles, selection, scrollbar, reduced-motion.
- [ ] Update fonts/meta in `index.html`.
- [ ] Fix theme state in `App.jsx`: default dark, persist, apply class, use `useActiveSection`.

### Phase 2 — Core UI
- [ ] Redesign `Navbar`: premium glass, active tracking, accessible mobile menu, theme toggle.
- [ ] Redesign `SnowBackground`/ambient background: theme-aware particles + spotlight, fix gradient bug.
- [ ] Create/rework shared primitives: section heading, button styles, card surface, Reveal.

### Phase 3 — Sections
- [ ] **Hero/Home**: premium intro, role animation, CTA, resume/social, profile treatment, Nexovian intern badge.
- [ ] **Projects**: stronger cards, project metadata, hover/actions, responsive grid.
- [ ] **Experience/Education**: include Nexovian internship + education timeline (or add Experience section). *Decision*: add Experience section for clarity; keep Education.
- [ ] **Skills**: marquee + categorized skill groups with refined chips.
- [ ] **Certificates**: clean credential cards.
- [ ] **About/Contact**: personal story, professional target, hobbies, contact CTA/footer.

### Phase 4 — Polish & QA
- [ ] Responsive pass (320px mobile up to desktop).
- [ ] Accessibility pass: focus states, aria labels, contrast, semantic headings.
- [ ] Performance pass: avoid unnecessary rerenders/heavy effects on mobile.
- [ ] Build/lint test; document changes and reasons.

## Change Log

### 2026-11-26 — Initial audit & plan
- **What**: Audited codebase, reviewed reference site request, researched 21st.dev patterns, created plan.
- **Why**: Establish a clear premium redesign direction before touching code; keep decisions traceable.
- **Files**: `DEVELOPMENT.md`.

### 2026-11-26 — Foundation: theme system & tokens
- **What**: Added Tailwind `darkMode: 'class'`, semantic color tokens, Space Grotesk + Inter font pairing, CSS variable themes for light/dark, grid/scrollbar/selection/reduced-motion base styles.
- **Why**: Hardcoded hex colors made dark/light support fragile. Semantic tokens (`--bg`, `--surface`, `--text`, `--accent`, etc.) allow consistent theming and a premium feel.
- **Files**: `tailwind.config.js`, `index.html`, `src/index.css`.

### 2026-11-26 — App shell & navigation
- **What**: Reworked `App.jsx` to use `dark`/`light` theme state with persistence, `theme-color` meta update, and real `useActiveSection` tracking. Added Experience section. Rebuilt Navbar with glass style, scroll progress, active indicator, accessible mobile menu, and dark/light toggle.
- **Why**: Active nav was hardcoded to home; theme only supported dark/aurora. Premium UX needs clear navigation feedback and a real light/dark toggle.
- **Files**: `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/useActiveSection.js` (kept, now used).

### 2026-11-26 — Ambient background & shared primitives
- **What**: Rewrote `SnowBackground.jsx` as theme-aware `AmbientBackground` with spotlight fix, subtle grid overlay, and tuned particle density/colors for light/dark. Updated `Reveal` and `ThreeDCard` to use theme tokens and smoother motion.
- **Why**: Old spotlight had a string-literal bug and colors were dark-only. Shared primitives ensure consistent premium motion/surface styling.
- **Files**: `src/components/SnowBackground.jsx`, `src/components/Reveal.jsx`, `src/components/ThreeDCard.jsx`.

### 2026-11-26 — Section redesign
- **What**: Redesigned Home, Projects, Experience, Education, Skills, Certificates, About, and Footer. Added Nexovian internship highlight (Experience + Hero badge + Footer/About copy), improved CTAs, responsive layouts, and theme-aware cards.
- **Why**: User requested premium feel, animations, 21st.dev-inspired components, dark/light mode, and clear personal branding as final-year CSE + Nexovian SDE intern.
- **Files**: `src/pages/*.jsx`, `src/components/Footer.jsx`, `src/pages/ExperiencePage.jsx` (new).

### 2026-11-26 — Verification
- **What**: Installed dependencies and ran production build.
- **Result**: `vite build` passes successfully.
- **Command**: `npm install --no-audit --no-fund && npm run build`
- **Notes**: Legacy unused components (`ProjectCard.jsx`, `AnimatedPage.jsx`, `PageTransition.jsx`) still contain old colors but are not imported by the app. They can be cleaned up in a follow-up.

## 21st.dev Inspiration (applied)
- **Spotlight/animated hero**: Hero has ambient spotlight, typing role, strong display typography, CTA hierarchy, and profile card — inspired by modern 21st.dev hero patterns.
- **Glass nav + scroll progress**: Fixed blurred nav, active section pill/underline, mobile menu, theme toggle.
- **Project/credential cards**: 3D tilt cards, gradient borders/glow on hover, clear tag/link actions.
- **Reveal motion**: Section-level reveal animations with reduced-motion support.
- **Marquee skills**: Infinite marquee with themed edge fades and categorized skill groups.

## v2 — Unique "Journey" Redesign (2026-11-26)

### Why this pass
User feedback: the first premium pass felt too safe. Requested a unique, fully animated, story/journey-driven portfolio that shows ability, has lots of components, is responsive, and minimizes blank space.

### New direction
- **Narrative structure**: Start → Journey → Capabilities → Projects → Proof → Contact.
- **Visual identity**: kinetic hero typography, animated gradient orbs, grid texture, grain overlay, glass/bento cards, scroll progress, animated timeline.
- **Journey**: merged experience + education into a single animated milestone timeline (school → CSE → Nexovian SDE Intern → future target).
- **Capabilities**: bento grid showing frontend, backend, cloud/devops, AI/IoT strengths with tool chips and principles.
- **Projects**: cinematic case-study rows with large index numbers, hover gradients, and clear code/live actions.
- **Proof**: skills marquee + categorized skill bento + certifications in one compact proof section.
- **Contact**: strong closing CTA with social cards and resume.

### Files changed/added
- `src/App.jsx` — new section flow and layout.
- `src/components/Navbar.jsx` — new nav items for journey structure.
- `src/components/SnowBackground.jsx` — added animated gradient orbs; tuned particles.
- `src/index.css`, `tailwind.config.js` — added bento/text-gradient/grain/float animation utilities.
- `src/pages/HomePage.jsx` — kinetic hero, status badge, stats, animated profile frame.
- `src/pages/JourneyPage.jsx` — new animated milestone timeline.
- `src/pages/CapabilitiesPage.jsx` — new bento capability grid.
- `src/pages/ProjectsPage.jsx` — cinematic project showcase.
- `src/pages/ProofPage.jsx` — skills marquee + certs proof section.
- `src/pages/ContactPage.jsx` — closing CTA/contact section.

### Verification
- `npm run build` passes after v2 redesign.

### v3 — "Living Case Study" implementation (2026-11-26)
- **Hero**: Added "Now Building" live panel, animated counters, availability signal, case-study CTA (`src/pages/HomePage.jsx`).
- **Journey**: Upgraded to sticky chapter sidebar on desktop with scroll-linked progress line and impact notes (`src/pages/JourneyPage.jsx`).
- **Projects**: Converted to expandable case studies with Problem / What I Built / Impact structure (`src/pages/ProjectsPage.jsx`).
- **Capabilities**: Added "I can deliver" outcomes and availability CTA (`src/pages/CapabilitiesPage.jsx`).
- **Verification**: `npm run build` passes.

### v4 — Micro-interactions polish (2026-11-26)
- **Section dots navigator**: Added desktop right-side section progress dots with labels (`src/components/SectionDots.jsx`, wired in `src/App.jsx`).
- **Magnetic CTAs**: Added reusable magnetic hover wrapper for primary buttons (`src/components/Magnetic.jsx`) and applied to hero/contact primary CTAs.
- **Verification**: `npm run build` passes.

### v5 — Project visual previews (2026-11-26)
- **Case study mockups**: Added browser-style animated preview frames for each project with project-specific accents, abstract UI blocks, and metric bars (`src/pages/ProjectsPage.jsx`).
- **Layout**: Expanded case study view now shows preview + Problem/What I Built/Impact side-by-side on desktop, stacked on mobile.
- **Verification**: `npm run build` passes.

### v6 — Scroll storytelling background shifts (2026-11-26)
- **Section-based ambient tints**: Background orbs/top glow shift color based on active section (home/journey/capabilities/projects/proof/contact) for chapter-like storytelling (`src/components/SnowBackground.jsx`, `src/App.jsx`).
- **Transitions**: Smooth color transitions on blurred ambient orbs; kept subtle to preserve readability.
- **Verification**: `npm run build` passes.

### v7 — Performance/polish pass (2026-11-26)
- **Lazy loading**: Below-the-fold pages (`Journey`, `Capabilities`, `Projects`, `Proof`, `Contact`) are now React.lazy loaded with Suspense (`src/App.jsx`), producing separate chunks.
- **Mobile particle tuning**: Reduced particle count/FPS on mobile, disabled links/hover grab on mobile, and skipped mouse tracking on mobile (`src/components/SnowBackground.jsx`).
- **Spacing/polish**: Small mobile spacing/typography refinements in hero and journey layouts.
- **Verification**: `npm run build` passes.

### v8 — Smoothness and mobile fixes (2026-11-27)
- **Project case study interaction**: Entire project header is now clickable/keyboard-accessible to expand/collapse; arrow-only toggle removed (`src/pages/ProjectsPage.jsx`).
- **Smoother expand animation**: Replaced height-auto AnimatePresence animation with CSS grid-template-rows transition for smoother, less janky open/close; removed `layout` thrash from case study cards.
- **Journey timeline mobile fix**: Re-aligned timeline line/nodes and padding to prevent clipping on small screens; changed hover motion from horizontal `x` shift to vertical `y` lift for safer mobile behavior (`src/pages/JourneyPage.jsx`).
- **Mobile layout polish**: Hero CTA row now wraps safely on small screens; contact social cards tightened for 3-column mobile layout; reduced backdrop blur on mobile bento/glass cards for better scroll performance (`src/pages/HomePage.jsx`, `src/pages/ContactPage.jsx`, `src/index.css`).
- **Section title scale verified**: Rebuilt and confirmed `.section-title` renders at `3.25rem` mobile up to `5.5rem` desktop in built CSS; Contact heading matches.
- **Verification**: `npm run build` passes.

### v9 — Contact cut-off, mobile scroll length, desktop project lag (2026-11-27)
- **Contact "Next Chapter" cut-off fixed**: Moved blur blob into an inner `overflow-hidden` wrapper and set the card to `overflow-visible`; reduced mobile padding/font to prevent clipping on small screens (`src/pages/ContactPage.jsx`).
- **Mobile vertical scroll reduced**: Proof skill groups now use a 2-column mobile grid with tighter padding/gaps; certifications cards compacted; Capabilities uses 2-column layout from `sm` and tighter mobile card/principle spacing (`src/pages/ProofPage.jsx`, `src/pages/CapabilitiesPage.jsx`).
- **Desktop project lag reduced**: Lowered project card blur (`backdrop-blur-xl` → `backdrop-blur-md`) and limited hover transition to opacity only (`src/pages/ProjectsPage.jsx`). Optimized ambient spotlight to update via DOM/ref + rAF instead of React state on every mousemove, preventing full background rerenders on desktop (`src/components/SnowBackground.jsx`).
- **Verification**: `npm run build` passes.

### v10 — Project cards default closed + smoother desktop expand (2026-11-27)
- **All project cards closed by default**: Removed initial open state; all three case studies now use tap/click-to-open (`src/pages/ProjectsPage.jsx`).
- **Expand animation tuned**: Clean AnimatePresence height+opacity animation (no article layout thrash), with lighter card effects for smoother desktop interaction.
- **Verification**: `npm run build` passes.

### v11 — Desktop project open lag reduction (2026-11-27)
- **Lazy content mount**: Project case study content (mockup/details) renders only after first open, reducing DOM/paint cost while keeping close animation smooth (`src/pages/ProjectsPage.jsx`).
- **Lighter expand path**: Replaced height-auto animation with 300ms grid-template-rows transition + inner opacity fade; added `will-change-[grid-template-rows]`.
- **Lighter mockup**: Removed inner mockup `backdrop-blur` and replaced framer-motion `whileInView` bar animations with simple CSS width transitions.
- **Verification**: `npm run build` passes.

### v12 — Fully layout-free project expand (2026-11-27)
- **No height/grid animation**: Project case studies now expand/collapse with instant layout + GPU-composited opacity/translate fade (AnimatePresence), eliminating desktop layout-animation lag (`src/pages/ProjectsPage.jsx`).
- **Default state**: All project cards remain closed by default; tap/click to open.
- **Verification**: `npm run build` passes.

### v13 — Light mode text/accent tuning (2026-11-27)
- **Toned down light-mode brightness**: Darkened light theme accent from teal-600 to teal-700 for better readability and less visual harshness (`src/index.css`).
- **Gradient/line softened in light mode**: Added light-mode overrides for `.text-gradient` and `.section-line` to use deeper teal/cyan tones instead of bright sky accents.
- **Verification**: `npm run build` passes.

### v14 — Active section/nav highlight fix (2026-11-27)
- **Lazy-section observation**: Updated `useActiveSection` to attach IntersectionObservers when sections mount later (lazy-loaded pages), using a MutationObserver until all section IDs are observed (`src/components/useActiveSection.js`).
- **Result**: Navbar active pill/highlight now updates correctly as you scroll through all sections, not just “Start”.
- **Verification**: `npm run build` passes.

### v15 — Light mode background subtlety (2026-11-27)
- **Subtler light background effects**: Reduced light-mode grid opacity, particle/link opacity, and spotlight intensity in the ambient background (`src/components/SnowBackground.jsx`).
- **Accent consistency**: Updated light-mode ambient accent to match the toned-down teal theme.
- **Verification**: `npm run build` passes.

### v16 — Light mode clarity pass (2026-11-27)
- **Clearer light tokens**: Increased light-mode contrast by darkening `--text-muted`, strengthening `--border`/`--grid`, and slightly deepening background tones for separation (`src/index.css`).
- **Clearer cards**: Made `.glass-card`/`.bento-card` more opaque with stronger borders in light mode so content doesn’t wash out.
- **Text clarity**: Bumped low-opacity marquee text in Proof section for readability (`src/pages/ProofPage.jsx`).
- **Verification**: `npm run build` passes.

## How to run
```bash
npm install
npm run dev
npm run build
npm run preview
```
