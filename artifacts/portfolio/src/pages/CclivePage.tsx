import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const BASE = "/photos/cclive/";

// All clickable photos in DOM order (bg covers excluded)
const SLIDE_FILES = [
  "photo-00-img-0161.webp",
  "photo-01-img-0313.webp",
  "photo-02-img-0611.webp",
  "photo-03-img-0329.webp",
  "photo-04-img-0693.webp",
  "photo-05-img-0285.webp",
  "photo-06-img-0540.webp",
  "photo-07-img-0389.webp",
  "photo-08-img-0658.webp",
  "photo-09-img-0447.webp",
  "photo-10-img-0309.webp",
  "photo-11-img-0407.webp",
  "photo-12-img-0490.webp",
  "photo-13-img-1929.webp",
  "photo-14-img-0379.webp",
  "photo-15-img-3538.webp",
  "photo-16-img-0573.webp",
  "photo-17-img-0638.webp",
  "photo-18-img-0694.webp",
  "photo-19-img-0707.webp",
  "photo-20-img-1188.webp",
  "photo-21-img-1457.webp",
  "photo-22-img-0456.webp",
  "photo-23-img-1483.webp",
  "photo-24-img-1822.webp",
  "photo-25-img-1634.webp",
  "photo-26-img-1643.webp",
  "photo-27-img-1870.webp",
  "photo-28-img-2009.webp",
  "photo-29-img-1669.webp",
  "photo-30-img-3403.webp",
  "photo-31-img-3617.webp",
  "photo-32-img-3800.webp",
  "photo-33-img-0051.webp",
  "photo-34-img-0115.webp",
  "photo-35-img-1344.webp",
  "photo-36-img-1346.webp",
  "photo-37-img-1342.webp",
  "photo-38-img-1557.webp",
  "photo-39-img-3341.webp",
  "photo-40-img-1863.webp",
  "photo-41-img-1468.webp",
  "photo-42-img-3384.webp",
  "photo-43-img-2656.webp",
  "photo-44-img-2892.webp",
  "photo-45-img-2186.webp",
  "photo-46-img-2938.webp",
  "photo-47-img-2964.webp",
  "photo-48-img-2902.webp",
  "photo-49-img-4304.webp",
  "photo-50-img-3291.webp",
  "photo-51-img-4163.webp",
  "photo-52-img-4105.webp",
  "photo-53-img-4134.webp",
  "photo-54-img-1874.webp",
  "photo-55-img-3886.webp",
  "photo-56-img-3350.webp",
  "photo-57-img-3161.webp",
  "photo-58-img-1145.webp",
  "photo-59-img-3733.webp",
  "photo-60-img-3747.webp",
  "photo-61-img-3753.webp",
  "photo-62-img-3762.webp",
  "photo-63-img-3240.webp",
  "photo-64-img-3696.webp",
  "photo-65-img-3724.webp",
  "photo-66-img-3703.webp",
  "photo-67-img-4006.webp",
  "photo-68-img-4426.webp",
  "photo-69-img-4514.webp",
  "photo-70-img-1957.webp",
  "photo-71-img-3428.webp",
  "photo-72-img-4187.webp",
  "photo-73-img-4860.webp",
  "photo-74-img-4892.webp",
  "photo-75-img-4962.webp",
  "photo-76-img-0518.webp",
  "photo-77-img-4942.webp",
  "photo-78-img-4243.webp",
  "photo-79-img-4871.webp",
];

const SLIDES = SLIDE_FILES.map((f) => ({ src: BASE + f }));

function idxOf(filename: string) {
  return SLIDE_FILES.indexOf(filename);
}

interface ImgProps {
  f: string;
  style?: React.CSSProperties;
  open: (i: number) => void;
}
function P({ f, style, open }: ImgProps) {
  return (
    <img
      src={BASE + f}
      alt=""
      loading="lazy"
      style={{ display: "block", objectFit: "cover", cursor: "pointer", ...style }}
      onClick={() => open(idxOf(f))}
    />
  );
}

const GAP = 20;
const SECTION_PY = 60; // px top/bottom padding for photo rows

const sectionStyle: React.CSSProperties = {
  padding: `${SECTION_PY}px 0`,
};

const gridMaxWidth = "min(1160px, calc(100vw - 120px))";

