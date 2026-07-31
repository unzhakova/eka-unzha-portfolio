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
white-space: nowrap;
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

**Handwritten note style:**
```css
color: rgba(120, 215, 216, 0.88);
font-family: var(--font-note);
font-size: clamp(0.72rem, 0.78vw, 0.86rem);
font-weight: 400;
line-height: 1.05;
max-width: 12.6rem;        /* 9.6rem on mobile/tablet */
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
- Second triangle lower edge angle: **18deg** to horizontal

---

## 8. Text Positioning Relative to Triangles

- Series text positioned from triangle bounds in JS
- Vertical: `y = bounds.y + bounds.height / 2` with `transform: translateY(-50%)`
- Horizontal gap: `18px` (≤820px viewport) / `28px` (>820px viewport)
- Safe viewport padding: `20px` (≤820px) / `48px` (>820px)
- Text may overlap photo only when viewport is too narrow for natural placement
- No separate "intentional overlap" mobile logic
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

## 10. Navigation Rule

Do not mix categories, projects, and utility links in one primary menu level.

- **Categories**: Fashion Week, Music, Motorsport, etc.
- **Projects**: The Voice, The Edge, etc.
- **Utility**: About, Contact, All Series

If the top/right menu becomes category navigation, About and Contact move to a secondary location or footer — they do not disappear.

---

## 11. Homepage Structure

Intended order:
1. Intro identity block
2. Featured project triangles
3. *(Later)* Category triangle structure
4. Footer with contact and utility links

Contact must also be reachable before the footer through a secondary link or utility element.

---

## 12. Do Not Change Casually

These require an intentional redesign decision to touch:

- `#202020` background
- `1280px` scene lock
- Space Grotesk as main font
- Nothing You Could Do as note font
- SVG line generated through point/angle logic
- Triangle captions positioned from triangle bounds
- Section titles allowed to stay close to or overlap photo geometry when constrained
- Line rendered above photo
