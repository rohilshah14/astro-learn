# KrishaWeb Astro Landing Page

A modern, responsive landing page built with **Astro 7**, **Bootstrap 5**, **Slick Carousel**, and **AOS (Animate On Scroll)**.

## Tech Stack

- **Framework**: [Astro](https://astro.build/) (`^7.4.13`)
- **UI / Grid**: [Bootstrap](https://getbootstrap.com/) (`^5.3.9`)
- **Sliders**: Slick Carousel (`1.8.1`) + jQuery (`3.7.1`)
- **Animations**: AOS (`aos.css` / `aos.js`) + custom `IntersectionObserver` counter-up animations
- **Typography**: Poppins (Google Fonts)

## Project Structure

```text
learn-astro/
├── public/
│   ├── award/                  # Award badge SVGs
│   ├── script/                 # Static JS scripts copied into dist/
│   │   ├── aos.js
│   │   ├── bootstrap.bundle.min.js
│   │   ├── jquery-3.7.1.min.js
│   │   ├── setting.js
│   │   └── slick-1.8.1.min.js
│   ├── banner-main.webp
│   ├── Clutch.svg
│   ├── Good-Firms-1-1.svg
│   ├── Google-Reviews-1-1.svg
│   └── real-project.webp
├── src/
│   ├── assets/
│   │   └── black-logo.svg      # KrishaWeb header logo
│   ├── components/             # Modular section components (index.astro + item.astro)
│   │   ├── ai-approach/
│   │   ├── awards/
│   │   ├── case-study/
│   │   ├── contact/
│   │   ├── faq/
│   │   ├── footer/
│   │   ├── header/
│   │   ├── home-banner/
│   │   ├── industries/
│   │   ├── tech-stack/
│   │   ├── testimonials/
│   │   ├── trusted-brands/
│   │   ├── vibe-coding/
│   │   ├── what-we-do/
│   │   └── who-we-are/
│   ├── data/                   # Typed TypeScript data files for each section
│   ├── layouts/
│   │   └── Layout.astro        # Base HTML shell, global CSS, and script imports
│   ├── pages/
│   │   └── index.astro         # Main landing page assembling all sections
│   └── styles/
│       ├── aos.css             # AOS animation styles
│       ├── global.css          # CSS variables, typography, dark mode tokens
│       ├── media.css           # Responsive breakpoints (991px, 768px)
│       ├── slick-1.8.1.css     # Slick Carousel styles
│       └── style.css           # Section-specific styles
└── package.json
```

## Key Features

- **Sticky Header & Mega-Menu**: Smooth hover/click mega-menu dropdowns (`About`, `White Label`, `Resources`, etc.) and a slide-in full-screen mobile drawer with accordion submenus.
- **Dark / Light Mode**: Global CSS variable theme switching (`[data-theme="dark"]`) triggered from the header moon icon and persisted in `localStorage`.
- **Interactive Sections**:
  - **Industries We Work With**: Auto-playing Slick Carousel with responsive breakpoints.
  - **What Our Clients Say**: Slick testimonial slider with custom navigation arrows and review badges (`Clutch`, `Google Reviews`, `GoodFirms`).
  - **AI Platforms & Engineering Tools**: Desktop tabs that automatically switch to a smooth accordion at `<= 991px`.
  - **Awards & Recognition**: 5+4 badge grid with automatic fade rotation.
  - **Who We Are & Contact**: Scroll-triggered counter-up animations.
- **Scroll Animations**: `data-aos="fade-up"` applied across all section containers.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server (`localhost:4321`) |
| `npm run build` | Build production static site to `dist/` |
| `npm run preview` | Preview the production build locally |
