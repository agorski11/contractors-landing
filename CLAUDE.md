# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

JobLine AI landing page - a Next.js 16 marketing site for an AI-powered voice assistant that answers calls 24/7, books appointments, and qualifies leads for contractors (electricians, plumbers, HVAC, etc.). Single-page design with lead capture form integrated with Make.com webhook.

**Live site:** https://contractors.newfacedesign.com

## Commands

```bash
npm run dev      # Development server at localhost:3000
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
vercel --prod --yes  # Deploy to production
```

## Architecture

### Content-Driven Design
All landing page content lives in `lib/config/contractor.ts`. This single config file (`contractorConfig`) drives every section's text, icons, footer links, and data. To update copy, pricing, FAQs, etc., edit this file rather than individual components.

### Component Structure
- `components/sections/` - Landing page sections (Hero, Problem, Solution, HowItWorks, Testimonials, Pricing, FAQ, CTA)
- `components/ui/` - Base components (Button, Input, Container)
- `components/forms/` - LeadCaptureForm with react-hook-form + zod validation
- `components/layout/` - Header and Footer
- `components/seo/` - JsonLd structured data component

### Icon Pattern
Section components use icon mapping to render lucide-react icons dynamically from config strings:
```tsx
const iconMap = { Phone, CalendarX, ... }
const Icon = iconMap[item.icon as keyof typeof iconMap]
```
When adding new icons to config, import them in the relevant section component and add to its `iconMap`.

### API Route
`app/api/lead/route.ts` - POST endpoint for lead capture:
- Validates with zod (same schema as client)
- Enriches data with vertical/source/timestamp
- Forwards to Make.com webhook (graceful failure handling)

### SEO
- `app/sitemap.ts` - Dynamic sitemap generation
- `app/robots.ts` - Robots.txt configuration
- `app/icon.tsx`, `app/apple-icon.tsx` - Dynamic favicon generation
- `app/opengraph-image.tsx` - Dynamic OG image generation
- `components/seo/JsonLd.tsx` - Structured data (Organization, SoftwareApplication, FAQPage, WebSite schemas)
- Google Analytics 4 configured in `app/layout.tsx`

### Styling
- Tailwind with custom `accent` color palette (cyan-based: `accent-600` = `#0891b2`)
- Custom CSS classes in `globals.css`: `.section-label`, `.section-headline`, `.card`, `.gradient-text`
- Framer Motion for scroll-triggered animations with staggered delays

### Path Aliases
All imports use `@/` prefix (e.g., `@/components/ui`, `@/lib/config/contractor`).

### Utility
`lib/utils.ts` exports `cn()` - combines clsx and tailwind-merge for conditional class merging.

### Deployment
- Hosted on Vercel with custom domain
- Git push triggers auto-deploy (ensure git email matches Vercel account)
- Manual deploy: `vercel --prod --yes`
