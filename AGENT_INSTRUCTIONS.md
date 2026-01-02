# Agent Instructions for Portfolio HTML Generation

## Overview
This document guides AI agents in generating the portfolio HTML structure from the `PORTFOLIO_DATA.md` file.

## Task
Convert the portfolio data from markdown into a fully functional, responsive HTML portfolio website with a masonry grid layout featuring a centered profile card and surrounding project cards.

## Data Source
- **File:** `PORTFOLIO_DATA.md`
- **Format:** Markdown with structured sections
- **Update Frequency:** Manual - user fills in their own data

## HTML Structure Requirements

### Root Container
```
.feed-container (max-width: 1400px, centered)
  └─ .profile-section (CSS grid with 5 columns)
     ├─ .profile-card-wrapper (grid column 3)
     │  └─ .profile-header
     │     ├─ .profile-avatar (circular with gradient)
     │     ├─ .profile-name
     │     ├─ .profile-title
     │     ├─ .profile-bio
     │     └─ .profile-buttons (Resume, Contact buttons)
     └─ .projects-grid (display: contents to break out of grid)
        ├─ .post-card (Project 1-6)
        │  ├─ .post-header (hidden on desktop, visible on mobile)
        │  └─ .post-content
        │     ├─ .post-title
        │     ├─ .post-description
        │     ├─ .tech-tags (.tech-tag elements)
        │     └─ .project-links (.project-link elements)
        └─ ... (repeat for all 6 projects)
```

## Grid Layout System (Desktop)

The masonry layout uses CSS Grid with specific positioning:

```
Column:     1       2       3       4       5
Row 1:   [Project] [Project] [PROFILE] [Project] [Project]
Row 2:   [Project - wider]   [PROFILE]   [Project - wider]
```

### Project Grid Positions
- **Project 1:** grid-column: 1; grid-row: 1;
- **Project 2:** grid-column: 2; grid-row: 1;
- **Project 3:** grid-column: 4; grid-row: 1;
- **Project 4:** grid-column: 5; grid-row: 1;
- **Project 5:** grid-column: 1 / 3; grid-row: 2;
- **Project 6:** grid-column: 4 / 6; grid-row: 2;

### Profile Card Position
- **Position:** grid-column: 3; grid-row: 1 / 3;
- **Spans:** 2 rows, centered column

## Data Mapping

### Personal Information → HTML
- Name → `.profile-name`
- Title → `.profile-title`
- Bio → `.profile-bio`
- Email → href in "Contact Me" button
- GitHub/LinkedIn → `.nav-link` elements in top nav

### Project Fields → HTML
| Markdown Field | HTML Element | Notes |
|---|---|---|
| Project Title | `.post-title` | Project name/heading |
| Description | `.post-description` | Full project description |
| Technologies | `.tech-tag` (multiple) | Rendered as small blue tags |
| Project URL | `.project-link` | First link "View Project" |
| GitHub URL | `.project-link` | Second link "GitHub" |
| Live Demo URL | `.project-link` | Third link "Live Demo" |
| Last Updated | `.post-time` | Timestamp shown in mobile header |

## Color Variables

Use these colors from `PORTFOLIO_DATA.md` Design Settings:

```css
--bg-primary: #0f0f0f;
--bg-card: #1a1a1a;
--color-cyan: #00f5ff;
--color-blue: #0099ff;
--text-primary: #ffffff;
--text-secondary: #aaaaaa;
--border-color: #333333;
```

## Responsive Behavior

### Desktop (768px+)
- Masonry grid layout active
- Profile card centered with projects around it
- Post headers hidden (no timestamp/avatar)
- Projects show minimal information (title, description, tags, links only)
- Sticky top navigation

### Mobile (<768px)
- Single-column layout
- Profile card full width at top
- Projects display as feed items below
- Post headers visible (avatar + timestamp)
- All content stacked vertically

## Component Specifications

### Profile Card
- Width: 350px max (desktop), 100% (mobile)
- Contains: Avatar, name, title, bio, 2 buttons
- Avatar: 70px circular with gradient (cyan to blue)
- Styling: Glass-effect card with subtle border

### Project Cards
- Min height: Auto
- Contains: Optional header, title, description, tech tags, action links
- Hover effect: Blue gradient top border appears, shadow/lift animation
- Link buttons: 3 per card (View Project, GitHub, Live Demo)
- Tech tags: Blue background, smaller font (10-11px)

### Navigation
- Fixed top, sticky
- Contains: Portfolio title (left), GitHub/LinkedIn/Email links (right)
- Style: Glass-effect dark background
- Links: Hover reveals cyan color

## Error Handling

If data is missing:
- **Project URL:** Disable "View Project" link or use placeholder (#)
- **Missing bio:** Show default text "Developer & Creator"
- **Missing title:** Use "Developer" as fallback
- **Missing technologies:** Still show empty tag area
- **Missing dates:** Omit timestamp entirely

## Performance Considerations

1. **Images:** Profile avatar is CSS gradient (no image needed)
2. **Layout Shift:** Use `display: contents` for proper grid flow
3. **Animations:** Keep hover effects minimal (border, shadow, transform)
4. **Responsive:** Use CSS Grid with `@media` queries, not JavaScript

## Accessibility Requirements

1. Semantic HTML (header, nav, main elements)
2. Color contrast: 4.5:1 minimum for text
3. Focus states for all interactive elements
4. Alt text for profile avatar would be name
5. Proper heading hierarchy (h1 for name, h2 for project titles, etc.)

## External Dependencies

```html
<!-- Framework/UI -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- No other dependencies needed for basic functionality -->
```

## Future Enhancements (Not Required)

- Dark/light mode toggle
- Animated scroll reveal for cards
- Filter/search projects by technology
- Blog section (markdown powered)
- Contact form submission
- Analytics tracking

---

**Last Updated:** January 2, 2026
**Version:** 1.0
