(() => {
  const svg = document.querySelector(".drawing");
  const line = document.querySelector("#main-line");
  const cutImage = document.querySelector("#cut-image");
  const secondCutImage = document.querySelector("#second-cut-image");
  const cutPolygon = document.querySelector("#image-cut-polygon");
  const secondCutPolygon = document.querySelector("#second-image-cut-polygon");
  const seriesBlocks = [
    {
      element: document.querySelector(".series--first"),
      xVar: "--series-first-x",
      yVar: "--series-first-y",
      side: "after",
    },
    {
      element: document.querySelector(".series--second"),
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

  function normalize(point) {
    const length = Math.hypot(point.x, point.y);
    return { x: point.x / length, y: point.y / length };
  }

  function projected(point, viewportWidth, viewportHeight) {
    return {
      x: point.x * (viewportWidth / 1000),
      y: point.y * (viewportHeight / 1000) + viewportHeight * 0.06,
    };
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function rotateClockwise(vector) {
    return { x: vector.y, y: -vector.x };
  }

  function distance(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function subtract(a, b) {
    return { x: a.x - b.x, y: a.y - b.y };
  }

  function add(a, b) {
    return { x: a.x + b.x, y: a.y + b.y };
  }

  function multiply(vector, value) {
    return { x: vector.x * value, y: vector.y * value };
  }

  function mix(a, b, amount) {
    return {
      x: a.x + (b.x - a.x) * amount,
      y: a.y + (b.y - a.y) * amount,
    };
  }

  function translateX(point, value) {
    return { x: point.x + value, y: point.y };
  }

  function dot(a, b) {
    return a.x * b.x + a.y * b.y;
  }

  function pointAtX(origin, direction, x) {
    const length = (x - origin.x) / direction.x;
    return add(origin, multiply(direction, length));
  }

  function pointAtY(origin, direction, y) {
    const length = (y - origin.y) / direction.y;
    return add(origin, multiply(direction, length));
  }

  function constrainedX(naturalX, range, viewportWidth) {
    return clamp(naturalX, viewportWidth * range.min, viewportWidth * range.max);
  }

  function segment(from, to) {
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

  function triangleLeftInset(viewportWidth) {
    if (viewportWidth <= 480) {
      return 12;
    }

    if (viewportWidth <= 820) {
      return 18;
    }

    return Math.max(28, viewportWidth * 0.022);
  }

  function sceneWidth(viewportWidth) {
    return Math.min(viewportWidth, sceneMaxWidth);
  }

  function sceneOffset(viewportWidth) {
    return Math.max(0, (viewportWidth - sceneMaxWidth) / 2);
  }

  function buildGeometry(viewportWidth, viewportHeight, drawingHeight, offsetX = 0) {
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
    const offsetPoint = (point) => translateX(point, offsetX);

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

  function imageBounds(points) {
    const bounds = pointBounds(points);

    return {
      x: bounds.x - 80,
      y: bounds.y - 80,
      width: bounds.width + 160,
      height: bounds.height + 160,
    };
  }

  function pointBounds(points) {
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);

    return {
      x: Math.min(...xs),
      y: Math.min(...ys),
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys),
    };
  }

  function seriesGap(viewportWidth) {
    return viewportWidth <= 820 ? 18 : 28;
  }

  function safePadding(viewportWidth) {
    return viewportWidth <= 820 ? 20 : 48;
  }

  function positionSeries(seriesBlock, bounds, viewportWidth) {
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

  function secondTriangleLowerPoint(apex, viewportWidth, triangleGrowth) {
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
    svg.setAttribute("width", viewportWidth);
    svg.setAttribute("height", drawingHeight);
    cutPolygon.setAttribute(
      "points",
      firstImagePoints.map((point) => `${point.x} ${point.y}`).join(" ")
    );
    cutImage.setAttribute("x", firstImageBounds.x);
    cutImage.setAttribute("y", firstImageBounds.y);
    cutImage.setAttribute("width", firstImageBounds.width);
    cutImage.setAttribute("height", firstImageBounds.height);
    secondCutPolygon.setAttribute(
      "points",
      secondImagePoints.map((point) => `${point.x} ${point.y}`).join(" ")
    );
    secondCutImage.setAttribute("x", secondImageBounds.x);
    secondCutImage.setAttribute("y", secondImageBounds.y);
    secondCutImage.setAttribute("width", secondImageBounds.width);
    secondCutImage.setAttribute("height", secondImageBounds.height);
    positionSeries(seriesBlocks[0], firstTriangleBounds, viewportWidth);
    positionSeries(seriesBlocks[1], secondTriangleBounds, viewportWidth);
    line.setAttribute(
      "d",
      `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${p4.x} ${p4.y} L ${p5.x} ${p5.y} L ${p6.x} ${p6.y} L ${p7.x} ${p7.y} L ${p8.x} ${p8.y} L ${secondLowerPoint.x} ${secondLowerPoint.y} L ${secondExitPoint.x} ${secondExitPoint.y}`
    );
  }

  draw();
  window.addEventListener("resize", draw);
})();
