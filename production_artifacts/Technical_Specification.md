# Technical Specification — MNS Youth Digital Membership Registration Platform
**Version**: 1.0  
**Status**: AWAITING APPROVAL  
**Date**: 18 July 2026  

---

## 1. Executive Summary

A high-fidelity interactive prototype of a youth digital membership registration platform for Maharashtra Navnirman Sena (MNS). The prototype demonstrates the complete user journey — from language selection through multi-step registration to a success screen with digital ID card, shareable story graphics, and an admin analytics dashboard. All data is mocked. No backend, no real APIs, no SMS/WhatsApp integration. The focus is purely on visual fidelity, page flow, and production-grade UI quality across phone, desktop, and TV screens.

---

## 2. Requirements

### 2a. Functional Requirements

1. User can select language (Marathi / English) on a branded splash page.
2. User can view a formal membership pledge and proceed with a pre-filled mobile number (Step 1).
3. User can view a pre-filled OTP screen with 4 digits and proceed (Step 2).
4. User can view pre-filled personal details form and proceed (Step 3).
5. User can view pre-filled address form and proceed (Step 4).
6. User sees a success/confirmation screen with membership card preview, mocked notification statuses, and an animated live counter (Step 5).
7. User can view a WhatsApp chat mockup showing the ID card delivery message, alongside a zoomed ID card design.
8. User can view 3 shareable Instagram Story / WhatsApp Status graphic mockups in phone frames.
9. User can view a WhatsApp drop-off recovery message mockup with a flow diagram.
10. User can view a full dark-themed admin analytics dashboard with KPI cards, Maharashtra SVG map with positioned dots, district leaderboard, registration timeline chart, and live member feed.
11. All pages are accessible via a persistent "Prototype Navigation" bar — no form completion required to navigate.
12. All "Continue" / "Next" buttons are always active and navigate forward without validation.
13. The step indicator on registration pages accurately reflects the current step.

### 2b. Non-Functional Requirements

- **Responsiveness**: Pages 1–9 must render beautifully on mobile (360px), tablet (768px), desktop (1280px), and large TV (1920px+). Admin Dashboard (Page 10) is desktop-optimised but scrollable on mobile.
- **Performance**: All pages render instantly — no network requests, all data inline/mocked.
- **Typography**: Bilingual Marathi (Devanagari) + English using Google Noto Sans Devanagari + system font stack.
- **Animations**: CSS-only animations for pulsing dots, counter ticks, glow effects. Framer Motion for page transitions and entrance animations.
- **Browser Support**: Chrome, Edge, Safari, Firefox (latest).

### 2c. Explicitly Out of Scope (v1)

1. No real backend, database, or API calls.
2. No actual SMS, WhatsApp, or email integration.
3. No form validation logic — all forms are pre-filled props.
4. No authentication or session management.
5. No localStorage or cookie persistence.
6. No internationalisation framework — bilingual text is hardcoded.
7. No real-time data or WebSocket connections.
8. No accessibility audit (WCAG) — visual fidelity is the priority.

---

## 3. Tech Stack

| Layer | Technology | Version | Reason |
|---|---|---|---|
| Framework | React | 18.x | Component reuse across 10+ pages with complex nested UI |
| Language | TypeScript | 5.x | Type safety for complex mock data structures & props |
| Build Tool | Vite | 5.x | Near-instant HMR, fast builds, zero-config for React+TS |
| Routing | React Router DOM | 6.x | HashRouter for prototype — works without server config |
| Styling | Vanilla CSS | — | Maximum control over custom saffron brand system, no utility class bloat |
| Animations | Framer Motion | 11.x | Smooth page transitions, entrance animations, counter animations |
| Charts | Chart.js + react-chartjs-2 | 4.x / 5.x | Lightweight line chart for admin dashboard timeline |
| Fonts | Google Fonts (Noto Sans Devanagari, Inter) | — | Bilingual Devanagari + Latin typography via CDN |
| Package Manager | npm | — | Standard Node.js package manager |

---

## 4. File Tree

