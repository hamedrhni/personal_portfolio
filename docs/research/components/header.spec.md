# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** static + hover animations on nav links

## DOM Structure
- `<header>` — flex, space-between, absolute positioned
  - Logo link (`<a href="/">`) containing "Isabella Vranic"
  - `<nav>` — flex row with gap
    - 6 nav links: CV, About, Blog, Projects, Podcast, Contact

## Computed Styles

### Header
- position: absolute
- top: 0, left: 0, right: 0
- z-index: 1000
- display: flex
- justify-content: space-between
- align-items: flex-start
- padding: 24px 3.5vw
- background: transparent
- font-family: "Neue Montreal"
- color: #1a1a1a

### Logo Link
- font-size: 20px
- font-weight: 450
- line-height: 1.2
- text-decoration: none
- text-transform: none

### Nav
- display: flex
- flex-direction: row
- gap: 25px

### Nav Links
- font-size: ~17px
- font-weight: 450
- letter-spacing: 2.1px
- text-transform: uppercase
- line-height: 1.2
- text-decoration: none
- overflow: hidden (for hover clip animation)
- Each link has 2 child elements:
  1. `<span>` with the text (visible by default)
  2. `<div>` clone of text (positioned below, slides up on hover)

## States & Behaviors

### Nav Link Hover
- overflow: hidden clips the animation
- On hover: both text elements translateY(-100%) with transition 0.3s ease
- Effect: text slides up and clone slides into view from below

## Text Content
- Logo: "Isabella Vranic"
- Nav: CV (/cv), About (/about), Blog (/blog), Projects (/projects), Podcast (/podcast), Contact (#contact)

## Responsive Behavior
- Desktop: horizontal nav, all links visible
- Mobile: likely hamburger menu or simplified (extract at 390px showed similar layout compressed)
