# Brundavana Kalanikethana® — Design System (`DESIGN.md`)

## 1. Creative Direction

**A Contemporary Expression of Indian Classical Heritage**

The website is conceived as a museum-grade cultural editorial experience for **Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru** (Est. 2016). It pairs crisp editorial whitespace, refined serif typography, authentic Bharatanatyam photography, and restrained fine-line South Indian architectural and botanical illustrations without ornamental clutter, heavy drop shadows, or generic card grids.

---

## 2. Colour System & Distribution

| Token | Hex | Role | Target Distribution |
|---|---|---|---|
| `--color-canvas` | `#FFFFFF` | Primary page canvas & gallery/timeline surfaces | ~65% |
| `--color-rosewater` | `#FFF2F5` | Selected featured bands (`Next on Stage`, `Admissions`, examination highlight strip) | ~20% |
| `--color-plum` | `#2D262B` | Primary readable text, headlines, fine architectural strokes | ~10% |
| `--color-lotus` | `#FF5E8E` | Decorative botanical emphasis, timeline markers, subtle accents | ~4% (combined with accessible dark variant) |
| `--color-lotus-accessible` | `#B52754` | WCAG AA (>= 5.7:1) interactive buttons, links, active tabs, editorial italic emphasis | — |
| `--color-apricot` | `#FFAA64` | Complementary botanical/architectural line details | ~1% |

### Accessibility Contrast Rule
Bright Lotus Pink (`#FF5E8E`) is never used for white-text buttons or small body text on white backgrounds. All readable interactive pink elements and white-text buttons use darkened Lotus (`#B52754` / hover `#991D44`) to guarantee WCAG AA contrast (`>= 4.5:1`).

---

## 3. Typography

- **Display & Editorial Serif:** `Cormorant Garamond` (weights 400, 500, 600, 700, normal & italic) — used for hero headlines, section titles, founder statements, performance dates, year markers and selected italic accents.
- **Body & Interface Sans:** `DM Sans` (weights 400, 500, 600, 700) — used for navigation, body copy, labels, course details, forms and buttons.

### Fluid `clamp()` Type Scale (`src/styles/tokens.css`)
- Hero heading: `clamp(2.625rem, 4.5vw + 1rem, 5.5rem)` (`42px` mobile → `88px` desktop)
- Page heading: `clamp(2.375rem, 3.2vw + 1rem, 4.5rem)` (`38px` → `72px`)
- Section heading: `clamp(2rem, 2.5vw + 0.85rem, 3.5rem)` (`32px` → `56px`)
- Subheading: `clamp(1.5rem, 1.4vw + 0.85rem, 2.125rem)` (`24px` → `34px`)
- Body copy: `clamp(1rem, 0.25vw + 0.94rem, 1.125rem)` (`16px` → `18px`)
- Eyebrow labels: `12px` uppercase (`0.14em` tracking)

---

## 4. Layout & Grid Architecture

- **Maximum container width:** `1440px` (`--container-max`)
- **Responsive gutters:** `clamp(1.25rem, 5vw, 5.5rem)` (`20px` mobile → `88px` desktop)
- **Section rhythm:** `clamp(4rem, 8vw, 8.5rem)` (`64px` mobile → `136px` desktop)
- **Corner language:** Subtle `4px`–`12px` radii (`--radius-subtle`, `--radius-editorial`, `--radius-frame`), plus selective South Indian temple arch masks (`.bkn-arch-frame`) reserved for founder/student portraits.
- **Image integrity:** Performance and gallery photographs preserve natural proportions (`object-contain` / natural aspect) so dancers' hands, mudras, feet and expressions are never cropped.

---

## 5. Custom Visual Identity & Asset System

1. **Fine-Line SVG Illustrations (`src/components/illustrations/BknIllustrations.tsx`):**
   - `LotusOutline` & `LotusBudMark` (brand signature & timeline markers)
   - `TempleGopuram` (heritage & footer architectural embellishment)
   - `GeometricDancer` variants (`araimandi`, `natyarambha`, `nritta`, `nritya`, `natya`, `abhinaya`, `tala`)
2. **Realistic Studio Object Cutouts (`public/assets/cutouts/`):**
   - `salangai.jpg` — Hero & Beginner training / Admissions
   - `mridangam.jpg` — About & Intermediate rhythm training
   - `violin.jpg` — Living classical heritage strip
   - `nattuvangam.jpg` — Advanced training & choreography
   - `temple-jewellery.jpg` — Upcoming Performances edge accent

---

## 6. Motion & Accessibility

- Subtle intersection-triggered reveals (`.bkn-reveal`, `650ms`) and incremental performance timeline staggers (`.bkn-stagger-item`, `500ms`) using `cubic-bezier(0.22, 1, 0.36, 1)`.
- Full `@media (prefers-reduced-motion: reduce)` fallback disabling motion immediately.
- Semantic `<ol>`, `<time datetime="...">`, H1–H3 hierarchy, `aria-live="polite"` announcements, keyboard focus management on timeline expansion/collapse, and minimum `44px` touch targets across all interactive controls.