```
app_build/
├── package.json                        # Dependencies and scripts
├── tsconfig.json                       # TypeScript configuration
├── tsconfig.node.json                  # TS config for Vite/Node
├── vite.config.ts                      # Vite build configuration
├── index.html                          # HTML entry point with Google Fonts CDN
│
├── src/
│   ├── main.tsx                        # React DOM root + HashRouter mount
│   ├── App.tsx                         # Route definitions + PrototypeNav wrapper
│   ├── App.css                         # App-level layout styles
│   │
│   ├── styles/
│   │   ├── index.css                   # CSS reset, design tokens, global styles
│   │   ├── pages.css                   # All page-specific styles
│   │   ├── components.css              # All reusable component styles
│   │   └── admin.css                   # Admin dashboard dark-theme styles
│   │
│   ├── data/
│   │   ├── mockData.ts                 # All mock form data, district data, chart data
│   │   └── maharashtraSVG.ts           # Maharashtra state SVG path data + city coordinates
│   │
│   ├── types/
│   │   └── index.ts                    # TypeScript interfaces for all data structures
│   │
│   ├── components/
│   │   ├── PrototypeNav.tsx            # Floating dev-nav bar (always visible)
│   │   ├── SaffronHeader.tsx           # Reusable saffron header with 🔱 logo
│   │   ├── StepIndicator.tsx           # 5-step progress indicator circles
│   │   ├── FormButton.tsx              # Reusable Continue/Back buttons
│   │   ├── MembershipCard.tsx          # Digital ID card component (used on Pages 6, 7)
│   │   ├── MaharashtraMap.tsx          # SVG map with positioned district dots
│   │   ├── TimelineChart.tsx           # Chart.js line chart wrapper
│   │   ├── WhatsAppChat.tsx            # Reusable WhatsApp chat mockup frame
│   │   ├── PhoneFrame.tsx              # Phone frame wrapper for story graphics
│   │   └── ScallopBorder.tsx           # CSS zigzag/scallop decorative border
│   │
│   └── pages/
│       ├── LanguageSelect.tsx          # Page 1: Language selection
│       ├── RegStep1Pledge.tsx          # Page 2: Pledge + Mobile
│       ├── RegStep2OTP.tsx             # Page 3: OTP verification
│       ├── RegStep3Personal.tsx        # Page 4: Personal details form
│       ├── RegStep4Address.tsx         # Page 5: Address form
│       ├── RegStep5Success.tsx         # Page 6: Success / Confirmation
│       ├── WhatsAppIDCard.tsx          # Page 7: WhatsApp chat + ID card
│       ├── ShareableStory.tsx          # Page 8: 3 story graphics in phone frames
│       ├── DropoffRecovery.tsx         # Page 9: Drop-off recovery WhatsApp mockup
│       └── AdminDashboard.tsx          # Page 10: Full admin analytics dashboard
```

---

## 5. Data Models

> Since this is a mocked prototype with no persistence, these are TypeScript interfaces representing the shape of hardcoded data.

### Interface: `MemberData`
| Field | Type | Required | Notes |
|---|---|---|---|
| membershipId | string | Yes | Format: "MNS-2026-452109" |
| surname | string | Yes | Pre-filled: "Patil" |
| name | string | Yes | Pre-filled: "Arjun" |
| middleName | string | Yes | Pre-filled: "Ramesh" |
| dob | string | Yes | Pre-filled: "15/03/2000" |
| mobile | string | Yes | Pre-filled: "+91 98673XXXXX" |
| email | string | No | Pre-filled: "arjun.patil2000@gmail.com" |
| whatsapp | string | No | Pre-filled: "+91 98765XXXXX" |
| education | string | Yes | Pre-filled: "Graduate" |
| occupation | string | Yes | Pre-filled: "Student" |
| address | string | Yes | Pre-filled: "302, Shivaji Nagar, Near Overbridge, Thane West" |
| pinCode | string | No | Pre-filled: "400601" |
| district | string | Yes | Pre-filled: "Thane" |
| loksabha | string | Yes | Pre-filled: "Thane" |
| vidhansabha | string | Yes | Pre-filled: "Thane (West)" |
| nativeVillage | string | No | Pre-filled: "Wada" |
| taluka | string | No | Pre-filled: "Wada" |
| validFrom | number | Yes | 2026 |
| validTo | number | Yes | 2028 |

### Interface: `DistrictData`
| Field | Type | Required | Notes |
|---|---|---|---|
| name | string | Yes | District name (English) |
| nameMarathi | string | No | District name (Devanagari) |
| registrations | number | Yes | Mock registration count |
| x | number | Yes | X position (%) on Maharashtra SVG map |
| y | number | Yes | Y position (%) on Maharashtra SVG map |

### Interface: `RecentMember`
| Field | Type | Required | Notes |
|---|---|---|---|
| initials | string | Yes | e.g., "AP" |
| name | string | Yes | Full name |
| district | string | Yes | District name |
| timeAgo | string | Yes | e.g., "2 mins ago" |

### Interface: `HourlyData`
| Field | Type | Required | Notes |
|---|---|---|---|
| hour | string | Yes | e.g., "12 AM", "1 AM" |
| count | number | Yes | Registrations in that hour |

---

## 6. API Routes / Component Map

### API Routes
> None. This is a fully client-side prototype with zero API calls.

### Pages / Views

