import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const BASE = "/photos/obedve/";

// All clickable photos in DOM order (cover sections excluded)
const PHOTO_SLIDES = [
  "00-img-0340.webp",
  "00-img-0285.webp",
  "00-img-9803.webp",
  "00-img-0123.webp",
  "img-9815.webp",
  "img-0367.webp",
  "img-0565.webp",
  "img-0392.webp",
  "img-0573.webp",
  "img-0551.webp",
  "img-0627.webp",
  "img-0695.webp",
  "img-0688.webp",
  "img-1653.webp",
  "img-2118.webp",
  "noroot-stage-wide.webp",
  "img-2141.webp",
  "noroot-panorama.webp",
  "img-1821.webp",
  "img-2301.webp",
  "img-2576.webp",
  "img-1429.webp",
  "img-1157-1.webp",
  "img-2695.webp",
].map((f) => ({ src: BASE + f }));

function usePhotoIndex(filename: string) {
  return PHOTO_SLIDES.findIndex((s) => s.src === BASE + filename);
}

interface ClickPhotoProps {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick: (idx: number) => void;
}

function Photo({ src, alt = "", className = "", style, onClick }: ClickPhotoProps) {
  const idx = usePhotoIndex(src);
  return (
    <img
      src={BASE + src}
      alt={alt}
      loading="lazy"
      className={"cursor-pointer " + className}
      style={style}
      onClick={() => onClick(idx)}
    />
  );
}

