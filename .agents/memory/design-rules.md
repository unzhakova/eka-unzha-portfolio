---
name: Design Rules
description: Where the Eka Unzha site design rules live and what they cover
---

The full rules are in `docs/DESIGN_RULES.md`.

Key non-negotiables (do not change without explicit redesign decision):
- Background: `#202020` only, no warm neutrals
- Scene max-width: 1280px
- Fonts: Space Grotesk (main), Nothing You Could Do (handwritten notes)
- SVG line generated in `drawing.js` via point/angle logic — never CSS-dragged
- Triangles use SVG clipPath, not CSS masks
- Triangle captions positioned from triangle bounds in JS
- Line renders above photos inside SVG

**Why:** These rules were explicitly authored by the user as the canonical design language. Deviating breaks visual consistency.

**How to apply:** Before any homepage or UI change, re-read `docs/DESIGN_RULES.md` to check which section applies.
