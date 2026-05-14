# Anna Landing Page — Sections Plan (REVISED)
## Strictly follows `anna-claude-design-pastes-revised (1).md`

> **Source of truth:** the Claude Design Paste file in the workspace root.
> Total page = **4 sections + footer**. Hero is done. Three sections + footer remain.
> No pricing. No testimonials. No FAQ. No founders' page.
> Pricing was explicitly removed per user direction.

---

## Design Tokens (already in codebase, use exactly)

| Token | Hex | Purpose |
|---|---|---|
| `--haldi-deep` | `#D4862C` | Parents' world deep gold |
| `--marigold` | `#F58A1F` | Parents' world bright marigold |
| `--terracotta` | `#B85042` | Parents' world earth red |
| `--khadi-cream` | `#F5EBDC` | Parents' world background |
| `--sandalwood-deep` | `#6B4423` | Parents' world text |
| `--midnight-slate` | `#0A0E1A` | Son's world background |
| `--steel-mist` | `#2B3340` | Son's bubbles bg |
| `--phosphor-white` | `#E8ECEF` | Son's world text |
| `--code-cyan` | `#4ECDC4` | Son's accents |
| `--anna-saffron` | `#E89B4A` | PRIMARY CTA — never blue |
| `--whatsapp-whisper` | `#25D366` | Only true WhatsApp moments |

**Fonts (already wired in `layout.tsx`):**
`font-display` Fraunces · `font-ui` Geist Sans / Mukta Vaani · `font-mono` JetBrains Mono · `font-hindi` Mukta Vaani Devanagari

**Existing components to reuse:** `ChatBubble`, `TypingIndicator`, `VoiceNoteBubble`, `ApprovalCard`, `GoldenThread`

**Border radius rules:** max 12px. NO pill shapes. NO fully rounded buttons.

**Shadow rules:**
- Parents' world: `0 8px 24px rgba(212,134,44,0.15), 0 2px 8px rgba(107,68,35,0.1)`
- Son's world: `inset 0 0 40px rgba(78,205,196,0.08)` (inner glows only)

**Anti-bug rules (from Hero fixes):**
- NO `filter: blur()` on rgba radial gradients
- NO `maskImage: radial-gradient(...)` on Chrome
- NO `mix-blend-mode` on rgba layers
- For Fraunces italic: `style: ["normal", "italic"]` is already loaded — Tailwind `italic` class will work

---

## Page Order (`src/app/page.tsx`)

```tsx
import Hero from "@/components/Hero";
import TwoWayStreet from "@/components/TwoWayStreet";    // § 2
import EngineRoom from "@/components/EngineRoom";        // § 3
import WeekInHousehold from "@/components/WeekInHousehold"; // § 4
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-midnight-slate">
      <Hero />
      <TwoWayStreet />
      <EngineRoom />
      <WeekInHousehold />
      <Footer />
    </main>
  );
}
```

---

## § 2. THE TWO-WAY STREET

**File:** `src/components/TwoWayStreet.tsx`
**Spec reference:** PASTE 3 in design paste file
**Narrative:** Maa fills in small daily asks. Beta either approves them in a tap OR directly initiates recurring care (Sunday biryani, monthly coffee). BOTH flows. BOTH are care.

### Layout — Natural Vertical Timeline (NO pinned horizontal scroll)

**Important UX decision:** do **not** use scroll-pinning or horizontal lanes here. The earlier pasted concept was cinematic but frustrating for users who want to keep scrolling. This section must respect normal vertical scroll. Users can skim it, pause on cards, or skip it without being trapped.

The section is now a vertical two-world timeline:

- Maa moments appear as warm khadi-cream cards.
- Beta moments appear as cool steel-mist cards.
- Anna is represented by a central saffron bridge thread with lit diyas.
- Each card can expand on tap/click to show Anna's follow-through.
- No GSAP ScrollTrigger is required for this section. Use Framer Motion only.

### Headline Block

- **Headline** (Fraunces 72pt, second line italic, white):
  ```
  They run the kitchen.
  You keep it stocked.
  ```
- **Sub-headline** (Geist Sans 16pt, phosphor-white/60):
  > She won't always tell you. But she'll tell Anna.

### Timeline Beats

Six beats, alternating Maa and Beta:

| # | Side | Time | Card |
|---|---|---|---|
| 1 | Maa | `MON · 7:12 AM` | Voice note: `"Anna, आटा खत्म हो गया बेटा।"` / `"Anna, we're out of atta."` |
| 2 | Beta | `MON · 7:22 AM` | Approval: `"Approve — Maa's weekly groceries"` / `₹1,840 · one tap` |
| 3 | Maa | `TUE · 8:42 AM` | Voice note: `"अन्ना, गैस ख़त्म होने वाला है।"` / `"Anna, gas is almost over."` |
| 4 | Beta | `TUE · 1:14 PM` | Approval: `"Yes"` / `Beta in a meeting · approval sent` |
| 5 | Beta | `FRI · 6:20 PM` | Direct initiation: `"Anna, Sunday biryani for home — Paradise family pack, 1 PM, every week."` |
| 6 | Maa | `SUN · 1:00 PM` | Delivery: `✅ DELIVERED · Sunday 1:00 PM` / `Paradise Family Pack Biryani · scheduled by Beta` |

### Card Styling

- Maa cards: `bg-khadi-cream`, sandalwood text, warm parent-world shadow.
- Beta cards: `bg-steel-mist`, phosphor-white text, cyan inner glow.
- Cards use max `rounded-lg`, never pill shapes.
- Cards have slight rotation (`±0.45deg`) to preserve the floating-chat-cinema language.
- Voice cards include waveform bars using `@keyframes wave-pulse`.
- Approval/direct cards use Lucide icons (`CheckCircle2`, `RotateCw`).

### Anna Bridge

- Center vertical thread on desktop, hidden on small screens.
- Thin saffron gradient line down the middle.
- Small saffron orbs shimmer vertically with `vertical-orb-drift`.
- Each timeline beat has a lit diya marker on the center thread.
- Lamps are always visible; this is the emotional continuity from the rejected lane concept.

### Expand Interaction

Each card expands on click/tap to reveal:

1. Anna's follow-up message in saffron.
2. A delivery/confirmation strip with `whatsapp-whisper` green left border.

Use Framer Motion `layout` + `AnimatePresence`. No GSAP.

### Mobile Behavior

- Single column.
- Cards stack naturally.
- Each card shows a small diya marker underneath with the line `Anna bridges this ask`.
- No pinned scroll. No horizontal movement. No forced reading.

---

## § 3. THE ENGINE ROOM (Aarti Pipeline)

**File:** `src/components/EngineRoom.tsx`
**Spec reference:** PASTE 4 in design paste file
**Audience:** technical evaluators and users who care how it works. Show the system beautifully without naming external vendor dependencies.

### Layout — Full-Bleed Dark, Natural Scroll

**Important UX decision:** do **not** pin this section either. It should feel like a premium technical exhibit, not a scroll trap. The user sees the whole pipeline as they reach the section and can continue scrolling normally.

- Background: full-bleed `--midnight-slate`
- Desktop: horizontal 5-node pipeline across the screen
- Mobile: vertical node stack
- Nodes connected visually by **stylized KOLAM PATTERNS** — tiny saffron dots arranged in traditional South Indian floor-art geometry. **NOT generic Tron lines.**
- A ghost message animates continuously across the desktop pipeline as a decorative/explanatory loop, independent of scroll position.

### Kolam Pattern Connectors

Between each pair of adjacent nodes, draw a kolam-inspired connector:
- ~30-40 small saffron dots (`r=1.5`) arranged in a symmetric repeating geometric pattern
- Examples of valid kolam motifs: diamond grids, concentric circles of dots, lotus-petal arrangements
- Implemented as SVG with `<circle>` elements
- A "particle" travels through this kolam path — a brighter saffron orb that lights up dots as it passes (use CSS `currentColor` transitions or SVG SMIL with `<animate>`)

### Headline (above pipeline)

- Fraunces 56pt, two-line, second line italic:
  ```
  Maa asks. You approve. Anna executes.
  The pipeline in between.
  ```
- Sub-line in Geist Sans 14pt phosphor-white/50, centered below

### THE 5 NODES (left to right)

#### Node 1 — WhatsApp Inbound

