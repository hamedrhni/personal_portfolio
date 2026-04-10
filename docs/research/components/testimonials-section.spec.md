# TestimonialsSection Specification

## Overview
- **Target file:** `src/components/TestimonialsSection.tsx`
- **Interaction model:** click-driven carousel with drag/swipe

## DOM Structure
- `<section>` — padding
  - Carousel container (overflow visible, position relative)
    - Slides wrapper (flex row, translateX to show active slide)
      - Slide 1: blockquote + author
      - Slide 2: blockquote + author
      - Slide 3: blockquote + author
  - Navigation buttons container (flex row)
    - Previous button "←"
    - Next button "→"

## Computed Styles

### Section
- padding: 120px 3.5vw 240px

### Carousel Container
- margin: 0 -3.5vw (extends to viewport edges)
- position: relative
- z-index: 1
- overflow: visible

### Blockquote
- font-size: 42px
- font-weight: 450
- line-height: 50.4px (1.2)
- color: #1a1a1a
- margin: 42px 0 21px
- cursor: grab (draggable)

### Author Name
- font-size: 20px
- font-weight: 450
- line-height: 30px (1.5)
- cursor: grab

### Navigation Buttons
- font-size: 42px
- font-weight: 400
- display: block
- transition: opacity 0.2s
- Previous disabled state: opacity 0.4
- Active state: opacity 1

## Content

### Slide 1
- Quote: "Bella has a keen eye for interpreting both data and more creative/emotional elements of marketing and took pride in the quality of her work. She picked up the complexities of growth marketing very quickly, asked great questions and was able to make some strong recommendations based on data we provided. I absolutely recommend Bella for a data and/or creative focused marketing role."
- Author: "Suzy Shaw – Oliver Bonas"

### Slide 2
- Quote: "Bella is a self-starter who managed her time very efficiently and did not over rely on the management team, therefore additionally having time to conceive a follow up email campaign above and beyond initial scope of work. I recommend Bella for any position that will draw upon her skills and her proven record of contribution to marketing, I would thoroughly recommend her to any employer."
- Author: "Peter Rosenwald – Chartered Developments"

### Slide 3
- Quote: "The level of dedication and attention to detail with which Isabella approached her final project is, I believe, representative of how she has managed her studies with us. During her time at Royal Holloway, Isabella has done very well in every module (high merit or better), but it is the dedication with which she approached her final project that impressed me most."
- Author: "Dr Alex Reppel – Royal Holloway, University of London"

## Responsive Behavior
- Desktop: full-width blockquotes at 42px
- Mobile: smaller text, single column
