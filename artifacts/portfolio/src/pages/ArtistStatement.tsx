import {
  type CSSProperties,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import SiteIdentity from "@/components/SiteIdentity";
import SiteNav from "@/components/nav/SiteNav";
import "./artist-statement.css";

const statementPhotoModules = import.meta.glob(
  "/public/photos/artist-statement/row-*/*.webp",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

function photosForRow(row: number) {
  const folder = `/row-${String(row).padStart(2, "0")}/`;

  return Object.keys(statementPhotoModules)
    .filter((path) => path.includes(folder))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => path.replace("/public", ""));
}

const photoRows = Array.from({ length: 6 }, (_, index) => photosForRow(index + 1));
const MAX_ROW_HEIGHT = 220;
const MOBILE_QUERY = "(max-width: 820px)";

function PhotoRow({ images, row }: { images: string[]; row: number }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [photoHeight, setPhotoHeight] = useState(MAX_ROW_HEIGHT);
  const rowRef = useRef<HTMLDivElement>(null);

  const measureRow = useCallback(() => {
    const container = rowRef.current;

    if (!container || window.matchMedia(MOBILE_QUERY).matches) {
      return;
    }

    const photos = Array.from(container.querySelectorAll("img"));

    if (photos.length === 0 || photos.some((photo) => photo.naturalWidth === 0)) {
      return;
    }

    const gap = Number.parseFloat(window.getComputedStyle(container).columnGap) || 0;
    const availableWidth = container.clientWidth - gap * (photos.length - 1);
    const combinedAspectRatio = photos.reduce(
      (sum, photo) => sum + photo.naturalWidth / photo.naturalHeight,
      0,
    );
    const heightThatFits = availableWidth / combinedAspectRatio;

    setPhotoHeight(Math.min(MAX_ROW_HEIGHT, heightThatFits));
  }, []);

  useLayoutEffect(() => {
    const container = rowRef.current;

    if (!container) {
      return;
    }

    const resizeObserver = new ResizeObserver(measureRow);
    const mobileQuery = window.matchMedia(MOBILE_QUERY);

    resizeObserver.observe(container);
    mobileQuery.addEventListener("change", measureRow);
    measureRow();

    return () => {
      resizeObserver.disconnect();
      mobileQuery.removeEventListener("change", measureRow);
    };
  }, [images, measureRow]);

  return (
    <section className="statement-photo-group" aria-label={`Photographs for section ${row}`}>
      <div
        ref={rowRef}
        className="statement-photo-row"
        style={{ "--statement-photo-height": `${photoHeight}px` } as CSSProperties}
      >
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            className="statement-photo"
            aria-label={`Open photograph ${index + 1} of ${images.length}`}
            onClick={() => setLightboxIndex(index)}
          >
            <img src={src} alt="" loading="lazy" onLoad={measureRow} />
          </button>
        ))}
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={images.map((src) => ({ src }))}
        styles={{ container: { backgroundColor: "rgba(0, 0, 0, 0.96)" } }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
      />
    </section>
  );
}

export default function ArtistStatement() {
  return (
    <div className="artist-statement">
      <SiteIdentity />
      <SiteNav className="site-nav--rail" />

      <main className="artist-statement__main">
        <article>
          <h1 className="artist-statement__title">Artist Statement</h1>

          <div className="artist-statement__copy">
            <p>
              My documentary photography explores the boundaries and limits in human
              experience from a deeply embodied perspective. I see communication through
              collective flesh and bone: weak signals, contradictions, and subconscious
              reactions. I&apos;m fascinated by reversals — when things do the opposite of
              what we expect.
            </p>
            <p className="artist-statement__lines">
              <span>Bodies that should have protected, but didn&apos;t.</span>
              <span>Monsters that are gentle and polite.</span>
              <span>Warriors who lost their heads but kept fighting.</span>
            </p>
          </div>

          <PhotoRow images={photoRows[0]} row={1} />

          <div className="artist-statement__copy">
            <p>
              There are moments when boundaries become a joke. People push past their limits
              to test what is possible. People reach beyond the boundaries of their own
              bodies to do what no one has done before. People let the boundaries between
              them dissolve to work together as a team, and a smoothly functioning organism
              turns out to consist of the arms and legs of different people. Collective
              flesh.
            </p>
          </div>

          <PhotoRow images={photoRows[1]} row={2} />

          <div className="artist-statement__copy">
            <p>
              I see counterpoint in complex situations — independent melodies, each carrying
              its own meaning and developing in its own rhythm. They overlap and begin to
              sound together, creating a new meaning that none of them carries alone.
              Emergent. I try to catch that overlap moment.
            </p>
          </div>

          <PhotoRow images={photoRows[2]} row={3} />

          <div className="artist-statement__copy">
            <p>
              I take my photos not with my eyes, but with my body. My main driver for
              connecting with other people is kinesthetic empathy. I feel another
              person&apos;s muscle tension, weight, and movement, almost becoming a
              continuation of their body. I can capture the position of someone&apos;s
              fingers, and it would tell me the whole story.
            </p>
          </div>

          <PhotoRow images={photoRows[3]} row={4} />

          <div className="artist-statement__copy">
            <p>
              Years of my own dissociation caused by sexual violence were stopped by a
              near-death episode. Such an experience is expected to deepen the disconnection
              from the body, but I went in the opposite direction. I began putting the pieces
              of my body back together into a coherent self through photographing other
              people living their lives in their bodies. A hand, a shoulder, a back, a head
              disappearing beyond the frame.
            </p>
            <p className="artist-statement__lines">
              <span>Sometimes fragments tell a story that contradicts the rest of the person.</span>
              <span>Sometimes wholeness doesn&apos;t require correctness.</span>
            </p>
            <p>I give a voice to body parts that were never allowed to speak.</p>
          </div>

          <PhotoRow images={photoRows[4]} row={5} />

          <div className="artist-statement__copy">
            <p>I question the boundary between flesh and metal.</p>
            <p>
              Grounded in formal education in cybernetics, I see human-machine interaction
              as a unified complex system, where the boundaries between flesh and metal are
              no longer important. Grounded in autism, I see a pattern in which humans and
              objects are equal partners, continuing one another.
            </p>
            <p className="artist-statement__lines">
              <span>It turns out that a body doesn&apos;t always need to have the shape we&apos;re used to.</span>
              <span>Wholeness does not require correctness.</span>
            </p>
          </div>

          <PhotoRow images={photoRows[5]} row={6} />

          <div className="artist-statement__copy artist-statement__copy--final">
            <p>When you see my photos, feel them in your body.</p>
          </div>
        </article>
      </main>
    </div>
  );
}
