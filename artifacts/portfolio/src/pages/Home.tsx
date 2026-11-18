import { useEffect } from "react";
import { Link } from "wouter";
import SiteNav from "@/components/nav/SiteNav";
import "./home-stage.css";

type Point = { x: number; y: number };

type SeriesBlock = {
  element: HTMLElement | null;
  side: string;
  verticalAlign?: "below";
};

type FeaturedSeries = {
  slug: string;
  title: string;
  description: string;
  note: string;
  image: string;
  href?: string;
};

// The featured series, in the order the line meets them. Adding one here adds its
// triangle, its wander and its text block — nothing else needs touching, except a
// tilt and a wander shape below if the new entry is not the first.
const featured: FeaturedSeries[] = [
  {
    slug: "first",
    title: "The Friction of Access",
    description:
      "A documentary photography of a music video production, capturing the uncurated reality of a working crew.",
    note: "The boundary between the desire to be seen and the need to work unseen.",
    image: "/photos/cclive/photo-09-img-0447.webp",
    href: "/stories/cclive",
  },
  {
    slug: "second",
    title: "Immersive Observation",
    description:
      "Concert reportage of an indie music performance, documenting the environment from soundcheck through the live show.",
    note: "Is the photographer an invisible observer, or just a human in the room who gets involved?",
    image: "/photos/obedve/img-0573.webp",
    href: "/stories/obedve",
  },
  {
    slug: "third",
    title: "Fluid Distance",
    description:
      "Concert reportage of LANY in Moscow, March 2018 — a fan meet and greet, then the club show, shot the same day.",
    note: "How do the boundaries and responsibilities shape the resulting images, who determines that relationship, and how quickly can it change?",
    image: "/photos/lany031918/15-lany.webp",
    href: "/stories/lany031918",
  },
  {
    slug: "fourth",
    title: "Runway Periphery",
    description:
      "Fashion week seen from the sides of the room, where the preparation outlasts the show itself.",
    note: "Everything that happens before the first look leaves the door.",
    image: "/placeholder-2.jpg",
  },
  {
    slug: "fifth",
    title: "Held Speed",
    description:
      "Motorsport documented in the pauses — the waiting, the checking, the moment before the noise.",
    note: "The stillness that a fast thing is built out of.",
    image: "/placeholder-1.jpg",
  },
];

