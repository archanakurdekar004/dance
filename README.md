# Brundavana Kalanikethana® — Website (`brundavana-kalanikethana`)

Production website for **Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru**, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

`dance (1).md` is the single source of truth for all institutional facts; `prompt.txt` governs design, layout, and interactive behaviour.

---

## 1. Local Setup & Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build for production
npx tsc --noEmit
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Development Preview Flag (Sample Sections)
Sections awaiting verified content (**Our Faculty**, **The Journey Speaks** testimonials, and the sample **Upcoming Performance** entry) are hidden by default on public builds.

To preview them during development without adding fake data to production:
- Append `?preview=sample` to any URL (e.g., `http://localhost:3000/?preview=sample`), **or**
- Set `NEXT_PUBLIC_SHOW_SAMPLE_SECTIONS=true` in `.env.local`.

---

## 2. Where to Edit Website Content

All institutional content is separated cleanly into `src/data/` so updates do not require editing React components:

| File | Purpose |
|---|---|
| `src/data/site.ts` | Institution name, tagline, hero text, highlights, About BKN copy, official email/phones, WhatsApp confirmation (`whatsappNumber`) and social links. |
| `src/data/founder.ts` | Vidushi Smt. Shreya Balaji biography, Gurus, qualifications, awards, media features and selected personal performances. |
| `src/data/training.ts` | Beginner / Intermediate / Advanced course outcomes, 5 curriculum pillars (Nritta, Nritya, Natya, Abhinaya, Tala), KSGHU & Gandharva Board examination details. |
| `src/data/performances.ts` | Student upcoming & previous performance entries (`date` in ISO 8601: `"2026"`, `"2026-11"`, or `"2026-11-14"`), annual showcases, notable platforms and brand collaborations. Upcoming vs. Previous rolls over automatically in IST (`Asia/Kolkata`). |
| `src/data/branches.ts` | Bengaluru teaching centres (Thyagarajanagar Main Branch, Basaveshwaranagar, Vidyaranyapura) and admission steps. |
| `src/data/gallery.ts` | Curated gallery photos and rehearsal/collaboration videos with category tags and homepage teaser selection. |
| `src/data/faculty.ts` | Faculty profiles (`facultyData`). Leave empty until verified faculty records are provided. |
| `src/data/testimonials.ts` | Student/parent testimonials (`testimonialsData`). Leave empty until verified quotes are provided. |

Media files live in `public/media/` and decorative cutouts/brand logo live in `public/assets/`.

---

## 3. Missing or Needs Confirmation (from `dance.md`)

**Missing content**

1. Vision and mission statements.
2. Addresses, pin codes, class days and timings, and contact persons for all three branches. The Thyagarajanagar address is given but its pin code, timings and contact person are not. Basaveshwaranagar and Vidyaranyapura have nothing yet.
3. Which of the two phone numbers (`9739763242`, `9448354319`) is on WhatsApp.
4. Faculty names, photographs, roles, qualifications and teaching focus.
5. Student testimonials with name, level or batch and branch.
6. Fees and batch details.
7. Additional curated photographs and videos mapped to specific performance events and dates (initial studio, class, exam, annual day, performance and brand collaboration assets have been integrated from `images/`).
8. Exact dates and months for the nine student performances, and the dates of the annual showcase and brand collaborations.
9. Upcoming performances.
10. Social media accounts.
11. Brand logos or permission to name them on the site (Ivalin Mabia, Angulam, Kalakar).
12. Year of the Rajya Teja Award and of the Hritsamipa presentation.

**To confirm**

1. Spelling of the name: "Kalanikethana" is used in `dance.md` and in the founder's text. The design prompt previously said "Kalaniketana".
2. The word "Kalarṇava" (2017 performance) is written with a diacritic in the source. Confirm the intended spelling.
3. The founder's source text had a Hindi word for "ceremony" in the Mangalavadya entry. It has been written as "ceremony" here.
4. Whether the founder's personal performance list and the student performance timeline should stay separate. Currently they are.
5. Proposed minimum admission age of `5+ years` (currently presented as proposed, requiring institutional confirmation).
