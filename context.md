# Open Source Hub — Website Context

## 1. Project Overview

Build a premium, modern, responsive website dedicated to showcasing and maintaining my open-source software projects.

This is NOT a personal portfolio website, admin dashboard, or generic SaaS landing page.

It is an independent Open Source Project Hub.

The website currently has one published project but must be architected to support an expanding collection of projects without requiring structural redesigns.

**Primary objective:** Present software projects professionally, communicate their purpose, showcase their technical capabilities, and encourage developers to explore, use, and contribute to them.

## 2. Brand & Visual Identity

Brand: AKS / Vaiaksh

Visual direction:
- Dark-first interface.
- Deep charcoal and dark teal color palette.
- Teal and cyan accents.
- Subtle gradients and ambient lighting.
- Premium typography.
- Clean, spacious layouts.
- Minimal but meaningful animations.
- Professional developer-centric aesthetic.

Avoid:
- Generic SaaS landing page templates.
- Excessive glassmorphism.
- Overloaded dashboards.
- Unnecessary floating elements.
- Excessive rounded cards.
- Huge decorative illustrations.
- Fake statistics, download counts, or testimonials.

The design should feel like an established independent open-source software organization.

## 3. Website Architecture

Create the following sections:

### A. Navigation

- Brand/logo.
- Home.
- Projects.
- Technologies.
- Contribute.
- GitHub link.

Navigation should be responsive and accessible.

### B. Hero Section

Headline direction:

"Building tools. Sharing knowledge. Open by design."

Supporting text:

"Independent software projects built to solve real problems, improve developer workflows, and contribute to the open-source ecosystem."

Include:
- Explore Projects CTA.
- GitHub CTA.
- A subtle technical visual element.

Do not make the hero excessively tall.

### C. Featured Project

Showcase the latest or most important project.

Initially, this is Vaiaksh CP Runner.

The featured project should have:
- Project icon.
- Project name.
- Short description.
- Technology badges.
- Project status.
- GitHub repository link.
- Detailed project page link.

The featured section must work with future projects.

### D. Project Collection

Build a reusable project listing system.

Requirements:
- Responsive grid.
- Search functionality.
- Technology-based filtering.
- Project category filtering.
- Project status indicators.
- Featured project distinction.
- Empty search results state.

Project cards should display:
- Icon.
- Name.
- Short description.
- Languages and technologies.
- GitHub link.
- View details link.

Do not hardcode individual cards into the page component.

### E. Technologies

Show technologies used across published projects.

Examples:
- C++
- Java
- Python
- TypeScript
- JavaScript
- React
- Node.js

Generate this section from project metadata rather than maintaining a separate hardcoded list.

### F. Contribution Section

Explain that the projects are open source and contributions are welcome.

Include:
- Explore repositories.
- Report bugs.
- Suggest improvements.
- Submit pull requests.

Use real GitHub links only.

### G. Footer

Include:
- Brand identity.
- GitHub.
- Main website.
- Contact link.
- Copyright notice.

## 4. Initial Project Data

Create the initial project entry using the following information.

### Vaiaksh CP Runner

Name: Vaiaksh CP Runner

Category: Developer Tools

Type: Visual Studio Code Extension

Version: 0.0.3

Status: Published

Repository:
https://github.com/aks1727/VaiaksCPRunnerExtension_for_vscode

Publisher: aks1727

Description:

A lightweight, low-latency competitive programming runner for Visual Studio Code, engineered for C++, Java, and Python.

Extended description:

Vaiaksh CP Runner provides an integrated execution environment for competitive programming. It features a dedicated side panel, persistent custom input, live output rendering, execution metrics, and automated Time Limit Exceeded safeguards.

Features:

1. Multi-language execution:
   - C++ using g++
   - Java using javac and java
   - Python using python3

2. Interactive side panel:
   - Custom input buffering.
   - Output rendering.
   - Integrated execution interface.

3. TLE protection:
   - Configurable execution timeout.
   - Process termination using SIGKILL.
   - Protection against infinite loops.

4. Execution metrics:
   - Runtime in milliseconds.
   - Peak resident memory usage.
   - Process exit codes.

