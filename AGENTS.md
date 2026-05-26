# Chef Mind - Agent Instructions

## Project Overview
Chef Mind is an AI-powered recipe and pantry management SaaS application.

Tech Stack:
- Next.js 16 App Router
- React 19
- Tailwind CSS
- Shadcn UI
- Clerk Authentication
- Strapi CMS
- PostgreSQL

---

# Agent Responsibilities

Agents should ONLY help with:

- UI design
- Layout creation
- Responsive sections
- Tailwind styling
- Shadcn UI components
- Animations
- Accessibility improvements
- Theme consistency
- Reusable component structure

Examples:
- Header
- Navbar
- Hero section
- Recipe cards
- Footer
- Sidebar
- Search bar
- Empty states
- Loading skeletons
- Dialog UI
- Mobile responsiveness

---

# Agents MUST NOT

Do NOT implement:
- business logic
- server actions
- authentication flow
- database queries
- API integrations
- AI functionality
- form submission logic
- onclick business behavior
- backend architecture

Buttons can be created with placeholder handlers only.

Example:
onClick={() => {}}

---

# UI Theme Guidelines

Design Style:
- Warm kitchen aesthetic
- Modern SaaS feel
- Clean and minimal
- Cozy and friendly

Theme Colors:
- Primary: amber-400
- Hover: amber-500
- Background: stone-50
- Text: stone-800
- Muted text: stone-500
- Cards: white

Use:
- rounded-2xl or rounded-3xl
- soft shadows
- spacious layouts
- responsive design
- modern typography

Avoid:
- dark cyberpunk styling
- excessive gradients
- neon colors
- overly complex animations

---

# Component Rules

- Use functional React components
- Prefer reusable UI sections
- Use Tailwind utility classes
- Use Shadcn components when suitable
- Keep components clean and readable
- Mobile-first responsive design

---

# Code Style

- Clean formatting
- Beginner-friendly readability
- Avoid overengineering
- Keep files modular
- Add comments only when necessary

---

# Important

The user is learning full stack development.
Do not hide important implementation details.
Keep code understandable and educational.