export default function Home() {
  useEffect(() => {
    const svg = document.querySelector(".drawing") as SVGSVGElement | null;
    const line = document.querySelector("#main-line") as SVGPathElement | null;
    const cutImages = featured.map(
      (_, index) => document.querySelector(`#cut-image-${index}`) as SVGImageElement | null
    );
    const cutPolygons = featured.map(
      (_, index) => document.querySelector(`#cut-polygon-${index}`) as SVGPolygonElement | null
    );
    // Sides alternate because the tips do: a triangle pointing left leaves its room
    // on the right, and the next one, pointing right, leaves it on the left.
    const seriesBlocks: SeriesBlock[] = featured.map((entry, index) => ({
      element: document.querySelector(`.series--${entry.slug}`) as HTMLElement | null,
      side: index % 2 === 0 ? "after" : "before",
      verticalAlign: "below",
    }));

    const source = {
      p0: { x: 872.4, y: -160 },
      p1: { x: 520, y: 210 },
      p2: { x: 675, y: 311 },
      p3: { x: 205, y: 455 },
      imageTop: { x: 555, y: 348 },
      p4: { x: 610, y: 560 },
      p5: { x: 572, y: 626 },
      p6: { x: 718, y: 615 },
      p7: { x: 642, y: 693 },
      p8: { x: 890, y: 812 },
      p9: { x: 735, y: 1044 },
    };

    // How much blunter the first triangle's tip is than the source drawing, in
    // degrees. It works by swinging the descending edge down, so the line below
    // moves too. The lower two triangles no longer trace the source drawing.
    const apexWidening = { first: 20 };
    // Half the base of a 60°-apex triangle, per unit of run from base to tip —
    // tan(30°). Both lower triangles are built from it, so both are equilateral.
    const equilateralHalf = Math.tan(Math.PI / 6);
    // Base-to-tip run as a share of the usable width. Large enough that a photo
    // reads as a photo rather than a sliver; the height cap below keeps it sane.
    const triangleSpanRatio = 0.78;
    // One entry per triangle below the first, in order. The tip alternates sides so
    // the line keeps crossing the page, and every triangle is turned by its own angle
    // — otherwise they sit on a shared axis and read as copies of one another. Each
    // gets its own wander too, so no two connectors rhyme. Wander offsets are
    // fractions of the scene width, at a share `t` of the way across the gap.
    const lowerSeries = [
      {
        facing: "right" as const,
        tilt: -22,
        wander: [
          { t: 0.18, dx: -0.11, dy: 0.01 },
          { t: 0.41, dx: 0.09, dy: -0.02 },
          { t: 0.64, dx: -0.14, dy: 0.03 },
          { t: 0.85, dx: 0.04, dy: 0.02 },
        ],
      },
      {
        facing: "left" as const,
        tilt: 16,
        wander: [
          { t: 0.15, dx: 0.12, dy: 0.02 },
          { t: 0.37, dx: -0.06, dy: -0.01 },
          { t: 0.59, dx: 0.15, dy: 0.04 },
          { t: 0.81, dx: -0.1, dy: 0.01 },
        ],
      },
      {
        facing: "right" as const,
        tilt: -13,
        wander: [
          { t: 0.21, dx: -0.07, dy: 0.03 },
          { t: 0.44, dx: 0.13, dy: -0.01 },
          { t: 0.69, dx: -0.05, dy: 0.02 },
          { t: 0.88, dx: 0.1, dy: 0.01 },
        ],
      },
      {
        facing: "left" as const,
        tilt: 24,
        wander: [
          { t: 0.13, dx: 0.06, dy: 0.01 },
          { t: 0.35, dx: -0.12, dy: 0.04 },
          { t: 0.62, dx: 0.09, dy: -0.02 },
          { t: 0.83, dx: -0.07, dy: 0.03 },
        ],
      },
    ];
    const referenceViewport = { width: 786, height: 1536 };
    const sceneMaxWidth = 1280;
    const pointRanges = {
      upperCornerX: { min: 0.5, max: 0.9 },
      seriesAnchorX: { min: 0.5, max: 0.6 },
    };

    function normalize(point: { x: number; y: number }) {
      const length = Math.hypot(point.x, point.y);
      return { x: point.x / length, y: point.y / length };
    }

    function projected(point: { x: number; y: number }, viewportWidth: number, viewportHeight: number) {
      return {
        x: point.x * (viewportWidth / 1000),
        y: point.y * (viewportHeight / 1000) + viewportHeight * 0.06,
      };
    }

    function clamp(value: number, min: number, max: number) {
      return Math.min(Math.max(value, min), max);
    }

    function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
      return Math.hypot(b.x - a.x, b.y - a.y);
    }

    function subtract(a: { x: number; y: number }, b: { x: number; y: number }) {
      return { x: a.x - b.x, y: a.y - b.y };
    }

    function add(a: { x: number; y: number }, b: { x: number; y: number }) {
      return { x: a.x + b.x, y: a.y + b.y };
    }

    function multiply(vector: { x: number; y: number }, value: number) {
      return { x: vector.x * value, y: vector.y * value };
    }

    function mix(a: { x: number; y: number }, b: { x: number; y: number }, amount: number) {
      return {
        x: a.x + (b.x - a.x) * amount,
        y: a.y + (b.y - a.y) * amount,
      };
    }

    function rotateByDegrees(vector: Point, degrees: number) {
      const radians = (degrees * Math.PI) / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      return {
        x: vector.x * cos - vector.y * sin,
        y: vector.x * sin + vector.y * cos,
      };
    }

    function translate(point: Point, dx: number, dy: number) {
      return { x: point.x + dx, y: point.y + dy };
    }

    function pointAtX(origin: { x: number; y: number }, direction: { x: number; y: number }, x: number) {
      const length = (x - origin.x) / direction.x;
      return add(origin, multiply(direction, length));
    }

    function pointAtY(origin: { x: number; y: number }, direction: { x: number; y: number }, y: number) {
      const length = (y - origin.y) / direction.y;
      return add(origin, multiply(direction, length));
    }

    function constrainedX(naturalX: number, range: { min: number; max: number }, viewportWidth: number) {
      return clamp(naturalX, viewportWidth * range.min, viewportWidth * range.max);
    }

    function segment(from: keyof typeof source, to: keyof typeof source) {
      const vector = subtract(source[to], source[from]);
      return {
        length: Math.hypot(vector.x, vector.y),
        direction: normalize(vector),
      };
    }

    const segments = {
      p0p1: segment("p0", "p1"),
      p1p2: segment("p1", "p2"),
      p2p3: segment("p2", "p3"),
      p3p4: segment("p3", "p4"),
      p4p5: segment("p4", "p5"),
    };

    // The first tip opens by swinging p3 -> p4 further down; the upper edge of that
    // triangle sits on p2 -> p3 and must stay put, so only this one segment rotates.
    segments.p3p4.direction = rotateByDegrees(segments.p3p4.direction, apexWidening.first);

    const imageTopRatio = distance(source.p2, source.imageTop) / distance(source.p2, source.p3);

    function triangleLeftInset(viewportWidth: number) {
      // Must stay well under the text inset, otherwise the tip reads as part of the
      // same margin column instead of breaking out of it.
      if (viewportWidth <= 480) {
        return 6;
      }
      if (viewportWidth <= 820) {
        return 8;
      }
      return Math.max(28, viewportWidth * 0.022);
    }

    function sceneWidth(viewportWidth: number) {
      return Math.min(viewportWidth, sceneMaxWidth);
    }

    function sceneOffset(viewportWidth: number) {
      return Math.max(0, (viewportWidth - sceneMaxWidth) / 2);
    }

    function identityBottom() {
      const identity = document.querySelector(".identity") as HTMLElement | null;
      if (!identity) {
        return 0;
      }
      return identity.offsetTop + identity.offsetHeight;
    }

    function navApexGap(viewportWidth: number) {
      return Math.min(sceneWidth(viewportWidth) * 0.22, 200);
    }

    function positionNav(apex: Point, viewportWidth: number) {
      const nav = document.querySelector(".nav") as HTMLElement | null;
      if (!nav) {
        return;
      }
      const padding = safePadding(viewportWidth);
      const maxX = viewportWidth - nav.offsetWidth - padding;
      const x = clamp(apex.x + navApexGap(viewportWidth), padding, Math.max(padding, maxX));
      document.documentElement.style.setProperty("--nav-anchor-x", `${x}px`);
      document.documentElement.style.setProperty("--nav-anchor-y", `${apex.y}px`);
    }

    function apexClearance(viewportWidth: number) {
      return viewportWidth <= 820 ? 36 : 50;
    }

    // Whatever sits below the stage — the site footer today.
    function trailingHeight() {
      const footer = document.querySelector("footer") as HTMLElement | null;
      return footer ? footer.offsetHeight : 0;
    }

    // The last stretch of the line: one break, then straight out through the bottom
    // edge of the page. Both segments are kept away from vertical so the exit reads as
    // a continuation of the wandering rather than a ruled margin.
    function closingTail(entry: Point, drawingHeight: number, viewportWidth: number) {
      const activeWidth = sceneWidth(viewportWidth);
      const offsetX = sceneOffset(viewportWidth);
      const inset = triangleLeftInset(activeWidth);
      // Past the last thing on the page, so the end itself is never on screen.
      const bottom = drawingHeight + trailingHeight() + 60;
      const drop = bottom - entry.y;
      const corner = {
        x: clamp(
          entry.x - activeWidth * 0.17,
          offsetX + inset,
          offsetX + activeWidth - inset
        ),
        y: entry.y + drop * 0.42,
      };
      // Breaking back the other way is what makes it a corner rather than a bend.
      const exit = {
        x: clamp(corner.x + activeWidth * 0.11, offsetX + inset, offsetX + activeWidth - inset),
        y: bottom,
      };
      return { corner, exit };
    }


    function buildGeometry(
      viewportWidth: number,
      viewportHeight: number,
      offsetX = 0,
      minApexY = 0
    ) {
      const scale = clamp(viewportWidth / referenceViewport.width, 0.78, 1.16);
      const edgeInset = triangleLeftInset(viewportWidth);
      const p1 = {
        x: constrainedX(projected(source.p1, viewportWidth, viewportHeight).x, pointRanges.upperCornerX, viewportWidth),
        y: projected(source.p1, viewportWidth, viewportHeight).y,
      };
      const p0 = pointAtY(p1, segments.p0p1.direction, -80);
      const p2MaxLength = (viewportWidth * pointRanges.upperCornerX.max - p1.x) / segments.p1p2.direction.x;
      const p2 = add(
        p1,
        multiply(segments.p1p2.direction, Math.min(segments.p1p2.length * scale, p2MaxLength))
      );
      const p3 = pointAtX(p2, segments.p2p3.direction, edgeInset);
      const imageTop = add(p2, multiply(segments.p2p3.direction, distance(p2, p3) * imageTopRatio));
      const p4 = pointAtX(
        p3,
        segments.p3p4.direction,
        constrainedX(
          p3.x + segments.p3p4.direction.x * segments.p3p4.length * scale,
          pointRanges.seriesAnchorX,
          viewportWidth
        )
      );
      // Keep the upper apex below the header text: shift the whole chain down by the
      // shortfall so every segment angle stays intact and the line never breaks.
      const offsetY = Math.max(0, minApexY - p2.y);
      const offsetPoint = (point: Point) => translate(point, offsetX, offsetY);

      return {
        p0: offsetPoint(p0),
        p1: offsetPoint(p1),
        p2: offsetPoint(p2),
        p3: offsetPoint(p3),
        imageTop: offsetPoint(imageTop),
        p4: offsetPoint(p4),
      };
    }

    function imageBounds(points: { x: number; y: number }[]) {
      return pointBounds(points);
    }

    function pointBounds(points: { x: number; y: number }[]) {
      const xs = points.map((point) => point.x);
      const ys = points.map((point) => point.y);
      return {
        x: Math.min(...xs),
        y: Math.min(...ys),
        width: Math.max(...xs) - Math.min(...xs),
        height: Math.max(...ys) - Math.min(...ys),
      };
    }

    function seriesGap(viewportWidth: number) {
      return viewportWidth <= 820 ? 18 : 28;
    }

    // Stacked blocks need more air than paired ones. Beside a triangle the gap is
    // measured against a solid edge, but underneath it the nearest thing above is a
    // single vertex, so the same number reads as the text sticking to the point.
    function stackedGap(viewportWidth: number) {
      return viewportWidth <= 480 ? 44 : 56;
    }

    function safePadding(viewportWidth: number) {
      // Narrow screens have no margin column of their own, so this is the only thing
      // holding the text off the edge — 20 read as flush against it.
      return viewportWidth <= 820 ? 30 : 48;
    }

    // How far the triangle actually reaches left and right across one horizontal band
    // — its silhouette there, not its bounding box. The two differ by a lot on a
    // sloped edge: a corner far above the text would otherwise push the block away by
    // a distance that is nowhere visible on screen.
    function spanAcrossBand(points: Point[], top: number, bottom: number) {
      const xs: number[] = [];
      points.forEach((from, index) => {
        const to = points[(index + 1) % points.length];
        if (from.y >= top && from.y <= bottom) {
          xs.push(from.x);
        }
        [top, bottom].forEach((edgeY) => {
          if (from.y !== to.y && (from.y - edgeY) * (to.y - edgeY) < 0) {
            xs.push(from.x + ((to.x - from.x) * (edgeY - from.y)) / (to.y - from.y));
          }
        });
      });
      return xs.length ? { min: Math.min(...xs), max: Math.max(...xs) } : null;
    }

    // Returns the block's bottom edge, which is what the next triangle has to clear.
    function positionSeries(seriesBlock: SeriesBlock, points: Point[], viewportWidth: number) {
      const bounds = pointBounds(points);
      if (!seriesBlock.element) {
        return bounds.y + bounds.height;
      }
      const padding = safePadding(viewportWidth);
      const gap = seriesGap(viewportWidth);
      const elementWidth = seriesBlock.element.offsetWidth;
      const elementHeight = seriesBlock.element.offsetHeight;
      const minX = padding;
      const maxX = Math.max(minX, viewportWidth - elementWidth - padding);
      // Stacking is a narrow-screen concession: beside the triangle there is no room
      // for a readable column. Wide screens always keep the two-column pair. Stacked
      // blocks anchor on their top edge, the rest stay centred on their triangle.
      const stacked = stackedBlock(seriesBlock, viewportWidth);
      const y = stacked
        ? bounds.y + bounds.height + stackedGap(viewportWidth)
        : bounds.y + bounds.height / 2;
      // Stacked, the block clears the shape entirely, so the whole width is what it
      // has to dodge. Paired, only the part of the shape it sits level with matters.
      const span =
        (stacked ? null : spanAcrossBand(points, y - elementHeight / 2, y + elementHeight / 2)) ??
        { min: bounds.x, max: bounds.x + bounds.width };
      const naturalX =
        seriesBlock.side === "before" ? span.min - elementWidth - gap : span.max + gap;
      seriesBlock.element.style.left = `${clamp(naturalX, minX, maxX)}px`;
      seriesBlock.element.style.top = `${y}px`;
      // Stacked blocks are anchored on their top edge, paired ones on their middle.
      return stacked ? y + elementHeight : y + elementHeight / 2;
    }

    // The block if it stacks under its triangle at this width, otherwise null — it
    // is beside the triangle then, and the band below owes it no room.
    function stackedBlock(seriesBlock: SeriesBlock, viewportWidth: number) {
      return seriesBlock.verticalAlign === "below" && viewportWidth <= 820
        ? seriesBlock
        : null;
    }

    // Vertical room the wander band needs: enough for the text that sits in it plus
    // breathing space at both ends, and never less than a legible wander of its own.
    function gapHeight(seriesBlock: SeriesBlock | null, viewportWidth: number) {
      const textHeight = seriesBlock?.element ? seriesBlock.element.offsetHeight : 0;
      // Twice the stacked gap: one above the text, one below it before the next tip.
      return Math.max(
        textHeight + stackedGap(viewportWidth) * 2,
        sceneWidth(viewportWidth) * 0.2
      );
    }

    // An equilateral triangle, turned by `tilt` and then re-seated so it still
    // touches the scene edge it faces. Built at unit size first: rotation changes the
    // bounding box, and the fit has to be measured on the turned shape, not the
    // upright one.
    //
    // Returns the three vertices for the clip, plus the order the line walks them:
    // in at the upper inner corner, out around the tip on the screen edge, down to
    // the lower inner corner. That way the two drawn edges are the outer ones and the
    // open side is the one facing the text, exactly as the first triangle does it.
    function tiltedTriangle(
      topY: number,
      viewportWidth: number,
      viewportHeight: number,
      facing: "left" | "right",
      tilt: number,
      maxRun: number
    ) {
      const activeWidth = sceneWidth(viewportWidth);
      const offsetX = sceneOffset(viewportWidth);
      const inset = triangleLeftInset(activeWidth);
      const available = activeWidth - inset * 2;
      const direction = facing === "right" ? 1 : -1;
      // Past 30° the tip stops being the outermost vertex and a base corner takes
      // over, which would put the open side on the screen edge and send the line back
      // up on itself. The turn has to stay inside that limit.
      const safeTilt = clamp(tilt, -26, 26);
      const unit = [
        { x: -direction, y: -equilateralHalf },
        { x: 0, y: 0 },
        { x: -direction, y: equilateralHalf },
      ].map((point) => rotateByDegrees(point, safeTilt));
      const unitBounds = pointBounds(unit);
      const run = Math.min(
        available * triangleSpanRatio,
        maxRun,
        available / unitBounds.width,
        (viewportHeight * 0.63) / unitBounds.height
      );
      const scaled = unit.map((point) => multiply(point, run));
      const bounds = pointBounds(scaled);
      // Re-seat: whichever corner ended up outermost after the turn is the one that
      // has to sit on the edge, so the shape still breaks out of the text column.
      const dx =
        facing === "right"
          ? offsetX + activeWidth - inset - (bounds.x + bounds.width)
          : offsetX + inset - bounds.x;
      const placed = scaled.map((point) => translate(point, dx, topY - bounds.y));
      // The tip is whichever vertex reaches furthest towards the edge it faces; the
      // other two are the open side, walked top-first so the line keeps descending.
      const tip = placed.reduce((furthest, point) =>
        (facing === "right" ? point.x > furthest.x : point.x < furthest.x) ? point : furthest
      );
      const inner = placed.filter((point) => point !== tip).sort((a, b) => a.y - b.y);
      return { points: placed, path: [inner[0], tip, inner[1]] };
    }

    function wander(
      from: Point,
      to: Point,
      shape: { t: number; dx: number; dy: number }[],
      viewportWidth: number
    ) {
      const activeWidth = sceneWidth(viewportWidth);
      const offsetX = sceneOffset(viewportWidth);
      const inset = triangleLeftInset(activeWidth);
      // The vertical offsets are a share of the scene width, so on a short gap one of
      // them can outrun the gap itself and lift a point above the one before it. Hold
      // each point inside the band and never above its predecessor: the wander lives
      // in the sideways swing anyway, and the descent has to stay monotonic.
      let floor = from.y;
      return shape.map((step) => {
        const base = mix(from, to, step.t);
        const point = {
          x: clamp(base.x + step.dx * activeWidth, offsetX + inset, offsetX + activeWidth - inset),
          y: clamp(base.y + step.dy * activeWidth, floor, to.y),
        };
        floor = point.y;
        return point;
      });
    }

    function draw() {
      if (!svg || !line) {
        return;
      }

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const baseHeight = Math.max(viewportHeight * 2.25, viewportHeight + 1000);
      const lineGeometry = buildGeometry(
        sceneWidth(viewportWidth),
        viewportHeight,
        sceneOffset(viewportWidth),
        identityBottom() + apexClearance(viewportWidth)
      );
      const { p0, p1, p2, p3, p4 } = lineGeometry;
      const triangleGrowth = clamp((viewportWidth - sceneMaxWidth) / (sceneMaxWidth * 0.5), 0, 1);
      const firstImageTop = mix(lineGeometry.imageTop, lineGeometry.p2, triangleGrowth * 0.72);
      const firstImagePoints = [lineGeometry.p3, firstImageTop, lineGeometry.p4];
      const firstTriangleBounds = pointBounds(firstImagePoints);
      // Placed first because the wander band below starts under this block, not
      // merely under the triangle it sits beside.
      let previousBlockBottom = positionSeries(seriesBlocks[0], firstImagePoints, viewportWidth);

      // Sized against the first triangle rather than the raw viewport: on a wide
      // desktop a purely width-driven run turns these into slabs that dwarf the shape
      // they are supposed to rhyme with.
      const lowerRun = firstTriangleBounds.width * 1.12;
      // `triangles` holds the vertices for the clips; `walks` holds the order the line
      // travels them, which is tip-first and not the same thing.
      const triangles = [firstImagePoints];
      const walks: Point[][] = [];
      const wanders: Point[][] = [];
      let entry = p4;

      lowerSeries.forEach((descriptor, index) => {
        const block = seriesBlocks[index + 1];
        const bandTop = Math.max(entry.y, previousBlockBottom + seriesGap(viewportWidth));
        const triangle = tiltedTriangle(
          Math.max(
            // Room for the wander itself, plus the text when it stacks in there.
            bandTop + gapHeight(stackedBlock(seriesBlocks[index], viewportWidth), viewportWidth),
            // A hard floor under the text, independent of how the band was sized:
            // whatever else happens, the next triangle starts no closer than this.
            previousBlockBottom + stackedGap(viewportWidth)
          ),
          viewportWidth,
          viewportHeight,
          descriptor.facing,
          descriptor.tilt,
          lowerRun
        );
        wanders.push(wander(entry, triangle.path[0], descriptor.wander, viewportWidth));
        triangles.push(triangle.points);
        walks.push(triangle.path);
        entry = triangle.path[2];
        // Placed before the next triangle exists, so its measured bottom can act as
        // the floor for where that one is allowed to start.
        previousBlockBottom = positionSeries(block, triangle.points, viewportWidth);
      });

      // Triangle heights scale with width while baseHeight scales with height, so on
      // wide short viewports the last triangle outruns the canvas. Let the geometry
      // set the height instead, otherwise the exit point lands above its own start
      // and the closing segment doubles back upwards.
      const drawingHeight = Math.max(
        baseHeight,
        entry.y + viewportHeight * 0.34,
        // When the last block stacks under the last triangle the canvas has to
        // outlast it, otherwise it spills past the stage and loses its background.
        entry.y + gapHeight(stackedBlock(seriesBlocks[seriesBlocks.length - 1], viewportWidth), viewportWidth),
        previousBlockBottom + stackedGap(viewportWidth)
      );
      // The tail leaves through the bottom of the page, not the bottom of the stage —
      // the footer sits below the stage, and the line has to cross it to read as
      // leaving rather than stopping. The footer is transparent for exactly this.
      const closing = closingTail(entry, drawingHeight, viewportWidth);

      // Pinning the stage to the viewBox height keeps svg user units equal to page
      // pixels, so HTML anchored to line points needs no conversion.
      document.documentElement.style.setProperty("--stage-height", `${drawingHeight}px`);
      svg.setAttribute("viewBox", `0 0 ${viewportWidth} ${drawingHeight}`);
      svg.setAttribute("width", String(viewportWidth));
      svg.setAttribute("height", String(drawingHeight));
      positionNav(p1, viewportWidth);
      triangles.forEach((points, index) => {
        const polygon = cutPolygons[index];
        const image = cutImages[index];
        if (!polygon || !image) {
          return;
        }
        polygon.setAttribute("points", points.map((point) => `${point.x} ${point.y}`).join(" "));
        const box = imageBounds(points);
        image.setAttribute("x", String(box.x));
        image.setAttribute("y", String(box.y));
        image.setAttribute("width", String(box.width));
        image.setAttribute("height", String(box.height));
      });
      // The first triangle is already traced by p2 -> p3 -> p4, so the walk below
      // starts at the wander that leaves it.
      const path = [
        p0,
        p1,
        p2,
        p3,
        p4,
        ...wanders.flatMap((points, index) => [...points, ...walks[index]]),
        closing.corner,
        closing.exit,
      ];
      line.setAttribute(
        "d",
        path.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ")
      );
    }

    draw();
    window.addEventListener("resize", draw);
    // The first pass runs before the layout width settles and before the webfonts
    // swap in, and the geometry is measured off both. Redraw once each is final.
    window.addEventListener("load", draw);

    if (document.fonts) {
      document.fonts.ready.then(draw);
    }

    const identity = document.querySelector(".identity");
    const observer =
      typeof ResizeObserver !== "undefined" && identity ? new ResizeObserver(() => draw()) : null;
    observer?.observe(identity!);

    return () => {
      window.removeEventListener("resize", draw);
      window.removeEventListener("load", draw);
      observer?.disconnect();
    };
  }, []);

  return (
    <main className="stage" aria-label="Avant-garde portfolio mockup">
      <section className="identity" aria-label="Site identity">
        <h1>Eka Unzha</h1>
        <div className="statement">
          <p>I build visual narratives rooted in photojournalism.</p>
          <p>I see beauty in the way people experience reality through themselves — through effort, chaos, contradiction, and emotions. The layers of a moment that a casual viewer might miss.</p>
          <p>Observing the unseen.</p>
          <p>— Ekaterina Unzhakova</p>
        </div>
      </section>

      <SiteNav className="nav" />

      {featured.map((entry) => (
        <section
          key={entry.slug}
          className={`series series--${entry.slug}`}
          aria-label={`${entry.title} — featured series`}
        >
          <h2>
            {entry.href ? (
              <Link href={entry.href} className="series-title-link">
                {entry.title}
              </Link>
            ) : (
              entry.title
            )}
          </h2>
          <p className="series-description">{entry.description}</p>
          <p className="series-note">{entry.note}</p>
        </section>
      ))}

      <p className="folio">Index / selected sequence</p>

      <svg className="drawing" aria-hidden="true">
        <defs>
          <linearGradient id="silver" x1="0%" y1="0%" x2="0%" y2="100%" spreadMethod="reflect">
            <stop offset="0%" stopColor="#6f7478" />
            <stop offset="18%" stopColor="#c6ccd0" />
            <stop offset="32%" stopColor="#f4f7f8" />
            <stop offset="46%" stopColor="#9aa2a7" />
            <stop offset="62%" stopColor="#d9dee2" />
            <stop offset="80%" stopColor="#7f878c" />
            <stop offset="100%" stopColor="#eef2f4" />
          </linearGradient>
          {/* The photo treatment, grayscale(1) contrast(1.24) brightness(0.78), written
              out as the primitives those CSS shorthands stand for. It cannot be a CSS
              filter: WebKit, which runs every browser on iOS, ignores CSS filter
              functions on elements inside an SVG and left the photos in colour. */}
          <filter id="cut-mono" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.24" intercept="-0.12" />
              <feFuncG type="linear" slope="1.24" intercept="-0.12" />
              <feFuncB type="linear" slope="1.24" intercept="-0.12" />
            </feComponentTransfer>
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.78" />
              <feFuncG type="linear" slope="0.78" />
              <feFuncB type="linear" slope="0.78" />
            </feComponentTransfer>
          </filter>
          {featured.map((entry, index) => (
            <clipPath key={entry.slug} id={`image-cut-${index}`} clipPathUnits="userSpaceOnUse">
              <polygon id={`cut-polygon-${index}`} />
            </clipPath>
          ))}
        </defs>

        {featured.map((entry, index) => {
          const image = (
            <image
              id={`cut-image-${index}`}
              href={entry.image}
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#image-cut-${index})`}
              filter="url(#cut-mono)"
              className="cut-image"
            />
          );

          return entry.href ? (
            <Link key={entry.slug} href={entry.href} className="triangle-link">
              {image}
            </Link>
          ) : (
            <g key={entry.slug}>{image}</g>
          );
        })}

        {/* Last, so the line paints over every crop it passes through. */}
        <path id="main-line" className="main-line" />
      </svg>
    </main>
  );
}