5. Output protection:
   - Output truncation beyond 50,000 characters.
   - Protection against excessive output freezing the editor.

Requirements:
- GCC / g++.
- JDK 8 or newer.
- Python 3.

Configuration:

- vaiaksh-cp-runner.autoOpenUI: Boolean, default false.
- vaiaksh-cp-runner.panelWidth: Number, default 30, minimum 10, maximum 90.
- vaiaksh-cp-runner.timeout: Number, default 5000 milliseconds.

Keybindings:

- Run: Ctrl + Enter (Windows/Linux), Cmd + Enter (macOS).
- Toggle Panel: Ctrl + Shift + C (Windows/Linux), Cmd + Shift + C (macOS).

Release history:

0.0.2:
- Added automatic UI opening configuration.
- Improved ESLint dependency alignment.

0.0.1:
- Initial release.
- C++, Java and Python execution.
- Split-panel interface.
- Output length protection.

Do not invent a VS Code Marketplace URL or download statistics. Add these later when verified.

## 5. Scalable Data Architecture

This is one of the most important requirements.

All projects must come from a centralized data source.

Suggested structure:

src/
  app/
    page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
    about/
      page.tsx
  components/
    layout/
    home/
    projects/
    shared/
  data/
    projects.ts
  lib/
    projects.ts
  types/
    project.ts

Adapt the structure to the existing repository if one already exists.

Create a reusable Project type containing:

- id
- slug
- name
- description
- longDescription
- category
- version
- status
- featured
- icon
- technologies
- languages
- repositoryUrl
- documentationUrl (optional)
- websiteUrl (optional)
- releaseDate (optional)
- features
- requirements
- keybindings (optional)
- screenshots (optional)

Use TypeScript and strongly typed project metadata.

Every project should automatically receive:
- A project card.
- A project detail page.
- SEO metadata.
- Technology tags.
- Repository navigation.

Adding a new project should require adding one project object, not creating a new page manually.

## 6. Individual Project Pages

Each project should have its own dedicated page.

For example:

/projects/vaiaksh-cp-runner

The page should include:

- Project overview.
- Main features.
- Supported technologies.
- Installation instructions.
- Requirements.
- Configuration.
- Keybindings.
- Release history.
- GitHub repository link.

Use reusable components so future project pages share the same design system while supporting project-specific information.

## 7. Technical Requirements

Preferred stack:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Lucide icons.

If the repository already contains a working stack, inspect it before changing dependencies or architecture.

Requirements:
- Server components by default.
- Client components only when interactivity requires them.
- Responsive layouts.
- Semantic HTML.
- Accessible navigation and controls.
- Optimized images.
- SEO metadata.
- Open Graph metadata.
- Sitemap and robots.txt.
- Proper loading and empty states.
- Clean component separation.

Avoid unnecessary backend infrastructure.

This website should initially be static-data-driven and deployable on Vercel's free tier, subject to its current limits.

## 8. Design Quality

The website must not look like a basic developer tutorial project.

Pay attention to:
- Visual hierarchy.
- Typography.
- Consistent spacing.
- Alignment.
- Contrast.
- Hover states.
- Responsive behavior.
- Subtle transitions.
- Consistent component styling.

Use real project information.

Never generate fake GitHub stars, contributors, downloads, reviews, or usage statistics.

## 9. Future Expansion

The architecture must support:

- Multiple open-source projects.
- Different project categories.
- Different programming languages.
- CLI applications.
- Web applications.
- Developer tools.
- VS Code extensions.
- Libraries and packages.
- Project screenshots.
- Documentation links.
- Releases and changelogs.

The project listing and detail pages should accommodate these different project types without redesigning the website.

## 10. Implementation Instructions

Before implementation:

1. Inspect the entire existing repository.
2. Understand the existing dependencies and framework.
3. Identify existing reusable components.
4. Review the current design and application structure.
5. Prepare an implementation plan.

Then implement the complete website.

Do not stop after creating a hero section or static mockup.

