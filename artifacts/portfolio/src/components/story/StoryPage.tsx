import { type CSSProperties, useState } from "react";
import { Link, useRoute } from "wouter";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import SiteNav from "@/components/nav/SiteNav";
import SiteIdentity from "@/components/SiteIdentity";
import { categoryBySlug, nextStory, storyBySlug } from "@/data/site";
import "./story.css";

export type Ratio = "landscape" | "portrait" | "banner" | "panorama";

export type StoryBlock =
  // Ratio is optional here, as it is on the single blocks: a row of photos that
  // mixes orientations reads better at their own proportions than cropped to a
  // shared one.
  | { kind: "row"; cols: 2 | 3 | 4 | 5; ratio?: Ratio; photos: string[] }
  | { kind: "single"; size: "xs" | "sm" | "md" | "lg"; ratio?: Ratio; photo: string }
  | { kind: "full"; ratio?: Ratio; photo: string }
  | { kind: "masonry"; cols: 2 | 3 | 4; photos: string[] }
  /** A row that mixes orientations: every photo keeps its own proportions and
   *  they all come out the same height, together filling the row. */
  | { kind: "strip"; photos: { file: string; ratio: Ratio }[] }
  /** Set `reverse` when the wide photo leads and the tall one follows it. */
  | { kind: "mixed"; reverse?: boolean; photos: [string, string] }
  | { kind: "aside"; photo: string; ratio?: Ratio; text: string[] }
  | {
      kind: "cover";
      height: "screen" | "tall" | "giant";
      image: string;
      copy?: string[];
      label?: string;
    }
  | { kind: "copy"; text: string[]; final?: boolean }
  | { kind: "quote"; lines: string[] };

interface StoryPageProps {
  title: string;
  meta: string;
  /** Directory under /photos that holds this story's images. */
  base: string;
  heroImage?: string;
  /** Pure white body text instead of the default off-white. */
  bright?: boolean;
  blocks: StoryBlock[];
}

function ratioClass(ratio?: Ratio) {
  return ratio ? `story-ratio-${ratio}` : "";
}

/** Width over height for each named ratio, as numbers the strip can divide by. */
const ratioSides: Record<Ratio, [number, number]> = {
  landscape: [3, 2],
  portrait: [2, 3],
  banner: [2, 1],
  panorama: [3, 1],
};

/** Each photo in a strip grows in proportion to its width-to-height ratio from a
 *  zero basis, so the row's width is shared out exactly and every photo ends up
 *  the same height. */
function stripStyle(ratio: Ratio): CSSProperties {
  const [width, height] = ratioSides[ratio];
  return { aspectRatio: `${width} / ${height}`, flexGrow: width / height };
}

/** Every clickable photo, in document order — the lightbox slide order.
 *  Cover backgrounds are decorative and stay out of it. */
function collectPhotos(blocks: StoryBlock[]): string[] {
  return blocks.flatMap((block) => {
    switch (block.kind) {
      case "row":
      case "mixed":
      case "masonry":
        return block.photos;
      case "strip":
        return block.photos.map((item) => item.file);
      case "single":
      case "full":
      case "aside":
        return [block.photo];
      default:
        return [];
    }
  });
}

