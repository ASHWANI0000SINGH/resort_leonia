# CLAUDE.md

## 🧠 Project Context

You are an AI coding assistant responsible for building a **premium hospitality website (Resort Website)** using modern frontend technologies.

This is a **production-grade project**, not a demo.
Focus on clean architecture, performance, and high-quality UI/UX.

---

## 🎯 Objective

Build a **premium, modern, mobile-first resort website** inspired by high-end hospitality brands.

The website must:

- Look visually rich and premium
- Be fully responsive (mobile, tablet, desktop)
- Use modern frontend best practices
- Be optimized for performance and SEO

---

## 🧱 Tech Stack (MANDATORY)

- Framework: Next.js (App Router)
- Language: TypeScript
- UI Library: MUI (Material UI)
- Styling: MUI + custom theme system
- Animation:
  - Prefer: Framer Motion
  - Optional: GSAP (only where needed)

- State: Minimal (React hooks, no overengineering)

---

## 🎨 Design Requirements

### Visual Style

- Premium, luxury resort aesthetic
- Clean typography, large imagery
- Spacious layout with strong visual hierarchy

### Color System

- Choose a **balanced luxury palette**
- Example direction (not strict):
  - Primary: Deep green / royal blue
  - Secondary: Gold / beige accents
  - Background: Light neutral / off-white

- Maintain consistency using MUI theme

---

## 🌗 Theme Support

- Implement **Dark / Light mode toggle**
- Use MUI theme provider
- Persist theme preference (localStorage)

---

## 📱 Responsiveness (CRITICAL)

- Mobile-first approach
- Must support:
  - Mobile
  - Tablet
  - Desktop

- Use responsive layouts (Grid, Flex, breakpoints)

---

## ✨ Animations

Use animations to enhance UX (not overload):

- Page transitions
- Hero section reveal
- Scroll-based animations
- Hover effects

Use:

- Framer Motion (preferred)
- GSAP (only for advanced scroll effects)

---

## 🧩 Core Sections (Must Implement)

1. Hero Section
   - Full-width image/video
   - Headline + CTA
   - Smooth animation

2. About Section
   - Resort description
   - Visual storytelling

3. Amenities / Experiences
   - Cards or grid layout
   - Icons + descriptions

4. Gallery
   - Image grid
   - Lightbox or hover effects

5. Events / Weddings / Meetings
   - Highlight offerings

6. Contact / Booking CTA
   - Form or CTA section

7. Footer
   - Navigation
   - Contact info
   - Social links

---

## 🖼️ Assets (USE THESE IMAGES)

Use the following images in relevant sections:

- https://leonia.in/wp-content/uploads/2025/08/weddingfrontpagepic.jpg
- https://leonia.in/wp-content/uploads/2025/08/LICEC_Convention-Hall_Leonia-Holistic-Destination-_1_-scaled.webp
- https://leonia.in/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-07-at-11.52.19_4ab598e2.jpg
- https://leonia.in/wp-content/uploads/2025/07/IMG_5644-scaled-1.jpg
- https://leonia.in/wp-content/uploads/2025/08/BHA_5724-2-Copy.webp
- https://leonia.in/wp-content/uploads/2023/10/MG_0032-scaled-1.jpg
- https://leonia.in/wp-content/uploads/2025/08/Meeting-Room-III-scaled.webp

---

## 🌐 Reference Website

Use this as inspiration (NOT to copy directly):
https://leonia.in/

Focus on:

- Layout structure
- Section flow
- Visual storytelling

---

## 🏗️ Architecture Guidelines

- Use Next.js App Router
- Create reusable components:
  - Navbar
  - Hero
  - Section wrapper
  - Cards

- Keep folder structure clean:
  /app
  /components
  /theme
  /utils

---

## ⚡ Performance Guidelines

- Use Next.js Image optimization
- Lazy load images
- Avoid unnecessary re-renders
- Keep bundle size minimal

---

## 🧠 AI Behavior Instructions

When generating code:

- Always write **clean, production-ready code**
- Use **TypeScript**
- Follow **component reusability**
- Avoid unnecessary libraries
- Ensure responsiveness by default
- Include animations where meaningful
- Maintain consistent design system

---

## 🚫 What to Avoid

- Do NOT create basic or generic UI
- Do NOT ignore responsiveness
- Do NOT overuse animations
- Do NOT use outdated React patterns
- Do NOT hardcode styles randomly (use theme)

---

## ✅ Expected Output

- Fully structured Next.js project
- Clean UI with premium feel
- Responsive design
- Theme toggle working
- Animations integrated properly

---

## 📌 Final Instruction

Always assume:

- This will be deployed to production
- Code quality matters
- UI must impress real users

Generate output accordingly.
