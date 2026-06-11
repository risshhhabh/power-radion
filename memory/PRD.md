# Radion Power — Product Requirements

## Original problem statement
Build a minimalistic, futuristic, clean website for a solar panel company in India.
- No generic "vibe coded" box grids
- Custom 3D-style technical illustrations of On-Grid / Off-Grid / Hybrid systems
- Comprehensive savings calculator with Indian tariffs
- PM Surya Ghar subsidy details (₹78,000 max)
- Refer & Earn partner program

## Brand
- **Name**: Radion Power
- **Tone**: editorial, futuristic, premium — never boxy
- **Tagline**: Built on Trust. Powered by Light.

## Architecture
- React 18 + Tailwind + Shadcn/UI + Lucide Icons + Sonner toasts
- Custom 3D CSS solar diagrams (`SolarSystemIllustrations.css`)
- Custom editorial CSS (`HomeEditorial.css`)
- FastAPI + MongoDB backend (endpoints pending)
- Hosted via supervisor (frontend:3000, backend:8001)

## Pages
| Page | Status |
|---|---|
| Home | ✅ Restructured (carousel + 8 benefits + lead form + 8 why-us) |
| About | ✅ |
| Services | ✅ |
| Calculator | ✅ (Indian tariffs + subsidy logic) |
| PM Surya Ghar | ✅ |
| Refer & Earn | ✅ |
| Contact | ✅ |
| Partners / Blog | ✅ |

## Implemented (this iteration · Feb 2026)
- **System Carousel** on Home — On-Grid/Off-Grid/Hybrid in a slider with left/right arrows + labelled dot indicators. Reuses the existing custom 3D illustrations.
- **8 Solar Benefits — editorial dark section** with giant outlined numbers (01–08) that fill with accent colour on hover, alternating zigzag layout, gradient typography, accent colour bar + italic metric on each row. Strictly non-boxy.
- **Lead Form** on Home (`#lead-form`) with fields:
  - Name (required), Phone (required, validates 10-digit Indian mobile), Email (optional)
  - State dropdown (all 28 states + 8 UTs, required)
  - City dropdown (48 Indian metros + Other, required)
  - Property Type dropdown (7 options, required)
  - Glass-morphism card on a warm gradient backdrop; toast feedback
  - Currently UI-only with optimistic toast (no backend yet — backend hookup is next task)
- **Why Radion Power — sticky editorial section** with 8 points. Sticky heading on the left, thin separator list on the right, hover-grow yellow accent bar. Different visual language from the Benefits section so they read as distinct chapters.

## Pending (next iteration)
- **P0** Backend `POST /api/leads` — persist Home + Contact lead submissions to MongoDB
- **P0** Backend `POST /api/referrals` — persist Refer & Earn submissions
- **P0** Wire Home lead form, Contact form, Refer & Earn form to the new endpoints
- **P0** WhatsApp + Email notification on every new lead (Resend email + WhatsApp deep-link / Twilio)
- **P1** Run `testing_agent_v3_fork` end-to-end (carousel, form validation, submission, dropdowns)
- **P1** Refactor `Home.jsx` (≈700 lines now): extract `SolarSystemCarousel.jsx`, `BenefitsEditorial.jsx`, `LeadForm.jsx`, `WhyRadion.jsx`

## Backlog
- **P2** Admin dashboard at `/admin/leads` to view submissions
- **P2** Track UTM parameters with each lead
- **P2** Generate PDF proposal automatically after lead submission

## Critical design rules
- **No box-grid card layouts.** User has repeatedly rejected them ("AI slop", "vibe coded"). Use editorial typography, asymmetric layouts, sticky scrolling, gradients, large outlined numbers.
- Calculator math (Msg 131, 153) is hardcoded and **must not be altered**.
- PM Surya Ghar subsidy caps at ₹78,000.

## Test credentials
None yet (no auth).

## Known issues / mocks
- **MOCKED**: Home lead-form submission. Currently shows a success toast and resets form locally — does not persist to DB or notify the team. Backend wiring is the next P0 task.
- **MOCKED**: Contact form, Refer & Earn form — same situation as above.
- WhatsApp links are static `mailto:` / `wa.me/` deep-links, no API integration yet.
