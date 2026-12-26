# Clearwater Pool Co. — Website Design

Date: 2026-12-25
Status: Approved

## Intent

A complete, professional multi-page website for a fictional pool installation company, built from scratch. It must look like a real, established business — not an AI template. Success = exceptional visual design, polished layouts, real-feeling copy, cohesive summer aesthetic (upscale but approachable), and a rich but performant animation layer.

## Company (fictional)

- **Clearwater Pool Co.** — family-owned pool designer & builder, Austin, TX, est. 1998 (25+ years).
- Voice: warm, confident, craftsmanlike. "Backyard resorts, not just pools."
- Positioning: upscale but not marble-mansion; fresh, modern, summery.

## Goals

- Impressive hero on homepage; every page complete and intentional
- Immersive imagery, overlapping sections, horizontal galleries, page transitions, scroll-triggered animation, subtle parallax, tasteful hovers
- Clean, maintainable code; responsive; smooth performance; cohesive across pages

## Non-goals

- No CMS/backend — static site; contact form is a front-end form (mailto/fake submit)
- No heavy WebGL/Three.js scenes — photography + 2D canvas/gradient treatments carry the visuals
- No real business claims beyond the fiction

## Approach chosen

Static HTML/CSS/JS with **Vite** (dev server + build), multi-page output. Animation stack: **GSAP + ScrollTrigger** (choreography, parallax, pinned sections, split-text reveals), **Barba.js** (page transitions), **Lenis** (smooth scrolling), horizontal-scroll gallery sections, hover micro-interactions. Fonts via Google Fonts (display serif + clean grotesk). Deployable to Cloudflare Pages.

Alternatives considered: React SPA (overkill, hurts transitions/perf simplicity); heavy 3D scenes (generic, poor performance budget vs. photography-led look).

## Pages

1. **index.html** — hero (full-bleed image, split-text reveal, parallax), overlapping intro, stats band, horizontal project gallery, process teaser, testimonial, CTA
2. **pools.html** — filterable project gallery + project feature cards
3. **services.html** — new builds, renovations, outdoor living, maintenance
4. **process.html** — consultation → design → build → fill & handoff timeline
5. **about.html** — story, team, values
6. **contact.html** — quote form, service area, contact details

Shared: sticky nav (hides on scroll down, reveals on up), full footer, design system (type scale, palette: warm sand, deep teal, pool blue, off-white), consistent section rhythm.

## Imagery

High-quality pool photography from free stock (Unsplash/Pexels direct URLs or downloaded to `public/img`), curated for cohesive warm-summer grading. Alt text everywhere.

## Left to the builder

Exact copy, image selection, section-level micro-layouts, animation timing curves, responsive breakpoints, mobile nav pattern.
