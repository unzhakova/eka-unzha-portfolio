import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const BASE = "/photos/iowa/";

const SLIDE_FILES = [
  "photo-00-img-0445.jpg",
  "photo-01-img-1091.jpg",
  "photo-02-img-1564.jpg",
  "photo-03-img-0813.jpg",
  "photo-04-img-1006.jpg",
  "photo-05-img-0478.jpg",
  "photo-06-img-1388.jpg",
  "photo-07-img-1880.jpg",
  "photo-08-img-0417.jpg",
  "photo-09-img-1472.jpg",
  "photo-10-img-0740.jpg",
  "photo-11-img-1835.jpg",
  "photo-12-img-1514.jpg",
  "photo-13-img-1701.jpg",
  "photo-14-img-1765.jpg",
  "photo-15-img-3058.jpg",
  "photo-16-img-2006.jpg",
  "photo-17-img-1714.jpg",
  "photo-18-img-2078.jpg",
  "photo-19-img-2115.jpg",
  "photo-20-img-2098.jpg",
  "photo-21-img-2069.jpg",
  "photo-22-img-2166.jpg",
  "photo-23-img-2307.jpg",
  "photo-24-img-2485.jpg",
  "photo-25-img-2721.jpg",
  "photo-26-img-2654.jpg",
  "photo-27-img-3132.jpg",
  "photo-28-img-3320.jpg",
  "photo-29-img-3190.jpg",
  "photo-30-img-4081.jpg",
  "photo-31-img-4428.jpg",
  "photo-32-img-4281.jpg",
  "photo-33-img-4200.jpg",
  "photo-34-img-4304.jpg",
  "photo-35-img-4095.jpg",
  "photo-36-img-3697.jpg",
  "photo-37-img-4600.jpg",
  "photo-38-img-3821.jpg",
  "photo-39-img-4147.jpg",
  "photo-40-img-4180.jpg",
  "photo-41-img-4198.jpg",
  "photo-42-img-4097.jpg",
  "photo-43-img-4548.jpg",
  "photo-44-img-4499.jpg",
  "photo-45-img-4710.jpg",
  "photo-46-img-4673.jpg",
];

const SLIDES = SLIDE_FILES.map((f) => ({ src: BASE + f }));

function idx(f: string) {
  return SLIDE_FILES.indexOf(f);
}

interface PProps {
  f: string;
  style?: React.CSSProperties;
  open: (i: number) => void;
}

function P({ f, style, open }: PProps) {
  return (
    <img
      src={BASE + f}
      alt=""
      loading="lazy"
      style={{ display: "block", objectFit: "cover", cursor: "pointer", ...style }}
      onClick={() => open(idx(f))}
    />
  );
}

const BG = "#202020";
const TEXT = "#f2f2ef";
const GAP = 20;
const SIDE = "clamp(20px, 4.6875vw, 60px)";
const GRID = `min(1160px, calc(100vw - 2 * ${SIDE}))`;
const SY = 75; // section-gap px

const rowStyle: React.CSSProperties = {
  margin: `${SY}px auto`,
  width: GRID,
  display: "grid",
  gap: GAP,
};