export default function CclivePage() {
  const [lbIndex, setLbIndex] = useState(-1);
  const open = (i: number) => setLbIndex(i);

  return (
    <div style={{ background: "#202020", color: "#f2f2ef", minHeight: "100vh" }}>
      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          minHeight: 620,
          backgroundImage: `url('${BASE}bg-00-img-4812.webp')`,
          backgroundPosition: "50% 50%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)" }} />
        <h1
          style={{
            position: "absolute",
            top: "38%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "90%",
            textAlign: "center",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(48px, 8vw, 104px)",
            fontWeight: 500,
            lineHeight: 1.23,
            margin: 0,
            color: "#fff",
            zIndex: 1,
            letterSpacing: "0.02em",
          }}
        >
          WHAT'S GOING ON?
        </h1>
        <p
          style={{
            position: "absolute",
            top: "64%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "55%",
            textAlign: "center",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(14px, 1.6vw, 20px)",
            fontWeight: 300,
            lineHeight: 1.55,
            margin: 0,
            color: "#fff",
            zIndex: 1,
          }}
        >
          Cricket Captains, Moscow, 25 July 2016
        </p>
      </section>

      {/* ── 4-up portrait grid (photos 0-3) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-00-img-0161.webp","photo-01-img-0313.webp","photo-02-img-0611.webp","photo-03-img-0329.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "275/413" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 4, 960x640) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-04-img-0693.webp" open={open} style={{ width: "75vw", maxWidth: 960, height: "auto" }} />
      </div>

      {/* ── intro-copy text (with large photo above sitting top-right visually — we put it after) ── */}
      <div
        style={{
          margin: "0 auto",
          maxWidth: gridMaxWidth,
          padding: `${SECTION_PY}px 0`,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <div style={{ maxWidth: 290 }}>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              lineHeight: "23px",
              textTransform: "uppercase",
              color: "#f2f2ef",
              margin: "0 0 21px",
            }}
          >
            When musicians have a truly difficult, large-scale task, I start getting in the way.
            They tell me, "Don't come early," walk around me, and don't look into the camera.
            Concerts are different: once everything is set and the long wait for the audience begins,
            you can laugh, tell stories, and pose for the camera. Here, I am in the way.
          </p>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              lineHeight: "23px",
              textTransform: "uppercase",
              color: "#f2f2ef",
              margin: 0,
            }}
          >
            Logical. And still I get upset.
          </p>
        </div>
      </div>

      {/* ── 4-up portrait grid (photos 5-8) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-05-img-0285.webp","photo-06-img-0540.webp","photo-07-img-0389.webp","photo-08-img-0658.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "275/413" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 9, 1160x773) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-09-img-0447.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 3-up landscape grid (photos 10-12) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-10-img-0309.webp","photo-11-img-0407.webp","photo-12-img-0490.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "373/249" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 13) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-13-img-1929.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── Large photo (photo 14, 960x640) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-14-img-0379.webp" open={open} style={{ width: "75vw", maxWidth: 960, height: "auto" }} />
      </div>

      {/* ── Full-bleed (photo 15) ── */}
      <div style={{ padding: `${SECTION_PY}px 0` }}>
        <P f="photo-15-img-3538.webp" open={open} style={{ width: "100vw", height: "auto" }} />
      </div>

      {/* ── body-copy text ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: `${SECTION_PY}px 20px`,
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 18,
            fontWeight: 500,
            lineHeight: "27.9px",
            textAlign: "center",
            maxWidth: 554,
            color: "#f2f2ef",
            margin: 0,
          }}
        >
          That was the day I quit my job. I was caught between sinking into my own feelings and
          staying sharply focused on the people I was photographing. I did not know how to handle it
          all, or how not to let those threads slip away. I needed support more than anything, but my
          role was different: an invisible photographer, while everyone else had to make a good video.
        </p>
      </div>

      {/* ── 5-up portrait grid (photos 16-20) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-16-img-0573.webp","photo-17-img-0638.webp","photo-18-img-0694.webp","photo-19-img-0707.webp","photo-20-img-1188.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "216/324" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 21) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-21-img-1457.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up landscape (photos 22-23) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-22-img-0456.webp","photo-23-img-1483.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 24) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-24-img-1822.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 4-up portrait grid (photos 25-28) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-25-img-1634.webp","photo-26-img-1643.webp","photo-27-img-1870.webp","photo-28-img-2009.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "275/413" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 29) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-29-img-1669.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up landscape (photos 30-31) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-30-img-3403.webp","photo-31-img-3617.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── Full-bleed (photo 32) ── */}
      <div style={{ padding: `${SECTION_PY}px 0` }}>
        <P f="photo-32-img-3800.webp" open={open} style={{ width: "100vw", height: "auto" }} />
      </div>

      {/* ── Centered portrait (photo 33, 560x840) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-33-img-0051.webp" open={open} style={{ width: "43.75vw", maxWidth: 560, height: "auto" }} />
      </div>

      {/* ── Centered portrait (photo 34, 560x840) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-34-img-0115.webp" open={open} style={{ width: "43.75vw", maxWidth: 560, height: "auto" }} />
      </div>

      {/* ── 3-up tall portrait (photos 35-37) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-35-img-1344.webp","photo-36-img-1346.webp","photo-37-img-1342.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "373/560" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 38) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-38-img-1557.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── Large landscape (photo 39) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-39-img-3341.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up tall portrait (photos 40-41) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-40-img-1863.webp","photo-41-img-1468.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/855" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 42) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-42-img-3384.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── cover--story (bg-01) ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: 720,
          backgroundImage: `url('${BASE}bg-01-img-4139.webp')`,
          backgroundPosition: "50% 50%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)" }} />
        <p
          style={{
            position: "absolute",
            left: 50,
            top: 470,
            width: 472,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 20,
            fontWeight: 500,
            lineHeight: "31px",
            color: "#fff",
            margin: 0,
            zIndex: 1,
          }}
        >
          The music collided with my own life, and I started crying as soon as the guys began to
          play. The song's words became that period's hashtag: #whatsgoingon. And with the girls
          from the crowd, strangers then, we arranged a shoot for another project of mine.
        </p>
      </section>

      {/* ── 2-up landscape (photos 43-44) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-43-img-2656.webp","photo-44-img-2892.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 45) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-45-img-2186.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up landscape (photos 46-47) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-46-img-2938.webp","photo-47-img-2964.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 48) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-48-img-2902.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up tall portrait (photos 49-50) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-49-img-4304.webp","photo-50-img-3291.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/855" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 51) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-51-img-4163.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up landscape (photos 52-53) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-52-img-4105.webp","photo-53-img-4134.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── Full-bleed (photo 54) ── */}
      <div style={{ padding: `${SECTION_PY}px 0` }}>
        <P f="photo-54-img-1874.webp" open={open} style={{ width: "100vw", height: "auto" }} />
      </div>

      {/* ── Large landscape (photo 55) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-55-img-3886.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up landscape (photos 56-57) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-56-img-3350.webp","photo-57-img-3161.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 58) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-58-img-1145.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 4-up small landscape (photos 59-62) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-59-img-3733.webp","photo-60-img-3747.webp","photo-61-img-3753.webp","photo-62-img-3762.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "275/183" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 63) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-63-img-3240.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 3-up landscape grid (photos 64-66) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-64-img-3696.webp","photo-65-img-3724.webp","photo-66-img-3703.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "373/249" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 67) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-67-img-4006.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── cover--plain (bg-02, no text) ── */}
      <section
        style={{
          width: "100%",
          height: 720,
          backgroundImage: `url('${BASE}bg-02-img-3729.webp')`,
          backgroundPosition: "50% 50%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      {/* ── 2-up tall portrait (photos 68-69) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-68-img-4426.webp","photo-69-img-4514.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/855" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 70) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-70-img-1957.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 3-up tall portrait (photos 71-73) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-71-img-3428.webp","photo-72-img-4187.webp","photo-73-img-4860.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "373/560" }} />
          ))}
        </div>
      </div>

      {/* ── 2-up tall portrait (photos 74-75) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-74-img-4892.webp","photo-75-img-4962.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/855" }} />
          ))}
        </div>
      </div>

      {/* ── Large landscape (photo 76) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-76-img-0518.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── Large landscape (photo 77) ── */}
      <div style={{ display: "flex", justifyContent: "center", padding: `${SECTION_PY}px 0` }}>
        <P f="photo-77-img-4942.webp" open={open} style={{ width: "90.625vw", maxWidth: 1160, height: "auto" }} />
      </div>

      {/* ── 2-up landscape (photos 78-79) ── */}
      <div style={{ ...sectionStyle }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: GAP,
            margin: "0 auto",
            maxWidth: gridMaxWidth,
          }}
        >
          {["photo-78-img-4243.webp","photo-79-img-4871.webp"].map(f => (
            <P key={f} f={f} open={open} style={{ width: "100%", aspectRatio: "570/380" }} />
          ))}
        </div>
      </div>

      {/* ── cover--closing (bg-03) ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: 720,
          backgroundImage: `url('${BASE}bg-03-img-5080.webp')`,
          backgroundPosition: "50% 50%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)" }} />
        <p
          style={{
            position: "absolute",
            left: 50,
            bottom: 68,
            width: 240,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 16,
            fontWeight: 500,
            lineHeight: "21px",
            color: "#fff",
            margin: 0,
            zIndex: 1,
          }}
        >
          I am here, where I belong.
        </p>
      </section>

      {/* Spacer for footer */}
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
