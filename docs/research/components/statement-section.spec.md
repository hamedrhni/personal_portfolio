# StatementSection Specification

## Overview
- **Target file:** `src/components/StatementSection.tsx`
- **Interaction model:** scroll-driven text reveal animation

## DOM Structure
- `<section>` — padding, white bg
  - Text container
    - Large text split into words/chars for animation
    - Text: "I connect brands with their audiences through the power of digital storytelling."
  - Pill button link "About me →"

## Computed Styles

### Section
- padding: 120px 3.5vw
- background: white (transparent)

### Statement Text
- font-size: 42px
- font-weight: 450
- line-height: 50.4px (1.2)
- color: #1a1a1a
- max-width: ~540px

### "About me" Link
- pill-button class
- font-size: 20px
- padding: 20px 40px
- border: 0.8px solid #1a1a1a
- border-radius: 1440px
- margin-top: ~20px

## States & Behaviors

### Scroll-Reveal Text Animation
- Text is split into individual words (each wrapped in a span)
- Each word has individual characters also in spans
- On scroll into viewport: words animate in sequentially
- Before reveal: opacity 0, translateY ~20px
- After reveal: opacity 1, translateY 0
- Staggered delay per word
- Implementation: IntersectionObserver to trigger, CSS transitions with staggered delays

### About Me Button Animation
- Initially: opacity 0, scale 0.9
- On scroll into viewport: opacity 1, scale 1
- Transition: all 0.5s ease

## Text Content (verbatim)
"I connect brands with their audiences through the power of digital storytelling."

## Responsive Behavior
- Desktop: text 42px, max-width ~540px
- Mobile: text smaller (~28px), full width