export default function IowaPage() {
  const [lbIndex, setLbIndex] = useState(-1);
  const open = (i: number) => setLbIndex(i);

  return (
    <div style={{ background: BG, color: TEXT, minHeight: "100vh" }}>
      {/* ── Hero ── */}
      <section
        style={{
          position: "relative",
          height: "100svh",
          minHeight: 620,
          backgroundImage: `url('${BASE}bg-00-img-4633-jpg.webp')`,
          backgroundPosition: "50% 50%",
          backgroundSize: "cover",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.36)" }} />
        <div style={{ position: "relative", zIndex: 1, width: GRID }}>
          <h1
            style={{
              fontFamily: "'Archivo Narrow', sans-serif",
              fontSize: "clamp(58px, 8.125vw, 104px)",
              fontWeight: 500,
              lineHeight: 1.23,
              margin: 0,
              color: "#fff",
            }}
          >
            IOWA
          </h1>
          <p
            style={{
              fontFamily: "'Archivo Narrow', sans-serif",
              fontSize: "clamp(16px, 1.5625vw, 20px)",
              fontWeight: 300,
              lineHeight: 1.55,
              margin: "10px 0 0",
              color: "#fff",
            }}
          >
            Moscow, 1 December 2016
          </p>
        </div>
      </section>

      {/* ── photo-row--two (photos 0–1, 3:2) ── */}
      <div style={{ ...rowStyle, marginTop: 30, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-00-img-0445.jpg", "photo-01-img-1091.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
        ))}
      </div>

      {/* ── photo-full (photo 2, 3:2) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-02-img-1564.jpg" open={open} style={{ width: "100vw", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--four--portrait (photos 3–6, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        {["photo-03-img-0813.jpg","photo-04-img-1006.jpg","photo-05-img-0478.jpg","photo-06-img-1388.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 7, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-07-img-1880.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--two (photos 8–9, 3:2) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-08-img-0417.jpg", "photo-09-img-1472.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 10, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-10-img-0740.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--four--portrait (photos 11–14, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        {["photo-11-img-1835.jpg","photo-12-img-1514.jpg","photo-13-img-1701.jpg","photo-14-img-1765.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-full--portrait (photo 15, 2:3) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-15-img-3058.jpg" open={open} style={{ width: "100vw", aspectRatio: "2/3" }} />
      </div>

      {/* ── photo-mixed (photos 16–17: portrait narrow + landscape wide) ── */}
      <div
        style={{
          margin: `${SY}px auto`,
          width: GRID,
          maxWidth: 1152,
          display: "grid",
          gap: 24,
          gridTemplateColumns: "348fr 780fr",
        }}
      >
        <P f="photo-16-img-2006.jpg" open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        <P f="photo-17-img-1714.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2", alignSelf: "start" }} />
      </div>

      {/* ── photo-full (photo 18, 3:2) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-18-img-2078.jpg" open={open} style={{ width: "100vw", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--three--portrait (photos 19–21, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {["photo-19-img-2115.jpg","photo-20-img-2098.jpg","photo-21-img-2069.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 22, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-22-img-2166.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--four--portrait (photos 23–26, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        {["photo-23-img-2307.jpg","photo-24-img-2485.jpg","photo-25-img-2721.jpg","photo-26-img-2654.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-row--two--portrait-large (photos 27–28, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-27-img-3132.jpg", "photo-28-img-3320.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 29, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-29-img-3190.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-full (photo 30, 3:2) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-30-img-4081.jpg" open={open} style={{ width: "100vw", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--four--portrait (photos 31–34, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        {["photo-31-img-4428.jpg","photo-32-img-4281.jpg","photo-33-img-4200.jpg","photo-34-img-4304.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-full (photo 35, 3:2) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-35-img-4095.jpg" open={open} style={{ width: "100vw", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--two (photos 36–37, 3:2) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-36-img-3697.jpg", "photo-37-img-4600.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 38, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-38-img-3821.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--two (photos 39–40, 3:2) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-39-img-4147.jpg", "photo-40-img-4180.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
        ))}
      </div>

      {/* ── photo-single-portrait (photo 41, 2:3, max 960px) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID, maxWidth: 960 }}>
        <P f="photo-41-img-4198.jpg" open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
      </div>

      {/* ── photo-row--two (photos 42–43, 3:2) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-42-img-4097.jpg", "photo-43-img-4548.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
        ))}
      </div>

      {/* ── photo-full (photo 44, 3:2) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-44-img-4499.jpg" open={open} style={{ width: "100vw", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-mixed--last (photos 45–46: portrait + landscape), mb: 30px ── */}
      <div
        style={{
          margin: `${SY}px auto 30px`,
          width: GRID,
          maxWidth: 1152,
          display: "grid",
          gap: 24,
          gridTemplateColumns: "348fr 780fr",
        }}
      >
        <P f="photo-45-img-4710.jpg" open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        <P f="photo-46-img-4673.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2", alignSelf: "start" }} />
      </div>

      {/* Spacer for fixed footer */}
      <div style={{ height: 56 }} />

      <Lightbox
        open={lbIndex >= 0}
        index={lbIndex}
        close={() => setLbIndex(-1)}
        slides={SLIDES}
        styles={{ container: { backgroundColor: "rgba(0,0,0,0.95)" } }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        render={{ buttonPrev: () => null, buttonNext: () => null, buttonClose: () => null }}
      />
    </div>
  );
}
