# 🚀 Astro + Sanity CMS

A full-stack, high-performance agency website and blog platform built with **Astro 7** (frontend) and **Sanity CMS** (`astro-sanity/` backend), styled with **Bootstrap 5**, **Slick Carousel**, and **AOS (Animate On Scroll)**.

---

## ✨ Key Features

- 🧭 **Sticky Header & Mega-Menu**: Smooth hover/click mega-menu dropdowns (`About`, `White Label`, `Resources`, etc.) and a slide-in full-screen mobile drawer with accordion submenus.
- 🌗 **Dark / Light Mode**: Global CSS variable theme switching (`[data-theme="dark"]`) persisted in `localStorage`.
- 📰 **Full Blog System (Sanity CMS)**:
  - **Paginated Blog Listing** (`/blog/`, `/blog/2/`, ...) using Astro's `paginate()`.
  - **Global Blog Search** (`/blog-search.json` + debounced `300ms` expandable pill search).
  - **Category & Subcategory Archives** (`/category/<slug>/`) with dropdown filter bar.
  - **Author Directory & Profiles** (`/author/` and `/author/<slug>/`).
  - **Blog Detail Pages** (`/blog/<slug>/`) with title-based slugs, Portable Text rich content, conditional FAQ accordion, Author Box, and dynamic SEO `<title>` / `<meta name="description">`.
- 🎠 **Interactive Sliders & Animations**:
  - **Industries We Work With**: Auto-playing Slick Carousel.
  - **Testimonials**: Slick slider with custom navigation arrows and review badges (`Clutch`, `Google Reviews`, `GoodFirms`).
  - **Tech Stack**: Desktop tabs that switch to a smooth accordion at `<= 991px`.
  - **Counters & Scroll**: Scroll-triggered counter-up animations and `data-aos="fade-up"` across sections.

---

## 🗂️ Project Structure

```text
learn-astro/
├── 📁 astro-sanity/                 # Sanity Studio Backend (CMS)
│   ├── sanity.config.ts             # Studio config (projectId: oy0rx00q, dataset: production)
│   └── 📁 schemaTypes/
│       ├── index.ts                 # Exports all Sanity document schemas
│       ├── blog.ts                  # Blog schema (title, coverImage, description, content, faqs, seo, author, category)
│       └── author.ts                # Author schema (name, slug, role, bio, image)
│
├── 📁 public/                       # Static assets copied directly to dist/
│   ├── 📁 award/                    # Award badge SVGs
│   ├── 📁 script/                   # Static JS (aos.js, bootstrap.bundle.min.js, jquery-3.7.1.min.js, setting.js, slick-1.8.1.min.js)
│   ├── banner-main.webp
│   ├── Clutch.svg
│   ├── Good-Firms-1-1.svg
│   └── Google-Reviews-1-1.svg
│
├── 📁 src/
│   ├── 📁 assets/                   # Bundled assets (black-logo.svg)
│   ├── 📁 components/               # Modular UI components (index.astro + item.astro)
│   │   ├── 📁 ai-approach/
│   │   ├── 📁 author/               # Author directory (list.astro) & profile (index.astro)
│   │   ├── 📁 awards/
│   │   ├── 📁 blog/                 # Blog list (index.astro), card (item.astro), detail.astro, search.astro, pagination.astro
│   │   ├── 📁 case-study/
│   │   ├── 📁 contact/
│   │   ├── 📁 faq/
│   │   ├── 📁 footer/
│   │   ├── 📁 header/
│   │   ├── 📁 home-banner/
│   │   ├── 📁 industries/
│   │   ├── 📁 tech-stack/
│   │   ├── 📁 testimonials/
│   │   ├── 📁 trusted-brands/
│   │   ├── 📁 vibe-coding/
│   │   ├── 📁 what-we-do/
│   │   └── 📁 who-we-are/
│   ├── 📁 data/                     # Typed TypeScript data for landing page sections
│   ├── 📁 layouts/
│   │   └── Layout.astro             # Base HTML shell, dynamic SEO meta, global CSS & scripts
│   ├── 📁 lib/                      # Sanity GROQ API clients
│   │   ├── config.ts                # Sanity projectId, dataset, apiVersion
│   │   ├── blogSanity.ts            # getBlogPosts() with Portable Text, FAQs, SEO & title slugify
│   │   ├── category.ts              # getCategories() (parentCategory + subcategories)
│   │   └── author.ts                # getAuthors()
│   ├── 📁 pages/
│   │   ├── index.astro              # Main landing page
│   │   ├── blog-search.json.ts      # Static JSON endpoint for global blog search
│   │   ├── 📁 author/
│   │   │   ├── index.astro          # /author/ (4-column author directory)
│   │   │   └── [slug].astro         # /author/<slug>/ (Author profile + articles)
│   │   ├── 📁 blog/
│   │   │   ├── [...page].astro      # /blog/, /blog/2/, ... (Paginated blog list)
│   │   │   └── [slug].astro         # /blog/<slug>/ (Blog detail page)
│   │   └── 📁 category/
│   │       └── [slug].astro         # /category/<slug>/ (Category & subcategory archive)
│   └── 📁 styles/
│       ├── aos.css
│       ├── global.css               # CSS variables, typography, dark mode tokens
│       ├── media.css                # Responsive breakpoints (991px, 768px, 640px)
│       ├── slick-1.8.1.css
│       └── style.css                # Section & component styles
│
├── .env                             # Sanity environment variables
├── astro.config.mjs                 # Astro + @sanity/astro integration (via Vite loadEnv)
└── package.json
```

---

## 🛠️ Commands

| Command | Location | Action |
| :--- | :--- | :--- |
| `npm install` | Root & `astro-sanity/` | Install dependencies |
| `npm run dev` | Root | Start Astro dev server (`http://localhost:4321`) |
| `npm run build` | Root | Build static production site to `dist/` |
| `npm run preview` | Root | Preview production build locally |
| `npm run dev` | `astro-sanity/` | Start Sanity Studio locally |