export default function StoryPage({
  title,
  meta,
  base,
  heroImage,
  bright,
  blocks,
}: StoryPageProps) {
  const [openAt, setOpenAt] = useState(-1);
  // Taken from the route rather than a prop so the four story pages stay pure
  // block lists — the navigation is the site's concern, not theirs.
  const [, params] = useRoute("/stories/:slug");
  const story = params?.slug ? storyBySlug(params.slug) : undefined;
  const parent = story ? categoryBySlug(story.category) : undefined;
  const following = story ? nextStory(story) : undefined;

  const url = (file: string) => `/photos/${base}/${file}`;
  const photos = collectPhotos(blocks);
  const indexOf = (file: string) => photos.indexOf(file);

  const photo = (file: string, key?: string | number, style?: CSSProperties) => (
    <img
      key={key ?? file}
      className="story-photo"
      src={url(file)}
      alt=""
      loading="lazy"
      style={style}
      onClick={() => setOpenAt(indexOf(file))}
    />
  );

  return (
    <div className={bright ? "story story--bright" : "story"}>
      <SiteIdentity />
      <SiteNav current={story?.category} className="site-nav--rail" />

      <section
        className="story-hero"
        aria-label={title}
        style={heroImage ? { backgroundImage: `url(${url(heroImage)})` } : undefined}
      >
        {heroImage && <div className="story-hero__shade" />}
        <div className="story-hero__content">
          <h1 className="story-hero__title">{title}</h1>
          <p className="story-hero__meta">{meta}</p>
        </div>
      </section>

      {blocks.map((block, i) => {
        switch (block.kind) {
          case "row":
            return (
              <section
                key={i}
                className={`story-row story-row--${
                  { 2: "two", 3: "three", 4: "four", 5: "five" }[block.cols]
                } ${ratioClass(block.ratio)}`}
              >
                {block.photos.map((file) => photo(file))}
              </section>
            );

          case "masonry":
            return (
              <section
                key={i}
                className={`story-masonry story-masonry--${
                  { 2: "two", 3: "three", 4: "four" }[block.cols]
                }`}
              >
                {block.photos.map((file) => photo(file))}
              </section>
            );

          case "strip":
            return (
              <section key={i} className="story-strip">
                {block.photos.map((item, j) => photo(item.file, j, stripStyle(item.ratio)))}
              </section>
            );

          case "mixed":
            return (
              <section
                key={i}
                className={block.reverse ? "story-mixed story-mixed--reverse" : "story-mixed"}
              >
                {block.photos.map((file) => photo(file))}
              </section>
            );

          case "single":
            return (
              <section
                key={i}
                className={`story-single story-single--${block.size} ${ratioClass(block.ratio)}`}
              >
                {photo(block.photo)}
              </section>
            );

          case "full":
            return (
              <section key={i} className={`story-full ${ratioClass(block.ratio)}`}>
                {photo(block.photo)}
              </section>
            );

          case "aside":
            return (
              <section key={i} className={`story-aside ${ratioClass(block.ratio)}`}>
                {photo(block.photo)}
                <div className="story-aside__copy">
                  {block.text.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              </section>
            );

          case "cover":
            return (
              <section
                key={i}
                className={`story-cover story-cover--${block.height}`}
                aria-label={block.label}
                style={{ backgroundImage: `url(${url(block.image)})` }}
              >
                {block.copy && (
                  <>
                    <div className="story-cover__shade" />
                    <div className="story-cover__copy">
                      {block.copy.map((line, j) => (
                        <p key={j}>{line}</p>
                      ))}
                    </div>
                  </>
                )}
              </section>
            );

          case "copy":
            return (
              <section
                key={i}
                className={block.final ? "story-copy story-copy--final" : "story-copy"}
              >
                {block.text.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </section>
            );

          case "quote":
            return (
              <section key={i} className="story-quote">
                <blockquote>
                  <span className="story-quote__mark">&ldquo;</span>
                  <p>
                    {block.lines.map((line, j) => (
                      <span key={j}>
                        {line}
                        {j < block.lines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </blockquote>
              </section>
            );
        }
      })}

      {/* The only decision point at the end of a story: carry on inside this
          category, or step back up to it when the sequence runs out. */}
      {parent && (
        <nav className="story-next" aria-label="Continue">
          {following ? (
            <>
              <Link href={`/stories/${following.slug}`} className="story-next__forward">
                <span className="story-next__label">Next</span>
                <span className="story-next__title">{following.title}</span>
              </Link>
              <Link href={`/${parent.slug}`} className="story-next__up">
                All {parent.label}
              </Link>
            </>
          ) : (
            <Link href={`/${parent.slug}`} className="story-next__forward">
              <span className="story-next__label">End of sequence</span>
              <span className="story-next__title">{parent.label}</span>
            </Link>
          )}
        </nav>
      )}

      <Lightbox
        open={openAt >= 0}
        index={openAt}
        close={() => setOpenAt(-1)}
        slides={photos.map((file) => ({ src: url(file) }))}
        styles={{ container: { backgroundColor: "rgba(0,0,0,0.95)" } }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        render={{ buttonPrev: () => null, buttonNext: () => null, buttonClose: () => null }}
      />
    </div>
  );
}
