# ProjectsSection Specification

## Overview
- **Target file:** `src/components/ProjectsSection.tsx`
- **Interaction model:** static (same card pattern as blog posts)

## DOM Structure
- `<section>` — padding
  - `<h2>` "Latest Projects"
  - Grid container (2 columns)
    - 6 articles, each: figure(img) + title + time + link overlay

## Computed Styles
- Same as BlogPostsSection (identical grid, article, figure, title, time styling)
- grid-template-columns: 1fr 1fr
- gap: 40px 20px

## Content

### Article 1
- Image: /images/cleaning.jpeg
- Title: "The rise of cleanfluencers — a dialectical analysis"
- Date: "5 June 2023"
- Link: /projects/cleanfluencers

### Article 2
- Image: /images/car.jpeg
- Title: "Cross-cultural impact on advertising strategies: a critical analysis of intercultural communication present in the automotive industry"
- Date: "20 April 2023"
- Link: /projects/cross-cultural-impact-on-advertising-strategies

### Article 3
- Image: /images/black-mirror.jpeg
- Title: "Critical analysis of Black Mirror's \"Nosedive\" – Podcast"
- Date: "30 January 2023"
- Link: /projects/black-mirror-podcast

### Article 4
- Image: /images/tonic.jpeg
- Title: "Fever-Tree Brand Storytelling and Audit"
- Date: "12 December 2022"
- Link: /projects/fever-tree

### Article 5
- Image: /images/starbucks.jpeg
- Title: "A PESTLE analysis of Starbucks' digital marketing techniques surrounding sustainability"
- Date: "3 November 2022"
- Link: /projects/starbucks

### Article 6
- Image: /images/leadership.jpeg
- Title: "Contemporary Leadership Issues — The Ideal Future Leader"
- Date: "25 April 2022"
- Link: /projects/the-ideal-future-leader

## Responsive Behavior
- Desktop: 2 columns
- Mobile: single column