| Route (Hash) | Component | Description |
|---|---|---|
| `#/` | `LanguageSelect` | Full-page saffron splash with language toggle (Marathi / English) |
| `#/register/step-1` | `RegStep1Pledge` | Pledge declaration + mobile number input |
| `#/register/step-2` | `RegStep2OTP` | 4-digit OTP input with countdown timer |
| `#/register/step-3` | `RegStep3Personal` | Personal details form (pre-filled) |
| `#/register/step-4` | `RegStep4Address` | Address form (pre-filled) |
| `#/register/step-5` | `RegStep5Success` | Success screen with card preview + live counter |
| `#/whatsapp-card` | `WhatsAppIDCard` | WhatsApp chat mockup + zoomed ID card |
| `#/share` | `ShareableStory` | 3 story graphic mockups in phone frames |
| `#/recovery` | `DropoffRecovery` | Drop-off recovery WhatsApp message mockup |
| `#/admin` | `AdminDashboard` | Full analytics dashboard (dark theme) |

### Reusable Components

| Component | Used On | Description |
|---|---|---|
| `PrototypeNav` | All pages | Fixed bottom/top dev navigation bar with page links |
| `SaffronHeader` | Pages 1–6 | Saffron header band with 🔱 and optional title |
| `StepIndicator` | Pages 2–6 | 5-circle step progress (filled/unfilled) |
| `FormButton` | Pages 2–5 | Back (circle arrow) + Continue (saffron pill) buttons |
| `MembershipCard` | Pages 6, 7 | Full-designed portrait ID card with QR placeholder |
| `MaharashtraMap` | Page 10 | SVG map with 31 district dots, colour-coded |
| `TimelineChart` | Page 10 | Chart.js line chart for hourly registrations |
| `WhatsAppChat` | Pages 7, 9 | Reusable WhatsApp chat interface frame |
| `PhoneFrame` | Pages 8, 9 | Portrait phone mockup frame (9:16 ratio) |
| `ScallopBorder` | Page 1 | CSS zigzag/scallop decorative border |

---

## 7. State Management & Data Flow

```
User clicks nav link / Continue button
  → React Router navigates to new hash route
  → Target page component mounts
  → Component reads hardcoded mock data from data/mockData.ts
  → Renders UI with pre-filled values
  → Framer Motion animates entrance
```

- **State approach**: Essentially stateless. Each page reads from `mockData.ts` constants. No form state management needed since all fields are pre-filled display-only props.
- **Navigation state**: React Router handles the current route. The `PrototypeNav` component uses `useLocation()` to highlight the active page.
- **Animation state**: Framer Motion's `AnimatePresence` wraps route transitions for smooth page-to-page motion.
- **Admin dashboard**: The timeline chart reads from `mockData.ts` hourly data array. The live counter on Page 6 uses a simple `useEffect` + `setInterval` for visual ticking (no real data).

---

## 8. Environment Variables

```env
# No environment variables needed.
# This is a fully client-side prototype with zero external dependencies.
# All data is hardcoded in src/data/mockData.ts
```

> The `.env.example` file is intentionally empty — this prototype has no secrets, no API keys, no backend URLs.

---

## 9. UI/UX Notes

### Design System — Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--saffron` | `#D9531E` | Primary brand — buttons, headers, highlights, borders |
| `--saffron-dark` | `#B84010` | Hover states, deep accents |
| `--saffron-glow` | `#FF6B00` | Glow effects on map dots, animated highlights |
| `--saffron-light` | `#FBEADB` | Card backgrounds, alternating rows, light tint areas |
| `--saffron-lightest` | `#FFF5ED` | Subtle background wash |
| `--charcoal` | `#2B2B2B` | Primary text colour |
| `--dark-bg` | `#1A1A1A` | Admin dashboard background |
| `--dark-card` | `#242424` | Admin dashboard card backgrounds |
| `--dark-border` | `#333333` | Admin dashboard borders, map outline |
| `--white` | `#FFFFFF` | Content backgrounds |
| `--off-white` | `#FAFAF8` | Page backgrounds for registration pages |
| `--success` | `#2E7D32` | Success checkmarks, WhatsApp green |
| `--whatsapp-green` | `#075E54` | WhatsApp header |
| `--whatsapp-light` | `#DCF8C6` | WhatsApp sent message bubble |
| `--nav-dark` | `#1A1A2E` | Prototype navigation bar background |
| `--gold` | `#C49A2A` | Badge accents, founding member highlights |

### Typography

