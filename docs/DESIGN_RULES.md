# Eka Unzha Site — Design Rules

Internal reference. Not shipped. Do not deviate from these without an intentional redesign decision.

---

## 1. Base Surface

- Background color: `#202020`
- No warm neutrals anywhere in core UI — no beige, cream, brown, or warm gray
- Body background and `.stage` background must both stay `var(--ground)`
- `overflow-x: hidden` always
- `overflow-y: auto` allowed

---

## 2. Scene Width & Desktop Behavior

**Scope: homepage only.** The 1280px lock belongs to the avant-garde scene, where
the line, the triangles and the caption blocks are all positioned from the same
scene box. Inner pages are not bound by it and may use their own widths.

- Max composition width: `--scene-max: 1280px`
- Scene offset: `--scene-offset: max(0px, calc((100vw - 1280px) / 2))`
- In JS: `sceneWidth = Math.min(viewportWidth, 1280)` / `sceneOffset = Math.max(0, (viewportWidth - 1280) / 2)`
- After 1280px, text/line composition does **not** stretch — extra width becomes outer black space
- Triangle image masks may continue growing beyond 1280px via `triangleGrowth`

---

## 3. Fonts

| Role | Font |
|---|---|
| Main | Space Grotesk |
| Handwritten note | Nothing You Could Do |

CSS variables:
```css
--font-display: "Space Grotesk", Arial, Helvetica, sans-serif;
--font-body:    "Space Grotesk", Arial, Helvetica, sans-serif;
--font-note:    "Nothing You Could Do", "Segoe Print", cursive;
```

---

## 4. Typography Scale

**Scope: homepage only.** These sizes are tuned to the avant-garde scene, where text
sits against the line and the triangles. Story pages set their own scale — long-form
copy at a 60ch measure needs a larger body size than this.

**Site title**
```css
font-size: clamp(4.8rem, min(7vw, 5.6rem), 8.2rem);
font-weight: 500;
line-height: 0.72;
color: #f4f7f8;
text-transform: uppercase;
```

**Series title**
```css
font-size: clamp(2.2rem, min(4.2vw, 3.36rem), 4rem);
font-weight: 500;
line-height: 0.76;
text-transform: uppercase;
```

**Body / description**
```css
font-size: clamp(0.78rem, 0.86vw, 0.95rem);
font-weight: 300;
line-height: 1.28;
color: rgba(238, 242, 244, 0.78);
```

**Menu**
```css
font-size: 0.72rem;
font-weight: 500;
text-transform: uppercase;
```

---

## 5. Series Caption Pattern

Every project triangle uses exactly this text structure — no more, no less:

1. **Series title** — `.series h2`
2. **Dry factual description** — `.series-description`
3. **Handwritten emotional note** — `.series-note`

Do not add location/date metadata unless we intentionally introduce a fourth text type.

**What each of the three has to do.** The structure above is the shape; this is the
brief. Every featured project gets a header written to it.

| Part | Job |
|---|---|
| **Title** | A hook. Not a label for the shoot and not the client's name — the thing that makes someone want the rest. |
| **Description** | What was shot: what, where, when, who. Only the facts that carry information. |
| **Note** | The question the shoot puts. Does not have to be phrased as a question. |

On the description: the test for every fact is whether removing it takes information
away. "A music video production" earns its place — it says what kind of room this was
and what everyone in it was there to do. "In a studio in Moscow in March" usually does
not: it names coordinates without changing what the viewer understands. Date and place
belong in the description only when the work depends on them — a named event, a
specific season, somewhere the location is the subject. Otherwise cut them.

On the note: it is the research question, the thing the series is testing, not a
caption and not a mood line. It may land as a statement, a fragment, or an
observation. What it may not be is decoration.

**What a research question is.** A research question is the central question that an
essay aims to answer. It defines what the writer is trying to understand, interpret,
or explain and determines which sources, observations, and examples are relevant.

The essay itself is the answer to the research question. Its thesis gives that answer
in a concise form, while the body develops and supports it through analysis and
evidence. The conclusion presents the final answer reached through the essay's
argument.

Read "essay" as "series". The photographs are the answer; the note is the question
they answer. This is also the selection rule: the question decides which frames belong
in the series and which, however good, do not.

**Handwritten note style:**
```css
color: rgba(120, 215, 216, 0.88);
font-family: var(--font-note);
font-size: clamp(0.845rem, 0.91vw, 0.985rem);
font-weight: 400;
line-height: 1.05;
transform: rotate(-2deg);
text-transform: none;
```

---

## 6. Line Geometry

- The homepage line is generated in `drawing.js` — never manually adjusted in CSS
- Canonical reference viewport: `{ width: 786, height: 1536 }`
- Source points in `drawing.js` are the canonical geometry — if the line looks wrong, update source points or angle logic; do not drag the SVG with CSS
- Top line exits above the viewport using `pointAtY(..., -80)`
- Key ranges that must not drift freely:
  - `upperCornerX: { min: 0.5, max: 0.9 }`
  - `seriesAnchorX: { min: 0.5, max: 0.6 }`

