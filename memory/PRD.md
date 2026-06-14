# Radion Power — Product Requirements

## Original problem statement
Build a minimalistic, futuristic, clean website for a solar panel company in India.
- No generic "vibe coded" box grids
- Custom 3D-style technical illustrations of On-Grid / Off-Grid / Hybrid systems
- Comprehensive savings calculator with Indian tariffs
- PM Surya Ghar subsidy details (₹78,000 max central + ₹30,000 UPNEDA top-up in UP)
- Refer & Earn partner program
- Sole authorised partner: TATA Power Solar
- Approvals: UPNEDA Registered, PM Surya Ghar Approved (NOT "MNRE Empanelled")

## Brand
- **Name**: Radion Power (only — no "SRC Powertech" anywhere)
- **Tone**: editorial, futuristic, premium — never boxy
- **Tagline**: Built on Trust. Powered by Light.

## Architecture
- React 18 + Tailwind + Shadcn/UI + Lucide Icons + Sonner toasts
- Custom 3D CSS solar diagrams (`SolarSystemIllustrations.css`)
- Custom editorial CSS (`HomeEditorial.css`)
- FastAPI + MongoDB backend (endpoints still pending)
- Hosted via supervisor (frontend:3000, backend:8001)
- `ScrollToTop` component ensures every route change lands at top of page (uses `useLayoutEffect` + manual `scrollRestoration`)

## Pages (all confirmed working)
| Page | Status |
|---|---|
| Home | ✅ Hero · Carousel · Lead Form · 8 Benefits (navy) · Testimonials · Why Radion · 3D Solar CTA |
| About | ✅ TATA-only mention · Achievements section removed |
| Services | ✅ TATA-only mention · Mobile padding reduced |
| Calculator | ✅ Indian tariffs + subsidy logic intact |
| PM Surya Ghar | ✅ Panel Specs & Required Docs removed · UPNEDA ₹30,000 top-up section added |
| Partners | ✅ TATA Power Solar only (with image-or-fallback logo) · UPNEDA/PM Surya Ghar Approved badge |
| Refer & Earn | ✅ |
| Blog | ✅ List view + detail view (`/blog/:id`) · 7 full articles |
| Contact | ✅ "Radion Power Location" map title (was SRC Powertech) |
| Privacy Policy | ✅ NEW page · linked from footer |
| Sitemap | ✅ NEW page · auto-lists every blog article |

## Implemented (current iteration · Feb 2026)
- **ScrollToTop on every route change** — `useLayoutEffect` + native `scrollRestoration = 'manual'`; hash anchors still work via timeout-deferred `scrollIntoView`
- **Sitewide TATA-only branding** — all references to Waaree, Adani, JinkoSolar, Vikram Solar removed across Home/About/Services/Partners/PM Surya Ghar; mock.js `partnerBrands` reduced to single TATA Power Solar entry; warranty wording updated to "25–30 years"
- **No more "MNRE Empanelled"** — Header bar, About narrative, Partners certifications, Calculator disclaimer, Eligibility list, Application Steps and FAQ all updated to "UPNEDA & PM Surya Ghar Approved"
- **No more "SRC Powertech"** — Footer copyright, Contact map title, mock.js comments all updated to "Radion Power"
- **PM Surya Ghar page** — Panel Specifications and Required Documents sections removed; new UPNEDA ₹30,000 state top-up section added with tricolor accents and a ₹1,08,000 max-benefit card breaking down 1/2/3 kW slabs
- **Partners page** — completely redesigned around a single TATA Power Solar card with Wikipedia Tata logo (and a styled TATA wordmark fallback if external image fails); UPNEDA / PM Surya Ghar / BIS / ISO certification badges
- **Blog made functional** — `/blog/:id` route renders a full detail view with kicker, hero image, callout excerpt, structured body sections, inline CTA card, and a "More from the blog" related grid; 7 long-form articles in mock.js
- **About page** — `Our Achievements` section removed entirely; partner narrative reduced to TATA-only; mobile paddings tightened
- **Footer** — "© 2026 Radion Power" copyright; Terms & Conditions link removed; Privacy Policy + Sitemap retained and now lead to working pages; "Partner Brands" link text changed to "TATA Power Solar Partner"
- **Home page mobile responsiveness** — all section paddings reduced (e.g. `py-24 md:py-32` → `py-14 md:py-24 lg:py-32`), carousel slide padding reduced (`p-8 md:p-12` → `p-4 sm:p-8 md:p-12`), solar diagram on phone scales down its components and uses true vertical down-arrows instead of the rotated-by-90deg hack
- **New 3D Solar Panel CTA section** — replaces the boring "Ready to start saving?" panel. Includes:
  - Animated savings counter (`SavingsCounter` component) ticking from ₹0 to ₹6,75,000 (lifetime savings) using IntersectionObserver + requestAnimationFrame
  - 3D-perspective tilted solar panel array (3×2 grid) with cell-grid texture, gold shimmer animation, and a stylised pole/base
  - Sun disc with a slowly rotating dashed ring
  - Sweeping gold underline animation under the word "saving"
  - Auto-scrolling marquee strip with 8 brand value props (PM Surya Ghar, UPNEDA, TATA panels, warranty, etc.)
  - Brand-aligned deep navy `#0b1a30` background with subtle radial glow
- **Testimonials section on Home** — new "Stories from real rooftops" block before Why Radion. Uses 6 detailed Indian customer testimonials from mock.js (3kW Indirapuram, 5kW Bengaluru hybrid, 2kW Lucknow UPNEDA top-up, 4kW Noida On-Grid, 6kW Chennai clinic, 3kW Jaipur). Each card shows star rating, full quote, customer name + location + system-size badge.
- **Lead form chained state→city dropdowns** — UP shows only UP cities; Kerala only Kerala cities; switching state resets city; placeholder reads "Select state first" when no state chosen.

## Pending (next iteration)
- **P0** Backend `/api/leads` + `/api/referrals` + Mongo schemas
- **P0** Wire Home / Contact / Refer & Earn forms to backend
- **P0** Email + WhatsApp alerts on every new lead (Resend API key + destination email required)
- **P1** Full `testing_agent_v3_fork` end-to-end pass
- **P1** Refactor `Home.jsx` (~850 lines now) into smaller components

## Backlog
- **P2** Admin `/admin/leads` dashboard with filters
- **P2** Auto-generated PDF proposal per lead
- **P2** UTM tracking on submissions

## Critical design rules
- **No box-grid card layouts** for any new section
- Calculator math (Msg 131, 153) is hardcoded and must not be altered
- PM Surya Ghar central subsidy caps at ₹78,000; UPNEDA adds ₹30,000 (UP only)
- Sole authorised partner: TATA Power Solar
- Warranty wording: 25–30 years

## Test credentials
None yet (no auth).

## Known issues / mocks
- **MOCKED**: Home lead form, Contact form, Refer & Earn form, Newsletter — all show optimistic toasts only; nothing is persisted to a backend yet
- WhatsApp / mailto links are static deep-links; no Twilio/Resend integration yet
- TATA Power Solar logo: pulled from Wikipedia commons with a CSS wordmark fallback if the external image fails (consider uploading a local TATA logo file for guaranteed render)
