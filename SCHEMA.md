# Portfolio HTML Template Schema

This document defines the expected structure and data types for portfolio generation.

## Data Schema (YAML-like representation)

```yaml
portfolio:
  personal:
    name: string (required)
    title: string (required)
    bio: string (required)
    email: string (email format)
    github: string (URL)
    linkedin: string (URL)
    resume: string (URL or file path)
  
  projects: array[Project]
    - Project:
        title: string (required, 2-50 characters)
        description: string (required, 50-300 characters)
        technologies: array[string] (required, 2-8 items)
        lastUpdated: string (date format: "X weeks/months ago")
        links:
          project: string (URL, optional)
          github: string (URL, required)
          demo: string (URL, optional)
        gridPosition: enum
          - "top-left"    (row: 1, col: 1)
          - "top-2"       (row: 1, col: 2)
          - "top-4"       (row: 1, col: 4)
          - "top-right"   (row: 1, col: 5)
          - "bottom-wide-left"   (row: 2, col: 1-2)
          - "bottom-wide-right"  (row: 2, col: 4-5)

  design:
    colors:
      background: hex color (default: #0f0f0f)
      cardBg: hex color (default: #1a1a1a)
      primary: hex color (default: #00f5ff)
      secondary: hex color (default: #0099ff)
      textPrimary: hex color (default: #ffffff)
      textSecondary: hex color (default: #aaaaaa)
      border: hex color (default: #333333)
    
    typography:
      fontFamily: string (default: "Geist")
      monoFont: string (default: "JetBrains Mono")
```

## HTML Element Mapping

### Navigation Bar
```html
<div class="top-nav">
  <div class="nav-content">
    <div class="nav-title">Portfolio</div>
    <div class="nav-links">
      <a href="{github}" class="nav-link">GitHub</a>
      <a href="{linkedin}" class="nav-link">LinkedIn</a>
      <a href="mailto:{email}" class="nav-link">Email</a>
    </div>
  </div>
</div>
```

### Profile Card
```html
<div class="profile-header">
  <div class="profile-avatar">{name.initials}</div>
  <div class="profile-name">{name}</div>
  <div class="profile-title">{title}</div>
  <div class="profile-bio">{bio}</div>
  <div class="profile-buttons">
    <a href="{resume}" class="btn-primary">Resume</a>
    <a href="mailto:{email}" class="btn-secondary">Contact Me</a>
  </div>
</div>
```

### Project Card
```html
<div class="post-card">
  <div class="post-header">
    <div class="avatar">{name.initials}</div>
    <div class="post-meta">
      <div class="post-name">{name}</div>
      <div class="post-time">{lastUpdated}</div>
    </div>
  </div>
  <div class="post-content">
    <div class="post-title">{project.title}</div>
    <div class="post-description">{project.description}</div>
    <div class="tech-tags">
      {project.technologies.map(tech => 
        `<span class="tech-tag">${tech}</span>`
      )}
    </div>
    <div class="project-links">
      {project.links.project && 
        `<a href="${project.links.project}" class="project-link">View Project</a>`
      }
      {project.links.github && 
        `<a href="${project.links.github}" class="project-link">GitHub</a>`
      }
      {project.links.demo && 
        `<a href="${project.links.demo}" class="project-link">Live Demo</a>`
      }
    </div>
  </div>
</div>
```

## CSS Grid Configuration

### Profile Section Container
```css
.profile-section {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 24px;
  grid-auto-rows: max-content;
}
```

### Project Grid Positioning
```javascript
const gridPositions = {
  "top-left": { column: "1", row: "1" },
  "top-2": { column: "2", row: "1" },
  "top-4": { column: "4", row: "1" },
  "top-right": { column: "5", row: "1" },
  "bottom-wide-left": { column: "1 / 3", row: "2" },
  "bottom-wide-right": { column: "4 / 6", row: "2" }
}
```

## Validation Rules

### Personal Information
- ✓ Name: non-empty string, 2-50 characters
- ✓ Title: non-empty string, 2-50 characters
- ✓ Bio: non-empty string, 10-200 characters
- ✓ Email: valid email format
- ✓ URLs: valid HTTP/HTTPS URLs

### Projects
- ✓ Exactly 6 projects required for layout
- ✓ Title: 2-50 characters
- ✓ Description: 50-300 characters
- ✓ Technologies: 2-8 items, each 3-20 characters
- ✓ At least GitHub link required
- ✓ Grid position must be one of the 6 defined positions
- ✓ Each grid position used exactly once

### Design Settings
- ✓ Colors: Valid hex format (#RRGGBB)
- ✓ Font names: Installed or from Google Fonts
- ✓ All colors optional (use defaults if missing)

## Data Transformation Pipeline

1. **Parse:** Read PORTFOLIO_DATA.md
2. **Validate:** Check all required fields present and valid
3. **Transform:** Convert markdown structure to data objects
4. **Enrich:** Add computed fields (initials, grid styles)
5. **Generate:** Create HTML from template with data
6. **Optimize:** Minify and validate output
7. **Write:** Save to index.html

## Example Data Object

```javascript
{
  personal: {
    name: "Lukas Sonnabend",
    title: "Full Stack Developer",
    bio: "Building cool things with React, Node.js, and modern web technologies...",
    email: "hello@sonnabend.xyz",
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
    resume: "#"
  },
  projects: [
    {
      title: "Project Alpha",
      description: "A cutting-edge web application...",
      technologies: ["React", "Node.js", "MongoDB", "WebSocket"],
      lastUpdated: "2 weeks ago",
      links: {
        project: "#",
        github: "#",
        demo: "#"
      },
      gridPosition: "top-left"
    },
    // ... 5 more projects
  ]
}
```

## Command-Line Usage (Future)

```bash
# Generate HTML from markdown
npm run build-portfolio

# Watch for changes
npm run watch-portfolio

# Validate data format
npm run validate-portfolio
```

---

**Schema Version:** 1.0
**Compatible Agent Versions:** 1.0+