| Element | Font | Weight | Size (desktop) | Size (mobile) |
|---|---|---|---|---|
| Page titles (Devanagari) | Noto Sans Devanagari | 800 | 32px | 24px |
| Page titles (English) | Inter | 800 | 28px | 22px |
| Section headings | Inter | 700 | 22px | 18px |
| Body text | Inter | 400/500 | 16px | 14px |
| Form labels | Inter | 600 | 14px | 13px |
| Small/caption | Inter | 400 | 12px | 11px |
| Admin KPI numbers | Inter | 800 | 48px | 32px |
| Membership card name | Inter | 800 | 20px | 16px |

### Layout Patterns

- **Pages 1–6 (Registration flow)**: Centred single-column, max-width 480px on desktop (mobile-first card-like layout). Saffron header spans full width.
- **Pages 7, 9 (WhatsApp mockups)**: Split layout on desktop (60/40 or centred phone frame). Stacked on mobile.
- **Page 8 (Shareable Stories)**: 3 phone frames side-by-side on desktop, horizontal scroll on mobile.
- **Page 10 (Admin Dashboard)**: Full-width dark theme, CSS Grid — 4-column KPI row, 65/35 map/leaderboard split, 60/40 chart/table split. Stacks vertically on tablet/mobile.

### Key Interactions & Animations

| Element | Animation | Implementation |
|---|---|---|
| Page transitions | Fade + slide up | Framer Motion `AnimatePresence` |
| "Live Now" green dot | Pulsing glow | CSS `@keyframes pulse` |
| Success checkmark | Scale-in bounce | CSS `@keyframes bounceIn` |
| Live member counter | Number tick upward | `useEffect` + `setInterval` incrementing state |
| Map district dots | Glow for high-density | CSS `box-shadow` animation |
| Admin "NEW" badges | Subtle pulse | CSS `@keyframes fadeInPulse` |
| Step indicator | Fill transition | CSS `transition: background-color 0.3s` |
| Scallop border | Static CSS pattern | CSS `radial-gradient` repeating pattern |
| Story cards hover | Lift + shadow | CSS `transform: translateY(-4px)` on hover |

### Party Symbols (Text/Emoji — No Image Files)

| Symbol | Emoji | Represents |
|---|---|---|
| Raj Mudra | 🔱 | Royal Seal of Chhatrapati Shivaji Maharaj — party's central emblem |
| Railway Engine | 🚂 | Official ECI election symbol of MNS |
| Founding Member | 🏅 | Badge for early members |
| Fire | 🔥 | Live/trending indicators |

### Maharashtra Map Specifications

- **Shape**: Simplified but recognisable SVG polygon of Maharashtra — wide Konkan coast on the west, Vidarbha region extending east, Marathwada in the centre-south.
- **Dots**: 31 district dots positioned at approximate geographic coordinates within the SVG viewBox. Dot radius proportional to registration count (min 4px, max 20px for Mumbai).
- **Colour scale**: 0–500 → `#F4C08A` (light saffron) | 500–2000 → `#D9531E` (saffron) | 2000–5000 → `#B84010` (deep orange) | 5000+ → `#FF6B00` with glow | Mumbai → extra large + brightest glow.
- **Labels**: White text labels for top 7 cities: Mumbai, Thane, Nashik, Pune, Nagpur, Aurangabad, Kolhapur.
- **Legend**: Bottom-left colour scale legend with 4 tiers.

---

## 10. Engineer Constraints & Rules

1. Do NOT use any library not listed in Section 3. No Tailwind, no Material UI, no Chakra, no Ant Design.
2. Do NOT create any file not listed in Section 4. If a new file is genuinely needed, annotate it clearly.
3. No environment variables needed — but do NOT hardcode any values that look like real secrets.
4. All mock data MUST live in `src/data/mockData.ts` — not scattered across components.
5. The Maharashtra SVG path data MUST live in `src/data/maharashtraSVG.ts` — keep it separate from component logic.
6. The `PrototypeNav` component MUST appear on every single page — it is the reviewer's primary navigation tool.
7. All "Continue" / "Next" buttons MUST navigate forward unconditionally — zero validation, zero blocking.
8. All form fields MUST be pre-filled with the mock data from Section 5 — reviewers should never need to type.
9. Use CSS custom properties (variables) for the entire colour palette — defined once in `index.css`, used everywhere.
10. No `fetch()`, no `axios`, no `XMLHttpRequest` — absolutely zero network requests anywhere in the codebase.
11. The Admin Dashboard MUST use a visually distinct dark theme — it should feel like a separate product from the registration pages.
12. All Marathi text MUST use actual Devanagari script — no transliteration, no placeholder "Lorem ipsum" in Marathi.
13. Mobile-first CSS: write base styles for mobile, use `min-width` media queries to scale up.
14. CSS animations only — no JavaScript-driven animation loops except for the number counter on the success page.
15. Google Fonts (Noto Sans Devanagari, Inter) loaded via `<link>` in `index.html` — no npm font packages.
