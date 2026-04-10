# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Interaction model:** CSS marquee animation + hover on links

## DOM Structure
- `<footer>` — overflow hidden, position relative
  - Inner wrapper — dark bg
    - Marquee container (overflow hidden)
      - Row 1: flex row of 4x "GET IN TOUCH" spans (animates left)
      - Row 2: flex row of 4x "GET IN TOUCH" spans (animates right/opposite)
    - Contact grid (12-col grid)
      - Left column (spans ~6 cols):
        - Figure with small avatar image
        - Text: "I'd love to hear from you!"
      - Right column (spans ~6 cols):
        - Flex row with gap 15px, padding 30px 0
        - "Email me →" pill button (white border)
        - "LinkedIn →" pill button (white border)
    - Bottom bar (flex, space-between)
      - "©2025 Isabella Vranic"
      - "Made with ♥ by studio:sc®" link

## Computed Styles

### Footer Wrapper
- background-color: #1a1a1a
- color: #ffffff
- padding: 60px 3.5vw 15px
- overflow: hidden

### Marquee Container
- overflow: hidden
- margin: 0 -3.5vw (full viewport width)
- height: ~238px

### Marquee Text
- font-size: ~125px (8.7vw)
- font-weight: 450
- letter-spacing: 1.25px
- text-transform: uppercase
- white-space: nowrap
- flex-shrink: 0
- Each row: display flex, row
- Row 1 animates: marquee-left (translateX 0 → -50%) infinite linear ~20s
- Row 2 animates: marquee-right (translateX -50% → 0) infinite linear ~20s

### Contact Area "I'd love to hear from you!"
- font-size: ~60px (4.2vw)
- font-weight: 450
- color: white
- Avatar: small round image, inline-block, ~60px

### Contact Links
- pill-button style but white border/text
- font-size: 20px
- padding: 20px 40px
- border: 0.8px solid white
- border-radius: 1440px
- color: white

### Bottom Bar
- display: flex
- justify-content: space-between
- font-size: ~17px
- color: white

## Content
- Marquee: "GET IN TOUCH" repeated 4x per row, 2 rows
- Avatar: /seo/ogimage.jpg (150x150 crop)
- Tagline: "I'd love to hear from you!"
- Email: mailto:bella800@live.co.uk
- LinkedIn: https://www.linkedin.com/in/isabella-vranic/
- Copyright: "©2025 Isabella Vranic"
- Credit: "Made with ♥ by studio:sc®" → https://smith-cordell.com

## Responsive Behavior
- Desktop: marquee full width, contact grid side-by-side
- Mobile: marquee smaller text, contact stacks vertically