---

## 7. Triangle Geometry

- Photos clipped with **SVG clipPath**, not CSS masks
- Images use `preserveAspectRatio="xMidYMid slice"`
- Default image treatment: `filter: grayscale(1) contrast(1.24) brightness(0.78)`
- Line path must render **after** images inside the SVG (keeps line visually above photos)
- First triangle points: `[lineGeometry.p3, firstImageTop, lineGeometry.p4]`
- Second triangle points: `[lineGeometry.p8, secondTopInset, secondLowerPoint]`
- Third triangle points: `[third.tip, third.imageTop, third.lower]` — a copy of the
  first triangle's motif, restarted from where the second one leaves off
- Tip angles are widened from the source drawing by `apexWidening`, currently 10deg
  for both the first and the second tip. Each opens by swinging its descending edge
  down, so the line below the tip moves with it
- Second triangle lower edge angle: **28deg** to horizontal (18deg source + 10deg
  widening) — derived from `apexWidening.second`, not set independently

---

## 8. Text Positioning Relative to Triangles

- Series text positioned from triangle bounds in JS
- Horizontal gap: `18px` (≤820px viewport) / `28px` (>820px viewport)
- Safe viewport padding: `20px` (≤820px) / `48px` (>820px)
- Text may overlap photo only when viewport is too narrow for natural placement
- Rule: `x = clamp(naturalX, minX, maxX)`

---

## 9. Layering

| Layer | z-index |
|---|---|
| `.drawing` | 2 |
| `.identity`, `.nav`, `.series` | 3 |
| `.folio` | 4 |

Inside the SVG: images come before the path (line stays above photo).

---

## 10. Homepage Structure

Intended order:
1. Intro identity block
2. Featured project triangles
3. *(Later)* Category triangle structure
4. Footer with contact and utility links

---

## 11. Do Not Change Casually

These require an intentional redesign decision to touch:

- `#202020` background
- `1280px` scene lock — homepage only, see §2
- Space Grotesk as main font
- Nothing You Could Do as note font
- SVG line generated through point/angle logic
- Triangle captions positioned from triangle bounds
- Section titles allowed to stay close to or overlap photo geometry when constrained
- Line rendered above photo
- Story row column counts (see §14)

---

## 12. Story Pages — Width

Story pages (`/stories/*`) are **not** subject to the 1280px scene lock from §2 —
that rule governs the homepage composition only.

- Side gutter: `--story-side: clamp(18px, 4.7vw, 60px)`
- Contained width: `--story-grid: calc(100vw - 2 * var(--story-side))` — grows with
  the viewport, no upper cap
- Full-bleed blocks run to `100vw` with no gutter
- Reading measure is capped separately: `--story-copy-width: 60ch`. Text never runs
  to the full grid width
- `overflow-x: hidden` on the story root, same as §1

---

## 13. Story Page Block Vocabulary

Every story page is composed from this closed set. Do not introduce a new block type
to solve a one-off layout — reuse an existing one, or change the set deliberately.

| Block | Purpose |
|---|---|
| `hero` | Full-screen opener: title, place and date, optional background photo |
| `row` | 2–5 photos across, one aspect ratio for the row |
| `strip` | Photos of mixed orientations across, each at its own proportions, all one height. Photos standing in one row are always the same height, so a set that mixes portrait and landscape goes in a strip, not a `row` |
| `single` | One contained photo, four widths: `xs`, `sm`, `md`, `lg` |
| `full` | One photo bleeding to both edges |
| `mixed` | Portrait beside landscape, deliberately unequal columns |
| `cover` | Full-bleed background photo, three heights, optional copy over it |
| `copy` | Running story text, centered, capped at reading measure |
| `quote` | Pulled quote with a quote mark |
| `aside` | Photo with a narrow copy column running beside it |

Aspect ratios are named, not numeric: landscape `3/2`, portrait `2/3`, banner `2/1`,
panorama `3/1`.

Photos are the only clickable elements inside the story body — every one of them opens
the lightbox. Cover and hero backgrounds are decorative and stay out of the lightbox
sequence. Site navigation sits outside the story body and is not constrained by this.

---

## 14. Story Page Grid Rule

- A row's column count never changes with viewport width. A row composed as four stays
  four on a phone; the photos get smaller
- Never use `auto-fit` / `auto-fill` for photo rows: those derive the column count from
  available width without regard to how many photos the row holds, and will strand a
  photo alone on a second line
- If a row ever must be split, the new column count has to be a divisor of the photo
  count — a row of four may become 2+2; a row of three or five may not be split at all
- Media queries on story pages may change spacing, gutters and type — never column counts

**Rationale:** column count is what carries visual weight. Collapsing every row to one
column on mobile makes a five-up rhythm strip and a full-width statement photo read
identically.

**Consequence to accept:** on a phone, a five-up row leaves thumbnails only a few dozen
pixels wide. That is intentional rhythm, not a bug to fix by collapsing the row.
