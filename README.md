# Nathani Tutorials — Official Website Prototype

Conversion-focused, mobile-first frontend prototype for **Nathani Tutorials** (*"Excellence in Commerce Education"*), Bilaspur, Chhattisgarh — prepared as a client pitch preview for **Session 2027–28**.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `lucide-react` icons

## Features
- **Top Announcement Bar & Sticky Glassmorphic Navbar** with mobile drawer menu
- **Hero Section** featuring authentic AC classroom photo, 5.0★ rating badge, floating stats, and Bilaspur school trust row
- **Courses & Programs Catalog** with filterable tabs (`Class XI & XII`, `College (UG/PG)`, `CA / CS / CMA Foundation`) and pre-filled WhatsApp enquiries
- **Interactive Hall of Fame** (`2025–26`, `2024–25`, `2023–24 Class XI`, `2023`), Rank 1 & `100/100` Business Studies highlights, mentorship progression spotlight, and zoomable original poster lightbox
- **Why Us Bento Grid & Gallery** with click-to-zoom lightbox
- **Verified Student & Parent Voices** (Justdial 147 ratings & magicpin 30 ratings)
- **Demo Class & Admission Inquiry Form** with live IST open/closed status, 10-digit Indian phone validation, optional Formspree `POST`, and one-click pre-filled WhatsApp send
- **FAQ Accordion**, **Google Maps Location Embed**, **Footer**, and **Floating WhatsApp CTA**

## Local Development
```bash
npm install
npm run dev
```

## Build & Type Check
```bash
npm run typecheck
npm run build
```

## Optional Formspree Setup
Copy `.env.example` to `.env` and add your Formspree endpoint:
```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```
When unset, the form uses a graceful local preview confirmation with a one-click WhatsApp send button.
