# BlogPostsSection Specification

## Overview
- **Target file:** `src/components/BlogPostsSection.tsx`
- **Interaction model:** static (with hover on article links)

## DOM Structure
- `<section>` — padding
  - `<h2>` "Latest Blog Posts" (with per-char spans for animation)
  - Grid container (2 columns)
    - Article 1: figure(img) + title + time + link overlay
    - Article 2: figure(img) + title + time + link overlay

## Computed Styles

### Section
- padding: 120px 3.5vw

### H2
- font-size: 35px (~2.4vw)
- font-weight: 450
- line-height: 40px (1.15)
- letter-spacing: -0.35px
- margin: 35px 0
- color: #1a1a1a

### Grid
- display: grid
- grid-template-columns: 1fr 1fr
- gap: 40px 20px
- align-items: start

### Article
- position: relative (for link overlay)

### Figure
- margin-bottom: 20px

### Article Image
- width: 100%
- height: auto (aspect-ratio ~3:2)
- object-fit: cover
- display: block

### Article Title
- font-size: 24px
- font-weight: 450
- line-height: 29px (1.2)

### Article Time
- font-size: ~17px
- font-weight: 500
- line-height: 25px
- letter-spacing: 0.34px
- text-transform: uppercase

### Article Link
- position: absolute, inset: 0 (covers entire article)
- Makes whole card clickable

## Content

### Article 1
- Image: /images/noem.jpeg
- Alt: "Social Media Marketing Analysis: NEOM Organics"
- Title: "Social Media Marketing Analysis: NEOM Organics"
- Date: "10 May 2023"
- Link: /blog/neom-organics

### Article 2
- Image: /images/farfetch.jpeg
- Alt: "Advertising in a Digital Era: AR Enhanced Advertising"
- Title: "Advertising in a Digital Era: AR Enhanced Advertising"
- Date: "9 May 2023"
- Link: /blog/ar-enhanced-advertising

## Responsive Behavior
- Desktop: 2 columns
- Mobile: single column, full width