Deliver a working website with:
- Fully functional navigation.
- Project listing.
- Search and filters.
- Featured project.
- Individual project detail page.
- Responsive layouts.
- Real repository links.
- SEO configuration.

Test the application using the available build and lint commands.

Fix TypeScript errors and build failures.

# 11. Advanced Visual Experience & Motion Direction

## Design Ambition

The website must deliver an exceptionally polished, immersive and fluid experience.

Do not build a conventional portfolio, GitHub repository listing, SaaS landing page or generic dashboard.

Create an experimental digital environment dedicated to open-source engineering.

Creative direction:

"An immersive engineering laboratory where independent software projects become experiences."

The visual identity should combine:
- Cinematic dark interfaces.
- Deep charcoal and dark teal.
- Electric cyan and restrained teal illumination.
- Experimental typography.
- Technical visual compositions.
- Layered depth.
- Subtle ambient animation.
- Editorial layouts.

The design must be visually distinctive without sacrificing usability.

## Hero Experience

Create an impressive first-screen experience.

Requirements:
- Large, expressive typography.
- Carefully choreographed entrance animations.
- Atmospheric animated background.
- Subtle particle field, technical grid or abstract geometry.
- Strong visual hierarchy.
- Clear Explore Projects interaction.
- GitHub call to action.
- Responsive composition.

The hero must feel designed, not assembled from a generic template.

Avoid oversized empty spaces and unnecessary decorative elements.

## Motion Design System

Motion is a fundamental part of the experience.

Implement a consistent animation language across the entire website.

### Page transitions
- Smooth transitions between routes.
- Coordinated content entrance and exit.
- No abrupt flashes or layout jumps.
- Avoid unnecessarily delaying navigation.

### Scroll interactions
- Subtle section reveal animations.
- Staggered content entrances.
- Carefully controlled parallax.
- Scroll-linked visual transitions where meaningful.
- No aggressive scroll hijacking.

### Project cards
- Subtle pointer-responsive movement.
- Depth and lighting effects.
- Smooth hover transitions.
- Animated technology indicators.
- Interactive visual previews.
- Consistent interaction behavior across cards.

### Micro-interactions
- Animated buttons.
- Smooth navigation indicators.
- Subtle icon transformations.
- Interactive links.
- Responsive feedback for all clickable elements.

Every animation should have a purpose.

## Visual Composition

Do not use the same card layout for every section.

Experiment with:
- Asymmetric project showcases.
- Full-width featured project sections.
- Editorial typography.
- Layered visual compositions.
- Horizontal project galleries where appropriate.
- Alternating content and visual layouts.
- Technical diagrams and project-specific visuals.

Maintain consistent spacing and a coherent design system.

## Project Identity

Each project should feel like an independent product.

Vaiaksh CP Runner should have its own visual presentation, incorporating its identity as a developer productivity tool.

Use actual project screenshots when available.

Do not invent screenshots, interface capabilities or product metrics.

Future projects should be able to have their own accent treatments or visual identities while remaining part of the same overall platform.

## Performance & Accessibility

A beautiful website that stutters is a failed implementation.

Requirements:
- Maintain smooth interactions on ordinary laptops.
- Avoid unnecessary WebGL rendering.
- Lazy-load expensive visual elements.
- Respect prefers-reduced-motion.
- Avoid excessive DOM animation.
- Avoid animation-induced layout shifts.
- Keep scrolling responsive.
- Ensure mobile interactions work without hover.
- Maintain keyboard accessibility.
- Preserve readable contrast.

Use CSS transforms and opacity for animations whenever possible.

Do not animate every element simultaneously.

## Quality Standard

The finished website should feel like a professionally art-directed digital product.

Before considering the implementation complete:

1. Review every section visually.
2. Test navigation transitions.
3. Test all hover and click interactions.
4. Test mobile responsiveness.
5. Test reduced-motion behavior.
6. Check for animation jank.
7. Verify that the experience remains excellent when multiple projects are present.

Do not settle for a functional but visually ordinary result.

**Final design principle:**

Build the platform as if it already hosts 30 high-quality open-source projects, even though only one project is currently available.

The design should look complete today and remain structurally scalable tomorrow.