- **Visual:** Pulsing `--whatsapp-whisper` (#25D366) orb, ~60px diameter, with continuous breath scale (1.0 → 1.08 → 1.0, 2s loop)
- **Around it:** 3-4 floating message-bubble icons orbiting slowly (CSS rotate animation, 12s)
- **Label below:** `WHATSAPP INBOUND` in JetBrains Mono 11pt, phosphor-white
- **[Inspect →] button** (small, anna-saffron text) below the label
- **Inspect drawer content (slides in from right when clicked):**
  ```json
  {
    "from": "+91-XXXXXXXX",
    "type": "voice_note",
    "media_url": "https://...mp3",
    "timestamp": "2025-XX-XX 09:14:22",
    "message_body": null,
    "language_detected": "hi-IN"
  }
  ```

#### Node 2 — Anna Reasoning Layer (CENTERPIECE — biggest, most attention)

- **Visual:** Large pulsating geodesic orb rendered via React Three Fiber
- ~3000 vertices wireframe geometry
- Glow shader: emissive `--anna-saffron` with bloom post-processing
- **Interaction:** When cursor approaches the orb, the mesh subtly distorts toward the cursor like gravitational lensing (use `useFrame` to compute distance from cursor and offset vertices)
- **Around the orb:** 3D text labels floating in space (use `@react-three/drei`'s `<Text>`) showing the parsed intent:
  ```js
  {
    intent: "approval_request",
    from: "parent_account.maa",
    items: [
      { name: "atta", quantity: "5kg", est_price: "₹350" },
      { name: "dal", quantity: "2kg", est_price: "₹240" },
      { name: "oil", quantity: "1L", est_price: "₹180" }
    ],
    cart_total_estimate: "₹770",
    awaiting_approval_from: "beta_account",
    detected_intent_tag: "weekly_household_replenish"
  }
  ```
- **Label below:** `LLM · INTENT PARSER` in JetBrains Mono 11pt
- **[Inspect →]** opens a drawer showing the internal reasoning template + few-shot examples used

#### Node 3 — Approval Handshake (NEW — THE differentiator)

- **Visual:** Small diamond-shaped node (rotated square SVG), `--anna-saffron` filled
- Pulses softly (1.5s breath)
- **Animation sequence (runs on a loop):**
  1. Diamond pulses
  2. A small saffron particle emits UPWARD to a mini "Beta WhatsApp" node (small steel-mist square ~24px) positioned ABOVE the diamond
  3. Brief pause (waiting for approval)
  4. A green "approve" particle emits BACK DOWNWARD from the Beta node to the diamond
  5. Diamond flashes bright once
  6. Flow continues right to Node 4
  7. Reset after 4s
- **Label below:** `APPROVAL HANDSHAKE · 3-WAY` in mono caps anna-saffron
- **[Inspect →]** shows the approval message template:
  ```
  Template sent to Beta:
  "Maa's weekly list — {items}. Total: ₹{total}. Approve?"
  
  Awaited response schema:
  {
    decision: "approve" | "reject" | "modify",
    modifications?: {...}
  }
  ```

#### Node 4 — Commerce Layer

- **Visual:** Isometric SVG server rack (3-tier rack with subtle cyan/saffron accent lights blinking)
- Use a simple SVG illustration: rectangle outlines stacked, small LED dots in `--code-cyan` and `--anna-saffron` with staggered blink animation
- **Around the rack:** 4 floating chips showing generic commerce function names in JetBrains Mono 11pt:
  - `search_providers(query, address)`
  - `get_cart_estimate(items, address)`
  - `place_order(cart_id, payment_method_id)`
  - `track_delivery(order_id)`
- **Label below:** `COMMERCE LAYER · ORDER ORCHESTRATION` mono caps
- **[Inspect →]** shows full schema for `place_order`:
  ```ts
  type PlaceOrderRequest = {
    cart_id: string;
    payment_method_id: string;
    delivery_address: {...};
    special_instructions?: string;
  };
  
  type PlaceOrderResponse = {
    order_id: string;
    eta_minutes: number;
    status: "placed" | "pending_payment" | "failed";
  };
  ```

#### Node 5 — Order Confirmation (final node)

- **Visual:** Single node that SPLITS into two outgoing light streams as the ghost message reaches it
- The split point is the node itself
- Two diverging paths flow outward (left-up curve in `--anna-saffron` for Maa's confirmation, right-up curve in `--code-cyan` for Beta's receipt)
- Each path ends at a small chat-bubble icon:
  - Warm path → `--khadi-cream` bubble: "Order confirmed, Aunty"
  - Cool path → `--midnight-slate` bubble with `--code-cyan` border: "Order placed. ETA 10 AM tomorrow."
- **Label below:** `DUAL CONFIRMATION` mono caps

### Ghost Message Journey (key interaction)

- On scroll into section: A single bright orb (the "ghost message") spawns at Node 1
- Over ~8 seconds, it travels through ALL 5 nodes following the kolam paths
- At Node 3 (Approval Handshake), it PAUSES for ~1.5s while the approval mini-flow plays
- At Node 5, it splits into two outgoing streams
- After completion, restarts after 3s delay (continuous loop)
- Implement using Framer Motion keyframe animation or CSS keyframes. Do **not** tie it to scroll progress.

### Hover Behavior

- Hovering over any segment (kolam path) ACCELERATES the particle flow in that segment (speed multiplier 2x, easing back to 1x after mouse leaves)

### Inspect Drawer

- Single drawer component, slides in from right (Framer Motion `<motion.div>` with `x: "100%"` → `x: 0`)
- Width: 480px desktop, full-width mobile
- Background: `--midnight-slate` with 1px `--code-cyan/20` left border
- Header: node title + close X
- Body: JSON / schema in JetBrains Mono with syntax highlighting (use simple regex coloring or `react-syntax-highlighter`)
- Backdrop: `rgba(0,0,0,0.6)` with click-outside-to-close

### Bottom Strip

- After the 5 nodes, a thin horizontal strip in mono caps phosphor-white/50:
  ```
  AI REASONING LAYER · ORDER ORCHESTRATION · WHATSAPP CHANNEL
  ```

### Mobile

- Pipeline becomes VERTICAL stack of nodes (no horizontal scroll-pin)
- Kolam connectors run vertically
- Geodesic orb is still rendered but smaller (~200px)
- Each node is a card with the [Inspect →] button still functional
- Section flows naturally with vertical scroll

---

## § 4. A WEEK IN THE HOUSEHOLD

**File:** `src/components/WeekInHousehold.tsx`
**Spec reference:** PASTE 5 in design paste file
**Closing section.** Message: RHYTHM and CONSISTENT PRESENCE through small daily logistics. **NO heavy emotional/tearjerker copy.** Both approval flows AND direct initiations shown.

### Layout — Vertical Slow-Scrolling Timeline

- Background: gradient transition from `--midnight-slate` at top to a slightly warmer slate (`#13182A`) at bottom
- Generous spacing between frames (160px gap minimum)
- Each frame fades in on scroll with **subtle Ken Burns zoom** on its background (1.0 → 1.05 over the scroll duration)
- Alternating left/right alignment (8 frames total)
- Use Framer Motion `whileInView` with `viewport={{ once: true, margin: "-120px" }}`

### Vertical Connector

- A faint vertical saffron line runs down the center, connecting all frames
- Line is dashed (CSS `border-left: 1px dashed rgba(232,155,74,0.25)`)
- Each frame "tap point" on the line has a small saffron dot
- Dot expands and lights up briefly as the frame fades in (scale 1 → 1.3 → 1, 0.4s)

### THE 8 FRAMES (in chronological order)

Each frame is a "WhatsApp/notification artifact" — styled to look like a screenshot of a chat exchange OR a delivery notification.

#### Frame 1 — MONDAY MORNING (left-aligned, approval moment)

- **Style:** Two stacked ChatBubbles inside a soft cream slab
- **Content:**
  - Anna → Beta: `"Maa's list this week — atta, dal, oil, palak. ₹1,840. Approve?"` (ChatBubble variant="anna")
  - Beta → Anna: `"Approve ✓"` (ChatBubble variant="son")
- **Footer caption** (mono caps anna-saffron/60):
  ```
  MONDAY · 7:22 AM · BETA AT GYM IN BENGALURU
  ```

#### Frame 2 — MONDAY (right-aligned, delivery notification)

- **Style:** Delivery notification card — `--whatsapp-whisper` left border, white background, sandalwood-deep text
- **Content:**
  - `✅ DELIVERED to SHARMA RESIDENCE · Monday 10:14 AM`
  - `Items: 14 (weekly grocery list)`
  - Note from Anna in italic Fraunces 16px: *"Aunty, beta ne approve kar diya tha. Enjoy."*
- **No footer caption** (the time is in the notification itself)

#### Frame 3 — TUESDAY (left-aligned, Maa's voice note)

- **Style:** `VoiceNoteBubble` (existing component) in cream slab
- **Content:**
  - 🎙️ `0:07` — Hindi: `"अन्ना, गैस ख़त्म होने वाला है।"`
  - Caption below: `"Anna, gas is almost over."`
- **Footer caption:**
  ```
  —MAA · TUESDAY 8:42 AM
  ```

#### Frame 4 — TUESDAY AFTERNOON (right-aligned, fast approval handshake)

- **Style:** Three stacked ChatBubbles in a slate slab — shows the rapid 3-step handshake
- **Content:**
  - Anna → Beta: `"Maa: gas low. Book cylinder for tomorrow 3 PM?"`
  - Beta → Anna: `"Yes"`
  - Anna → Maa: `"Done aunty. Kal 3 baje aayega."`
- **Footer caption:**
  ```
  TUESDAY · 1:14 PM · BETA IN A MEETING
  ```

#### Frame 5 — SUNDAY (CENTERED, full-width — the recurring biryani)

- **Style:** Larger ceremonial delivery card, centered, with subtle saffron glow halo
- **Content:**
  - `✅ DELIVERED · Sunday 1:00 PM`
  - `Item: Paradise Family Pack Biryani`
  - Sub-line in mono: `SCHEDULED BY BETA IN BENGALURU · RECURRING WEEKLY`
  - Note from Anna in italic Fraunces 16px: *"Enjoy lunch :)"*
- This is the visual climax — biggest frame, most ornate

#### Frame 6 — SUNDAY EVENING (left-aligned, Maa's small acknowledgment)

- **Style:** Single Maa ChatBubble in cream slab
- **Content:**
  - `"Beta, biryani was good. Same time next week?"`
- **Footer caption:**
  ```
  —MAA · SUNDAY 2:31 PM
  ```

#### Frame 7 — SUNDAY EVENING (right-aligned, Beta's brief reply)

- **Style:** Single Beta ChatBubble in slate slab
- **Content:**
  - `"Already scheduled Maa. Every Sunday. 👍"`
- **Footer caption:**
  ```
  —BETA · SUNDAY 2:33 PM
  ```

#### Frame 8 — FULL-BLEED BLACK CTA (centered, the close)

- **Style:** Full-bleed `--midnight-slate` (deeper than the rest of section, push to `#06080F`)
- **Final headline** (Fraunces Display 120pt on desktop, 56pt mobile, two-line, second line italic with tri-color gradient like Hero):
  ```
  You're not visiting on weekends.
  You're keeping the lights on.
  ```
- **Primary CTA below — large `--anna-saffron` button:**
  - Text: `Start Anna on WhatsApp →`
  - Style: `bg-anna-saffron`, `text-khadi-cream`, padding 18px 40px, border-radius `4px` (per design rules), Fraunces 18px medium
  - **On hover:** emits the golden thread — same particle effect as Hero's GoldenThread, briefly arcing off the right edge of the screen (use a small canvas overlay triggered on hover)
  - **On click:** opens `https://wa.me/91XXXXXXXXXX?text=Hi%20Anna` in new tab
- **Secondary CTA — small ghost link below the primary:**
  - Text: `For developers: see the order pipeline →`
  - Style: small Fraunces italic 14px, anna-saffron/70
  - Click: smooth-scrolls back to Section 3 (`#engine-room`)

### Animation Choreography

- Frames 1-7 use Framer Motion `whileInView` with stagger
- The vertical saffron connector line **draws itself** as user scrolls (use `useScroll` + `useTransform` to control `pathLength` of an SVG path running down the center)
- Each "tap point" dot lights up when its frame enters viewport
- Frame 8 (the CTA) has a stronger entrance: scale from 0.96 → 1.0, opacity 0 → 1, duration 0.8s
- The headline in Frame 8 has the slowly-shifting gradient animation (background-position 8s loop)
- The primary CTA button has a subtle breath scale (1.0 → 1.012 → 1.0, 3s loop)

### Mobile

- Single vertical column, frames stack with 80px gap
- Frame 5 (biryani) remains centered and slightly larger than others
- Frame 8 CTA reduces headline to 48px, button becomes full-width-minus-padding

---

## § 5. FOOTER

**File:** `src/components/Footer.tsx`
**Spec reference:** PASTE 5 in design paste file (last block) — MINIMAL.

### Layout — Minimal Single Strip

- Background: `--midnight-slate`
- Padding: 48px top / 32px bottom
- Single row on desktop, stacks on mobile
- Max-width: `1180px`, centered, padding 24px

### Content (in order, left to right on desktop)

**Left:**
- ANNA wordmark — diya flame SVG (reuse from Hero, 16px) + "Anna" in Fraunces Display 32pt, phosphor-white

**Center:**
- Tagline in Geist Sans 14pt, phosphor-white/60:
  > "Built with love in Secunderabad. Powered by Anna's approval-first order pipeline."

**Right:**
- Three small links in JetBrains Mono 11pt, phosphor-white/40 (hover: anna-saffron):
  - `PRIVACY`
  - `TERMS`
  - `CONTACT`

### Bottom-Right Decorative

- A small lit diya icon (24px, reuse from Hero with the `diya-flicker` animation already in `globals.css`)
- Positioned at bottom-right of the footer container
- Pure decoration — no link

### Mobile

- Stacks vertically: wordmark → tagline → links → diya
- Center-aligned
- 16px gap between rows

---

## Implementation Order & Verification

### Build order
1. Build § 2 (`TwoWayStreet.tsx`) → import in `page.tsx` → verify dev compiles → take screenshot, review
2. Build § 3 (`EngineRoom.tsx`) → same flow
3. Build § 4 (`WeekInHousehold.tsx`) → same flow
4. Build § 5 (`Footer.tsx`) → same flow

### After each section, verify:
- [ ] File created in `src/components/`
- [ ] Imported in `src/app/page.tsx`
- [ ] Compiles clean with `npm run dev`
- [ ] All copy matches this spec EXACTLY (Hindi text, exact card content, exact timestamps)
- [ ] Background uses correct world (warm cream / dark slate / split)
- [ ] Border-radius never exceeds 12px; CTAs use 2-4px
- [ ] NO pill shapes, NO glassmorphism, NO backdrop-blur
- [ ] Primary CTAs are `--anna-saffron`, never blue
- [ ] No phone bezels/iPhone mockups
- [ ] Fonts: Fraunces display, Geist/Mukta UI, JetBrains mono — never Inter/Roboto/Arial
- [ ] Animations have `prefers-reduced-motion` fallbacks
- [ ] Mobile layout tested at 360px width
- [ ] No `filter: blur()`, `maskImage`, or `mix-blend-mode` on rgba layers

### Tech stack for animations (per PASTE 6)
- **GSAP + ScrollTrigger** — no longer required for § 2 or § 3 after UX revision; avoid unless a later section truly needs it.
- **Framer Motion** — component-level animations, hover states, scroll-into-view reveals, card expansion, and Engine Room ghost journey.
- **React Three Fiber** — only for the Engine Room geodesic orb (§ 3) and the existing GoldenThread (Hero)
- **Lenis** — smooth scroll wrapping the whole page (add in `layout.tsx`)
- **CSS `@keyframes`** — for the diya flicker, ceiling fan, button breath, waveform pulse

### Install dependencies (if not already)
No new dependency is required for the revised § 2 / § 3 natural-scroll implementation. `framer-motion`, `@react-three/fiber`, `three`, and `lucide-react` are already installed.

---

## Watch-Out List (from design paste, applies to ALL sections)

- ❌ Rounded/pill buttons → ✅ use `--radius-md` max 4px
- ❌ Inter or system font → ✅ Fraunces display, Geist Sans body
- ❌ Blue primary button → ✅ `--anna-saffron` always
- ❌ Glassmorphism/backdrop-blur → ✅ solid backgrounds with warm soft shadows
- ❌ Generic Tron-line particles → ✅ kolam dot patterns (Section 3 connectors)
- ❌ iPhone or Android phone bezels → ✅ chat bubbles float in atmosphere
- ❌ Mobile thread as straight vertical → ✅ gentle S-curve

---

**END OF PLAN**

This plan implements the four-section structure documented in `anna-claude-design-pastes-revised (1).md` exactly. Hero (§ 1) is done. Three remaining sections + footer to build. Pricing, testimonials, FAQ, founders — explicitly excluded per design spec and per user direction.
