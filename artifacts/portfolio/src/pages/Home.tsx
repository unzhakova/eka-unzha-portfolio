import { useEffect } from "react";
import "./home-stage.css";

export default function Home() {
  useEffect(() => {
    const svg = document.querySelector(".drawing") as SVGSVGElement | null;
    const line = document.querySelector("#main-line") as SVGPathElement | null;
    const cutImage = document.querySelector("#cut-image") as SVGImageElement | null;
    const secondCutImage = document.querySelector("#second-cut-image") as SVGImageElement | null;
    const cutPolygon = document.querySelector("#image-cut-polygon") as SVGPolygonElement | null;
    const secondCutPolygon = document.querySelector("#second-image-cut-polygon") as SVGPolygonElement | null;
    const seriesBlocks = [
      {
        element: document.querySelector(".series--first") as HTMLElement | null,
        xVar: "--series-first-x",
        yVar: "--series-first-y",
        side: "after",
      },
      {
        element: document.querySelector(".series--second") as HTMLElement | null,
        xVar: "--series-second-x",
        yVar: "--series-second-y",
        side: "before",
      },
    ];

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

    function translateX(point: { x: number; y: number }, value: number) {
      return { x: point.x + value, y: point.y };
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
      p5p6: segment("p5", "p6"),
      p6p7: segment("p6", "p7"),
      p7p8: segment("p7", "p8"),
      p8p9: segment("p8", "p9"),
    };

    const imageTopRatio = distance(source.p2, source.imageTop) / distance(source.p2, source.p3);

    function triangleLeftInset(viewportWidth: number) {
      if (viewportWidth <= 480) {
        return 12;
      }
      if (viewportWidth <= 820) {
        return 18;
      }
      return Math.max(28, viewportWidth * 0.022);
    }

    function sceneWidth(viewportWidth: number) {
      return Math.min(viewportWidth, sceneMaxWidth);
    }

    function sceneOffset(viewportWidth: number) {
      return Math.max(0, (viewportWidth - sceneMaxWidth) / 2);
    }

    function buildGeometry(viewportWidth: number, viewportHeight: number, drawingHeight: number, offsetX = 0) {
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
      const p5 = add(p4, multiply(segments.p4p5.direction, segments.p4p5.length * scale));
      const p6 = add(p5, multiply(segments.p5p6.direction, segments.p5p6.length * scale));
      const p7 = add(p6, multiply(segments.p6p7.direction, segments.p6p7.length * scale));
      const p8 = pointAtX(p7, segments.p7p8.direction, viewportWidth - edgeInset);
      const p9 = add(p8, multiply(segments.p8p9.direction, segments.p8p9.length * scale * 1.18));
      const p10Length = Math.max(
        segments.p8p9.length * scale * 1.15,
        (drawingHeight + 90 - p9.y) / segments.p8p9.direction.y
      );
      const p10 = add(p9, multiply(segments.p8p9.direction, p10Length));
      const offsetPoint = (point: { x: number; y: number }) => translateX(point, offsetX);

      return {
        p0: offsetPoint(p0),
        p1: offsetPoint(p1),
        p2: offsetPoint(p2),
        p3: offsetPoint(p3),
        imageTop: offsetPoint(imageTop),
        p4: offsetPoint(p4),
        p5: offsetPoint(p5),
        p6: offsetPoint(p6),
        p7: offsetPoint(p7),
        p8: offsetPoint(p8),
        p9: offsetPoint(p9),
        p10: offsetPoint(p10),
      };
    }

    function imageBounds(points: { x: number; y: number }[]) {
      const bounds = pointBounds(points);
      return {
        x: bounds.x - 80,
        y: bounds.y - 80,
        width: bounds.width + 160,
        height: bounds.height + 160,
      };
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

    function safePadding(viewportWidth: number) {
      return viewportWidth <= 820 ? 20 : 48;
    }

    function positionSeries(
      seriesBlock: { element: HTMLElement | null; xVar: string; yVar: string; side: string },
      bounds: { x: number; y: number; width: number; height: number },
      viewportWidth: number
    ) {
      if (!seriesBlock.element) {
        return;
      }
      const padding = safePadding(viewportWidth);
      const elementWidth = seriesBlock.element.offsetWidth;
      const minX = padding;
      const maxX = Math.max(minX, viewportWidth - elementWidth - padding);
      const naturalX =
        seriesBlock.side === "before"
          ? bounds.x - elementWidth - seriesGap(viewportWidth)
          : bounds.x + bounds.width + seriesGap(viewportWidth);
      const x = clamp(naturalX, minX, maxX);
      const y = bounds.y + bounds.height / 2;
      document.documentElement.style.setProperty(seriesBlock.xVar, `${x}px`);
      document.documentElement.style.setProperty(seriesBlock.yVar, `${y}px`);
    }

    function secondTriangleLowerPoint(
      apex: { x: number; y: number },
      viewportWidth: number,
      triangleGrowth: number
    ) {
      const activeWidth = sceneWidth(viewportWidth);
      const runRatio = viewportWidth <= 820 ? 0.56 : 0.52 + triangleGrowth * 0.08;
      const run = activeWidth * runRatio;
      const minX = sceneOffset(viewportWidth) + triangleLeftInset(activeWidth);
      const x = Math.max(minX, apex.x - run);
      const lowerAngle = (18 * Math.PI) / 180;
      return {
        x,
        y: apex.y + (apex.x - x) * Math.tan(lowerAngle),
      };
    }

    function draw() {
      if (!svg || !line || !cutImage || !secondCutImage || !cutPolygon || !secondCutPolygon) return;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const drawingHeight = Math.max(viewportHeight * 1.82, viewportHeight + 720);
      const lineGeometry = buildGeometry(
        sceneWidth(viewportWidth),
        viewportHeight,
        drawingHeight,
        sceneOffset(viewportWidth)
      );
      const { p0, p1, p2, p3, p4, p5, p6, p7, p8 } = lineGeometry;
      const triangleGrowth = clamp((viewportWidth - sceneMaxWidth) / (sceneMaxWidth * 0.5), 0, 1);
      const firstImageTop = mix(lineGeometry.imageTop, lineGeometry.p2, triangleGrowth * 0.72);
      const firstImagePoints = [lineGeometry.p3, firstImageTop, lineGeometry.p4];
      const secondTopRatio = viewportWidth <= 820 ? 0.82 : 0.88 + triangleGrowth * 0.12;
      const secondTopInset = add(
        lineGeometry.p8,
        multiply(
          segments.p7p8.direction,
          -distance(lineGeometry.p7, lineGeometry.p8) * secondTopRatio
        )
      );
      const secondLowerPoint = secondTriangleLowerPoint(lineGeometry.p8, viewportWidth, triangleGrowth);
      const secondExitPoint = pointAtY(secondLowerPoint, segments.p8p9.direction, drawingHeight + 90);
      const secondImagePoints = [lineGeometry.p8, secondTopInset, secondLowerPoint];
      const firstTriangleBounds = pointBounds(firstImagePoints);
      const secondTriangleBounds = pointBounds(secondImagePoints);
      const firstImageBounds = imageBounds(firstImagePoints);
      const secondImageBounds = imageBounds(secondImagePoints);

      document.documentElement.style.setProperty("--nav-anchor-y", `${p1.y}px`);
      svg.setAttribute("viewBox", `0 0 ${viewportWidth} ${drawingHeight}`);
      svg.setAttribute("width", String(viewportWidth));
      svg.setAttribute("height", String(drawingHeight));
      cutPolygon.setAttribute(
        "points",
        firstImagePoints.map((point) => `${point.x} ${point.y}`).join(" ")
      );
      cutImage.setAttribute("x", String(firstImageBounds.x));
      cutImage.setAttribute("y", String(firstImageBounds.y));
      cutImage.setAttribute("width", String(firstImageBounds.width));
      cutImage.setAttribute("height", String(firstImageBounds.height));
      secondCutPolygon.setAttribute(
        "points",
        secondImagePoints.map((point) => `${point.x} ${point.y}`).join(" ")
      );
      secondCutImage.setAttribute("x", String(secondImageBounds.x));
      secondCutImage.setAttribute("y", String(secondImageBounds.y));
      secondCutImage.setAttribute("width", String(secondImageBounds.width));
      secondCutImage.setAttribute("height", String(secondImageBounds.height));
      positionSeries(seriesBlocks[0], firstTriangleBounds, viewportWidth);
      positionSeries(seriesBlocks[1], secondTriangleBounds, viewportWidth);
      line.setAttribute(
        "d",
        `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${p4.x} ${p4.y} L ${p5.x} ${p5.y} L ${p6.x} ${p6.y} L ${p7.x} ${p7.y} L ${p8.x} ${p8.y} L ${secondLowerPoint.x} ${secondLowerPoint.y} L ${secondExitPoint.x} ${secondExitPoint.y}`
      );
    }

    draw();
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("resize", draw);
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

      <nav className="nav" aria-label="Primary navigation">
        <a href="#">FASHION WEEK</a>
        <a href="#">MUSIC</a>
        <a href="#">ON SET</a>
        <a href="#">MOTORSPORT</a>
      </nav>

      <section className="series series--first" aria-label="Featured series">
        <h2>The Voice</h2>
        <p className="series-description">A single show, observed through rehearsal, pressure, and bodies in motion.</p>
        <p className="series-note">Spiritual intensity meets the raw truth of sweat and flesh.</p>
      </section>

      <section className="series series--second" aria-label="Second featured series">
        <h2>The Edge</h2>
        <p className="series-description">A study of peripheral scenes, hard light, and bodies held at a distance.</p>
        <p className="series-note">Silence, distance, and the pressure of light.</p>
      </section>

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
          <clipPath id="image-cut" clipPathUnits="userSpaceOnUse">
            <polygon id="image-cut-polygon" />
          </clipPath>
          <clipPath id="second-image-cut" clipPathUnits="userSpaceOnUse">
            <polygon id="second-image-cut-polygon" />
          </clipPath>
        </defs>

        <image
          id="cut-image"
          href="/placeholder-1.jpg"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#image-cut)"
          className="cut-image"
        />
        <image
          id="second-cut-image"
          href="/placeholder-2.jpg"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#second-image-cut)"
          className="cut-image"
        />

        <path id="main-line" className="main-line" />
      </svg>
    </main>
  );
}
