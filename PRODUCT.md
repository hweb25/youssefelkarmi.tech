# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: founders, e-commerce teams and businesses in Spanish-speaking markets and the US who are evaluating Youssef El Karmi as a consultant (confirmed 2026-12-10). They arrive from Google, AI answer engines or a referral, skim for credibility, and decide whether to book or write.

Secondary: professionals who want to learn Product, E-commerce, SEO and AI for business through the blog and, later, courses and digital products.

## Product Purpose

youssefelkarmi.tech is Youssef El Karmi's personal brand platform. It builds authority (ranking on Google and being cited by AI answer engines), turns visitors into qualified consulting leads, and later sells courses and digital products. Success: 10+ qualified consulting leads per month, organic growth, and pages cited in AI answers.

## Positioning

One person who works across Product, E-commerce, SEO and AI for business, so a client gets strategy and execution that connect those four instead of separate specialists. The site itself is proof: bilingual, very fast, and built to rank.

## Operating Context

- Bilingual: Spanish is the default locale, English second. Spanish URL segments: /sobre-mi, /experiencia, /servicios, /contacto, /tienda, /blog.
- Each section has its own URL (no one-page layout). Pages: Home (short intro plus links to sections), About, Experience, Services, Blog, Shop, Contact.
- Content is edited in Payload CMS /admin; the design must survive real CMS content (long titles, missing images, empty lists).
- Light and dark theme with a manual toggle (stored choice, system default).

## Capabilities and Constraints

- Stack: Next.js 16 (App Router, React Server Components) with Payload CMS 3, PostgreSQL, Docker on a Hostinger VPS behind Nginx. Dev site at dev.youssefelkarmi.tech (develop branch), production from main.
- Performance is a hard requirement: PageSpeed 95–100 Performance and 100 SEO, Accessibility and Best Practices on key templates; LCP < 2.0 s, CLS < 0.05, INP < 150 ms. JS budget 100 KB gzipped on public pages. Max two self-hosted font families. Current production scores 100/100/100/100.
- SEO/GEO: structured data, sitemap, hreflang, semantic HTML must be preserved.
- Motion must respect prefers-reduced-motion and never hurt Core Web Vitals.
- Phase 2 (not built yet): member accounts, shop checkout, AI content autopilot.

## Brand Commitments

- Name: Youssef El Karmi. Personal monogram "YK".
- BRD asks for a premium editorial identity, generous whitespace, refined typography, light and dark mode.

## Evidence on Hand

The owner confirmed they have: a professional photo, logos of past employers/clients they may show, and real testimonials/results. None are uploaded yet; they will be added through /admin. Until then the design must look complete without them and must never invent logos, testimonials, client names, numbers or years of experience.

## Product Principles

1. Credibility before persuasion: real proof, plain claims, no inflated numbers.
2. Speed is part of the brand: no design choice may cost the 100 scores.
3. Every page has one clear next step toward contact or booking.
4. Bilingual parity: Spanish and English get equal care.
5. The CMS owns content; the design owns structure and must hold up with any real content.

## Accessibility & Inclusion

WCAG 2.2 AA: keyboard navigation, visible focus, 4.5:1 text contrast, reduced-motion support.
