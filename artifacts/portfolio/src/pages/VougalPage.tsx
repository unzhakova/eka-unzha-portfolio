import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const BASE = "/photos/vougal/";

const SLIDE_FILES = [
  "photo-00-img-0810.jpg",
  "photo-01-img-1431.jpg",
  "photo-02-img-0942.jpg",
  "photo-03-img-1273.jpg",
  "photo-04-img-1494.jpg",
  "photo-05-img-1514.jpg",
  "photo-06-img-1511.jpg",
  "photo-07-img-2535.jpg",
  "photo-08-img-1940.jpg",
  "photo-09-img-2562.jpg",
  "photo-10-img-1868.jpg",
  "photo-11-img-2072.jpg",
  "photo-12-img-2191.jpg",
  "photo-13-img-1666.jpg",
  "photo-14-img-1707.jpg",
  "photo-15-img-2591.jpg",
  "photo-16-img-3871.jpg",
  "photo-17-img-2845.jpg",
  "photo-18-img-2781.jpg",
  "photo-19-img-4039.jpg",
  "photo-20-img-4070.jpg",
  "photo-21-img-4085.jpg",
  "photo-22-img-2739.jpg",
  "photo-23-img-2923.jpg",
  "photo-24-img-3770.jpg",
  "photo-25-img-3186.jpg",
  "photo-26-img-3326.jpg",
  "photo-27-img-3373.jpg",
  "photo-28-img-4113.jpg",
  "photo-29-img-4255.jpg",
  "photo-30-img-4298.jpg",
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
const SY = 60; // section-gap

const rowStyle: React.CSSProperties = {
  margin: `${SY}px auto`,
  width: GRID,
  display: "grid",
  gap: GAP,
};

const coverStyle = (bg: string): React.CSSProperties => ({
  backgroundImage: `url('${BASE}${bg}')`,
  backgroundPosition: "50% 50%",
  backgroundSize: "cover",
  height: "min(720px, 70svh)",
  minHeight: 520,
  margin: "30px 0",
  width: "100vw",
});

export default function VougalPage() {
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
          backgroundImage: `url('${BASE}bg-00-img-3751.jpg')`,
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
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(58px, 8.125vw, 104px)",
              fontWeight: 500,
              lineHeight: 1.23,
              margin: 0,
              color: "#fff",
            }}
          >
            Vougal
          </h1>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(16px, 1.5625vw, 20px)",
              fontWeight: 300,
              lineHeight: 1.55,
              margin: "10px 0 0",
              color: "#fff",
            }}
          >
            Moscow, 11 November 2016
          </p>
        </div>
      </section>

      {/* ── photo-row--three--portrait (photos 0–2, 2:3) ── */}
      <div style={{ ...rowStyle, marginTop: 30, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {["photo-00-img-0810.jpg","photo-01-img-1431.jpg","photo-02-img-0942.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 3, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-03-img-1273.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── cover-screen--first ── */}
      <div style={coverStyle("bg-01-img-2272.jpg")} />

      {/* ── photo-row--two--portrait-large (photos 4–5, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-04-img-1494.jpg", "photo-05-img-1514.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── story-copy ── */}
      <div
        style={{
          margin: `${SY}px auto`,
          width: GRID,
          maxWidth: 960,
          padding: "30px 0",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(19px, 1.71875vw, 22px)",
            fontWeight: 300,
            lineHeight: 1.55,
            margin: 0,
            textAlign: "center",
            color: TEXT,
          }}
        >
          I do not like being in two roles at once, but lately I have had to do it more and more
          often. At the Vougal concert I was both the backstage photographer and the teacher. Imagine
          this: I had already swapped my camera for a laptop and was practically running down to the
          students waiting for me downstairs, when I was asked the dream questions I had been waiting
          so long to hear from musicians: "Katya, what about the visuals? These are the colors, we
          fixed the light, what else do we need?"
        </p>
      </div>

      {/* ── photo-wide (photo 6, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-06-img-1511.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── cover-screen--second ── */}
      <div style={coverStyle("bg-02-img-2445.jpg")} />

      {/* ── photo-row--three--portrait (photos 7–9, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {["photo-07-img-2535.jpg","photo-08-img-1940.jpg","photo-09-img-2562.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-row--two--portrait-large (photos 10–11, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-10-img-1868.jpg", "photo-11-img-2072.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 12, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-12-img-2191.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--three--portrait (photos 13–15, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {["photo-13-img-1666.jpg","photo-14-img-1707.jpg","photo-15-img-2591.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-row--two--portrait-large (photos 16–17, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-16-img-3871.jpg", "photo-17-img-2845.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-full (photo 18, 3:2) ── */}
      <div style={{ margin: `${SY}px 0` }}>
        <P f="photo-18-img-2781.jpg" open={open} style={{ width: "100vw", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--three (photos 19–21, 3:2) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {["photo-19-img-4039.jpg","photo-20-img-4070.jpg","photo-21-img-4085.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
        ))}
      </div>

      {/* ── photo-row--two--portrait-large (photos 22–23, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-22-img-2739.jpg", "photo-23-img-2923.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── story-copy--wide ── */}
      <div
        style={{
          margin: `${SY}px auto`,
          width: GRID,
          maxWidth: 960,
          padding: "45px 0",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(19px, 1.71875vw, 22px)",
            fontWeight: 300,
            lineHeight: 1.55,
            margin: 0,
            textAlign: "center",
            color: TEXT,
          }}
        >
          The concert itself added another layer to my simultaneous roles. Usually, even when I work
          for the musicians themselves and run around the stage, I do not take part in creating the
          concert in the moment. I record what the musicians and the audience create together, so
          that the magic can last longer, but I am not part of it right now. With Vougal it turned
          out differently. The guys included me in that exchange of energy; they looked me in the
          eyes; they communicated with me, not with my camera. It was new and frightening for me: I
          felt responsible not only for my future photographs, but also for my current facial
          expression. What am I adding to the concert right now? Am I helping the musicians hold the
          room, or only getting in the way? Does my being here beside them work in their favor?
        </p>
      </div>

      {/* ── photo-wide (photo 24, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-24-img-3770.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--two--portrait-large (photos 25–26, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-25-img-3186.jpg", "photo-26-img-3326.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── photo-wide (photo 27, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-27-img-3373.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── cover-screen--third ── */}
      <div style={coverStyle("bg-03-img-4098.jpg")} />

      {/* ── photo-wide (photo 28, 3:2) ── */}
      <div style={{ margin: `${SY}px auto`, width: GRID }}>
        <P f="photo-28-img-4113.jpg" open={open} style={{ width: "100%", aspectRatio: "3/2" }} />
      </div>

      {/* ── photo-row--two--portrait-large (photos 29–30, 2:3) ── */}
      <div style={{ ...rowStyle, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {["photo-29-img-4255.jpg", "photo-30-img-4298.jpg"].map((f) => (
          <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "2/3" }} />
        ))}
      </div>

      {/* ── story-copy--final ── */}
      <div
        style={{
          margin: `${SY}px auto 0`,
          width: GRID,
          maxWidth: 960,
          padding: "0 0 75px",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(19px, 1.71875vw, 22px)",
            fontWeight: 300,
            lineHeight: 1.55,
            margin: 0,
            textAlign: "center",
            color: TEXT,
          }}
        >
          This concert left me with many questions for myself, and I am grateful to it for that. It
          is not enough to get good photographs; you have to be able to get them again and again.
          That is where the need to keep improving, step into the new, and work on yourself appears,
          which means asking yourself uncomfortable questions.
        </p>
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