export default function ObedvePage() {
  const [lbIndex, setLbIndex] = useState(-1);
  const open = (i: number) => setLbIndex(i);

  return (
    <div style={{ background: "#202020", color: "#f2f2ef", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          minHeight: 620,
          background: "#202020",
          position: "relative",
          textAlign: "center",
        }}
      >
        <div style={{ paddingBottom: 25 }}>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(48px, 6vw, 72px)",
              fontWeight: 100,
              letterSpacing: "0.05em",
              lineHeight: 1.23,
              margin: 0,
              color: "#f2f2ef",
            }}
          >
            OBE DVE
          </h1>
        </div>
        <p
          style={{
            position: "absolute",
            bottom: 68,
            left: 40,
            right: 40,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 16,
            fontWeight: 300,
            lineHeight: 1.55,
            margin: 0,
            color: "#f2f2ef",
          }}
        >
          Moscow, March 7, 2016
        </p>
      </section>

      {/* Small block — 00-img-0340 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="00-img-0340.webp"
          className="obedve-small"
          onClick={open}
          style={{ maxWidth: "min(760px, calc(100vw - 40px))", width: "59.375vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Small block — 00-img-0285 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="00-img-0285.webp"
          onClick={open}
          style={{ maxWidth: "min(760px, calc(100vw - 40px))", width: "59.375vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Story text */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          minHeight: 224,
          padding: "0 60px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 22,
            fontWeight: 300,
            lineHeight: "32px",
            margin: 0,
            maxWidth: 1160,
            color: "#f2f2ef",
          }}
        >
          For years, the universe arranged an event whenever Obe Dve played in Moscow, so I could
          never attend: Fashion Week, a wedding, a workshop. When I realized on March 6 that the
          evening was free, I arranged a shoot with Katya. It was time to face my fears. My hands
          shook, the photos failed, and foolish thoughts raced through my head. During soundcheck, I
          tried to find my "on" switch and photograph people I loved.
        </p>
      </div>

      {/* Tall cover — img-0244 */}
      <div style={{ padding: "75px 0", height: "calc(170vh + 150px)", minHeight: 1050, boxSizing: "border-box" }}>
        <div
          style={{
            backgroundImage: "url('/photos/obedve/img-0244.webp')",
            backgroundPosition: "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height: "100%",
            width: "100%",
          }}
        />
      </div>

      {/* 3-column grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 20,
          margin: "0 auto",
          maxWidth: "min(1160px, calc(100vw - 120px))",
          padding: "60px 0",
        }}
      >
        {["00-img-9803.webp", "00-img-0123.webp", "img-9815.webp"].map((f) => (
          <Photo
            key={f}
            src={f}
            onClick={open}
            style={{ aspectRatio: "2/3", width: "100%", objectFit: "cover", display: "block" } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Tall cover — img-0295 */}
      <div style={{ padding: "75px 0", height: "calc(170vh + 150px)", minHeight: 1050, boxSizing: "border-box" }}>
        <div
          style={{
            backgroundImage: "url('/photos/obedve/img-0295.webp')",
            backgroundPosition: "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height: "100%",
            width: "100%",
          }}
        />
      </div>

      {/* Medium block — img-0367 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-0367.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* 2-column grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 20,
          margin: "0 auto",
          maxWidth: "min(1160px, calc(100vw - 120px))",
          padding: "60px 0",
        }}
      >
        {["img-0565.webp", "img-0392.webp"].map((f) => (
          <Photo
            key={f}
            src={f}
            onClick={open}
            style={{ aspectRatio: "2/3", width: "100%", objectFit: "cover", display: "block" } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Wide block — img-0573 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-0573.webp"
          onClick={open}
          style={{ maxWidth: "min(1160px, calc(100vw - 40px))", width: "90.625vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-0551 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-0551.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Tall cover with text — img-0502 */}
      <div
        style={{
          height: "calc(170vh + 150px)",
          minHeight: 1050,
          backgroundImage: "url('/photos/obedve/img-0502.webp')",
          backgroundPosition: "50% 50%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "75px 0",
          boxSizing: "border-box",
        }}
      >
        <div style={{ margin: "0 auto", maxWidth: 520, width: "calc(100vw - 80px)" }}>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 26,
              fontWeight: 400,
              lineHeight: 1.55,
              margin: 0,
              textAlign: "left",
              color: "#f2f2ef",
            }}
          >
            Fifteen minutes before the show, I ran into the dressing room. The girls were nervous,
            glitter was everywhere, and I faced the photojournalist's dilemma: help or shoot. I put
            down the camera, applied glitter around Ksyusha's eyes, reassured her, held my film light
            by the mirror in a dark corner, and shifted from my fears to supporting others.
          </p>
        </div>
      </div>

      {/* Portrait block — img-0627 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-0627.webp"
          onClick={open}
          style={{ maxWidth: "min(560px, calc(100vw - 40px))", width: "43.75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-0695 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-0695.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Full block — img-0688 */}
      <div style={{ padding: "75px 0 75px 0" }}>
        <Photo
          src="img-0688.webp"
          onClick={open}
          style={{ width: "100vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Quote block */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 343,
          background: "#202020",
          color: "#f2f2ef",
        }}
      >
        <blockquote style={{ margin: 0, maxWidth: 860, position: "relative", width: "68vw" }}>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 64,
              fontWeight: 700,
              position: "absolute",
              left: 0,
              top: -10,
              lineHeight: 1,
            }}
          >
            "
          </span>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 30,
              fontWeight: 300,
              lineHeight: 1.55,
              margin: "0 0 0 40px",
              color: "#f2f2ef",
            }}
          >
            The sea will not wash away
            <br />
            Your tan, this grief,
            <br />
            Or this summer story,
            <br />
            It will only upset us. The sea!
          </p>
        </blockquote>
      </div>

      {/* Full block no-top — img-1653 */}
      <div style={{ paddingBottom: 75 }}>
        <Photo
          src="img-1653.webp"
          onClick={open}
          style={{ width: "100vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-2118 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-2118.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Full banner — noroot-stage-wide */}
      <div style={{ padding: "75px 0" }}>
        <Photo
          src="noroot-stage-wide.webp"
          onClick={open}
          style={{ width: "100vw", height: "min(50vw, 640px)", objectFit: "cover", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-2141 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-2141.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Full panorama — noroot-panorama */}
      <div style={{ padding: "75px 0" }}>
        <Photo
          src="noroot-panorama.webp"
          onClick={open}
          style={{ width: "100vw", height: "min(33.333vw, 427px)", objectFit: "cover", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-1821 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-1821.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Giant cover — img-1086 */}
      <div style={{ padding: "75px 0", height: "calc(300vh + 150px)", minHeight: 1700, boxSizing: "border-box" }}>
        <div
          style={{
            backgroundImage: "url('/photos/obedve/img-1086.webp')",
            backgroundPosition: "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height: "100%",
            width: "100%",
          }}
        />
      </div>

      {/* Screen cover — img-2244 */}
      <div style={{ padding: "75px 0", height: "calc(100vh + 150px)", minHeight: 720, boxSizing: "border-box" }}>
        <div
          style={{
            backgroundImage: "url('/photos/obedve/img-2244.webp')",
            backgroundPosition: "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height: "100%",
            width: "100%",
          }}
        />
      </div>

      {/* Screen cover — img-2222 */}
      <div style={{ padding: "75px 0", height: "calc(100vh + 150px)", minHeight: 720, boxSizing: "border-box" }}>
        <div
          style={{
            backgroundImage: "url('/photos/obedve/img-2222.webp')",
            backgroundPosition: "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height: "100%",
            width: "100%",
          }}
        />
      </div>

      {/* Medium block — img-2301 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-2301.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Full block — img-2576 */}
      <div style={{ padding: "75px 0" }}>
        <Photo
          src="img-2576.webp"
          onClick={open}
          style={{ width: "100vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-1429 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-1429.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Medium block — img-1157-1 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-1157-1.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Screen cover — img-1323 */}
      <div style={{ padding: "75px 0", height: "calc(100vh + 150px)", minHeight: 720, boxSizing: "border-box" }}>
        <div
          style={{
            backgroundImage: "url('/photos/obedve/img-1323.webp')",
            backgroundPosition: "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height: "100%",
            width: "100%",
          }}
        />
      </div>

      {/* Final story text */}
      <div
        style={{
          display: "block",
          minHeight: 250,
          padding: "60px 60px 30px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 22,
            fontWeight: 300,
            lineHeight: "32px",
            margin: "0 auto",
            maxWidth: 1160,
            color: "#f2f2ef",
          }}
        >
          All in one breath. I forgot I existed. There was only one flow: songs, Katya, lights,
          raised hands, the girls in front, familiar lines and their stories, my feelings and
          reactions, and our shared lightness.
        </p>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 22,
            fontWeight: 300,
            lineHeight: "32px",
            margin: "32px auto 0",
            maxWidth: 1160,
            color: "#f2f2ef",
          }}
        >
          And if I wasn't exhausted afterward, was it really a shoot?
        </p>
      </div>

      {/* Medium block — img-2695 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "75px 0" }}>
        <Photo
          src="img-2695.webp"
          onClick={open}
          style={{ maxWidth: "min(960px, calc(100vw - 40px))", width: "75vw", height: "auto", display: "block" } as React.CSSProperties}
        />
      </div>

      {/* Spacer for footer */}
      <div style={{ height: 56 }} />

      <Lightbox
        open={lbIndex >= 0}
        index={lbIndex}
        close={() => setLbIndex(-1)}
        slides={PHOTO_SLIDES}
        styles={{ container: { backgroundColor: "rgba(0,0,0,0.95)" } }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        render={{ buttonPrev: () => null, buttonNext: () => null, buttonClose: () => null }}
      />
    </div>
  );
}
