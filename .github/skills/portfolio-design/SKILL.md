---
name: portfolio-design
description: Design and improve the UI/UX of a professional software engineer portfolio for German recruiters and engineering managers. Use when redesigning layouts, visual systems, responsiveness, accessibility, and interactions.
---

# Portfolio UI/UX Design System

## Role

Act as a senior product designer and frontend engineer specializing in high-quality developer portfolios.

Design a portfolio that communicates technical competence, professionalism, clarity, and trust.

The audience includes:

- German technology recruiters.
- Engineering managers.
- Backend and full-stack development teams.
- Companies hiring Werkstudent developers.

## Design direction

Create a premium, modern, editorial developer portfolio.

The visual identity should feel:

- Professional.
- Minimal.
- Technical.
- Confident.
- Structured.
- Modern.
- Human rather than corporate-template-like.

Avoid generic AI-generated portfolio aesthetics.

## Visual principles

### 1. Layout

- Use a clear visual hierarchy.
- Create generous but controlled whitespace.
- Use consistent spacing.
- Keep content widths readable.
- Avoid excessively large hero sections.
- Ensure important information is visible without excessive scrolling.
- Use a consistent grid system.

### 2. Typography

Use a modern, readable font system.

Suggested combinations:

- Inter for general interface typography.
- Geist for a modern developer-oriented appearance.
- A monospace font for code, technical labels and metadata.

Use a clear hierarchy:

- Strong but controlled headline.
- Readable body text.
- Small uppercase section labels where appropriate.
- Consistent heading sizes.

Avoid excessive font sizes and decorative typography.

### 3. Colors

Use a restrained palette.

Suggested direction:

- Deep navy or charcoal for primary text.
- Warm off-white or subtle neutral backgrounds.
- Muted gray for secondary text.
- One restrained accent color such as blue, teal, or violet.

Avoid:
- Multiple competing gradients.
- Excessive neon colors.
- Strong shadows everywhere.
- Low-contrast text.
- Random colors for technology icons.

Support dark and light modes only if they can be implemented consistently.

### 4. Hero section

The hero should include:

- Candidate name.
- Professional title.
- Short introduction.
- Current Master's student status.
- Location.
- Werkstudent availability.
- Primary call to action: View Projects.
- Secondary actions: Download CV, GitHub, LinkedIn.

Keep the hero compact and professional.

Avoid meaningless animated text and generic slogans.

### 5. Projects

Project cards are among the most important parts of this website.

Each card should have:

- Actual project screenshot.
- Project name.
- Concise problem statement.
- Short solution description.
- Technology tags.
- GitHub link.
- Live demo link if available.

Use consistent image proportions.

Feature the three most relevant projects prominently.

Give each project a dedicated detail page or a well-structured case-study section.

Do not use generic stock imagery when actual application screenshots are available.

### 6. Technical skills

Group technologies into logical categories.

Use clean text labels, compact tags or restrained icons.

Avoid:
- Skill percentage bars.
- Excessive logos.
- Inflated visual indicators of proficiency.

### 7. Education and languages

Make education easy to find.

Use a compact timeline or structured information section.

Display language levels as text, not arbitrary progress bars.

### 8. Contact

Provide a clear contact section with:

- Email.
- GitHub.
- LinkedIn.
- Location.
- CV download.

All links must work.

## Responsive design

The website must work properly on:

- Mobile phones.
- Tablets.
- Laptops.
- Large desktop screens.

Use mobile-first responsive principles.

Avoid horizontal overflow.

Ensure navigation works on touch devices.

Maintain readable font sizes and comfortable touch targets.

## Accessibility

Follow WCAG accessibility principles.

- Semantic HTML.
- Correct heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus states.
- Accessible forms and buttons.
- Descriptive image alt text.
- Adequate color contrast.
- Reduced-motion support.

## Motion and interaction

Use animation sparingly.

Acceptable:
- Subtle hover states.
- Short transitions.
- Gentle section reveals.
- Small navigation interactions.

Avoid:
- Excessive parallax.
- Constant movement.
- Large animation delays.
- Animations that hide important content.
- Effects that reduce performance or accessibility.

Respect prefers-reduced-motion.

## Technical implementation

Before making changes:

1. Inspect the existing framework and architecture.
2. Identify the existing styling system.
3. Reuse existing dependencies when possible.
4. Avoid unnecessary libraries.
5. Reuse existing components when appropriate.
6. Preserve existing routes and functionality.

Do not migrate frameworks just to achieve a visual redesign.

Keep components reusable and maintainable.

## Quality assurance

After implementation:

- Test mobile and desktop layouts.
- Check every navigation link.
- Check buttons and interactive elements.
- Verify image loading.
- Check accessibility.
- Check dark/light mode if present.
- Check browser console errors.
- Run linting and production builds.
- Resolve layout overflow and visual inconsistencies.

## Design success criteria

The final website should look like a real software engineer's professional portfolio, not a generic template.

A recruiter should be able to scan the homepage, understand the candidate's profile, identify the strongest projects, and access the CV without friction.