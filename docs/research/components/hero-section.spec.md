# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Interaction model:** scroll-driven marquee H1 animation

## DOM Structure
- `<section>` — flex column, gray bg, min-height 100vh, overflow clip, position relative
  - Inner wrapper (flex, space-between at bottom)
    - H1 container (overflow visible from parent's perspective, but section clips)
      - `<h1>` — very wide text, single line, animated translateX on scroll
      - Hidden duplicate `<h1>` (for accessibility/SEO — same text)
      - Another hidden `<h1>` duplicate
    - Content row (flex, space-between)
      - Left: bio text + CTA
        - `<p>` bio paragraph
        - Pill button link "Check out my CV →"
      - Right: headshot figure
        - `<figure>` with `<img>` — headshot, object-fit contain

## Computed Styles

### Section
- background-color: #e5e5e5 (rgb(229,229,229))
- min-height: 100vh
- padding: 120px 3.5vw 60px
- margin-bottom: 120px
- display: flex
- flex-direction: column
- justify-content: space-between
- overflow: clip
- position: relative

### H1 (Marquee Text)
- font-size: ~8.7vw (125px at 1440)
- font-weight: 450
- line-height: 1 (125px)
- letter-spacing: -2.5px
- color: #1a1a1a
- width: ~2800px (much wider than viewport — text doesn't wrap)
- white-space: nowrap (implied by single-line layout)
- transform: translateX(varies on scroll) — starts around -1337px, changes with scroll
- text: "Hi there, I'm Bella. I am a Digital Marketing Professional."

### Bio Paragraph
- font-size: 24px (~1.7vw)
- font-weight: 450
- line-height: 34px (1.4)
- color: #1a1a1a
- max-width: ~430px
- margin-bottom: 24px
- text: "I have a master's degree with distinction in marketing from Royal Holloway, University of London, and currently work for Mindshare, servicing clients such as Cartier and Ferrero."

### CTA Link ("Check out my CV →")
- pill-button class (see globals.css)
- font-size: 20px
- padding: 20px 40px
- border: 0.8px solid #1a1a1a
- border-radius: 1440px

### Headshot Figure/Image
- figure: position relative, width ~60%
- img: width 100%, object-fit contain, max-height fills section
- Image overflows upward from the figure (figure is shorter than img)
- src: /images/isabella-headshot.png

## States & Behaviors

### H1 Marquee Scroll Animation
- The H1 is wider than the viewport
- On scroll, translateX changes (scroll-driven)
- Implementation: use scroll event listener or IntersectionObserver
- At scroll 0: transform matrix shows translateX ~ -1337px
- As user scrolls: translateX changes proportionally
- The section has overflow:clip so text is clipped at edges

## Responsive Behavior
- Desktop: H1 is massive (~125px), bio + image side by side
- Mobile (390px): H1 smaller, stacks vertically, image above bio text
