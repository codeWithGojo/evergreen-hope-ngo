# Evergreen Hope — Premium NGO & Charity Landing Page (Demo)

A mobile-first charity landing page demo, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide React**.

Designed & developed by **Imegu Favour — Dev Boyz** · [imegu.world](https://imegu.world)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to /out (deploys anywhere, incl. Vercel)
```

## Edit the content

All content lives in **`src/data/site.ts`**: the organisation name, contact details, statistics, programmes, campaigns, stories, testimonials and photo IDs. Items marked `sample` are demonstration data. Replace them with verified figures and real, consented testimonials before launch.

Photos are served from Unsplash. Swap the IDs in `site.ts`, or point `img()` at your own assets in `/public`.

## What's simulated (honestly labelled in the UI)

- **Donations.** The modal summarises the selected gift and states clearly that payment integration is not connected. No payment details are collected. To take real donations, connect Paystack, Flutterwave or Stripe in `DonationSection.tsx`.
- **Volunteer form.** Fully validated, with loading and success states. Nothing is sent anywhere. Wire it up to an API route or form service.
- **Newsletter.** Validated. The success state is explicitly marked as simulated.

## Structure

```
src/
  app/            layout (SEO, fonts, metadata), page, globals.css
  components/     Navbar, MobileMenu, Hero, Statistics, About, ProblemSection,
                  ImpactCards, DonationSection, VolunteerSection, Testimonials,
                  Campaigns, Stories, Newsletter, Footer, Modal, FloatingActions
  components/ui/  Reveal, AnimatedHeading, CountUp, MagneticButton, TiltCard, Photo…
  lib/            UI context (modals, menu), carousel hook
  data/site.ts    all editable content
```

## Motion & accessibility

- Word-mask headline reveals, clip-path image reveals, staggered cards and count-up stats, each played once in view.
- 3D tilt with glare and inner-image parallax, plus magnetic buttons. These respond to mouse pointers only; touch screens get press feedback instead.
- Native scroll-snap carousels with arrow-key support, progress indicators and pause control.
- `prefers-reduced-motion` respected throughout. Includes keyboard focus states, a focus-trapped modal, a skip link and labelled form errors.
