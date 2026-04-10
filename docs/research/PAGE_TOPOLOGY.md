# Page Topology — bellavranic.com

## Sections (top to bottom)

1. **Header** — Absolute positioned navbar, z-index 1000, transparent bg
2. **HeroSection** — Gray bg (#e5e5e5), min-height 100vh, marquee H1, headshot image, bio + CTA
3. **StatementSection** — Large statement text with scroll-reveal animation + "About me" CTA
4. **BlogPostsSection** — H2 "Latest Blog Posts" + 2-col grid of 2 articles
5. **ProjectsSection** — H2 "Latest Projects" + 2-col grid of 6 articles
6. **TestimonialsSection** — Draggable carousel with blockquotes, prev/next buttons
7. **Footer** — Dark bg (#1a1a1a), "GET IN TOUCH" marquee, contact area, copyright bar

## Layout
- Single column, full-width
- Lenis smooth scroll (active, `.lenis` class on html)
- All sections have horizontal padding ~50px (3.5vw)
- Vertical padding between sections ~120px (8.5vw)
- Font: PP Neue Montreal (450, 500)
- Color: monochrome — #1a1a1a on #fff

## Interactions
- Hero H1: horizontal marquee, scroll-driven translateX
- Statement text: per-word scroll-reveal (opacity + translateY)
- "About me" button: scroll-triggered fade-in (opacity 0→1, scale 0.9→1)
- Nav links: hover slide-up animation (overflow:hidden + clone)
- Pill buttons: hover → dark bg, light text
- Testimonials: drag/swipe carousel with grab cursor
- Footer marquee: 2 rows of "GET IN TOUCH" scrolling horizontally
