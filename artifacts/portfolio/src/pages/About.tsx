import { useState } from "react";
import SiteIdentity from "@/components/SiteIdentity";
import SiteNav from "@/components/nav/SiteNav";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const pubPhotos = import.meta.glob(
  "/public/photos/publications/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

const concertBackstagePhotos = import.meta.glob(
  "/public/photos/about_concerts_backstage/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

const concertOnstagePhotos = import.meta.glob(
  "/public/photos/about_concerts/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

const voiceBackstagePhotos = import.meta.glob(
  "/public/photos/about_voice_backstage/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

function toUrls(glob: Record<string, string>) {
  return Object.keys(glob)
    .map((path) => path.replace("/public", ""))
    .sort();
}

const pressImages = toUrls(pubPhotos);
const concertBackstageImages = toUrls(concertBackstagePhotos);
const concertOnstageImages = toUrls(concertOnstagePhotos);
const voiceBackstageImages = toUrls(voiceBackstagePhotos);

function PhotoSection({
  title,
  images,
  folder,
}: {
  title: string;
  images: string[];
  folder: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const slides = images.map((src) => ({ src }));

  return (
    <div className="mt-14">
      <p className="!text-[20px] md:!text-[36px] tracking-widest text-white uppercase mb-8 px-0">
        {title}
      </p>
      {images.length === 0 ? (
        <div className="flex items-center justify-center py-32">
          <p className="text-white/20 tracking-widest uppercase text-center">
            Add photos to{" "}
            <code className="text-white/40">public/photos/{folder}/</code>
          </p>
        </div>
      ) : (
        <div className="masonry-grid px-2">
          {images.map((src, i) => (
            <div
              key={i}
              className="masonry-item cursor-pointer"
              onClick={() => setLightboxIndex(i)}
            >
              <img src={src} alt="" className="w-full block" loading="lazy" />
            </div>
          ))}
        </div>
      )}

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
        styles={{ container: { backgroundColor: "rgba(0,0,0,0.95)" } }}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        render={{ buttonPrev: () => null, buttonNext: () => null, buttonClose: () => null }}
      />
    </div>
  );
}

export default function About() {
  return (
    <>
      <SiteIdentity />
      <SiteNav className="site-nav--rail" />
      <main className="min-h-screen bg-[#202020] px-[clamp(1.4rem,7vw,6rem)] pt-[clamp(7rem,18vh,12rem)]">
      {/* Only the prose is measured — the photo sections below run full width. */}
      <div className="max-w-[44rem]">
        <p className="!text-[20px] md:!text-[36px] tracking-widest text-white uppercase mb-8">About</p>
        <div className="space-y-4 text-white text-xs leading-relaxed">
          <p>
            Photos published by The Cardigans, Jungle, and THE HEALTH.
            2 seasons of The Voice (backstage).
            2 exhibitions.
          </p>
          <p>
            10 years of concert and backstage photography.
            3 years as the official photographer for the band Tesla Boy.
          </p>
          <p>
            Worked with New Balance, Park Live Festival, Yasmine Hamdan, Dima Bilan, Lena Temnikova, IOWA, Ivan Dorn, Afisha Picnic, Bosco Fresh Festival, and Alexey Yagudin.
          </p>
          {/* Moved off the retired contact page: this is positioning, not a way
              to reach her — the footer carries the contact itself. */}
          <p>
            Working out of São Paulo, shooting wherever the work is: concerts, racing
            events, TV shows, fashion events, and backstage.
          </p>
          <p>
            English and Russian. Portuguese in progress.
          </p>
        </div>
      </div>

      <PhotoSection
        title="Press"
        images={pressImages}
        folder="publications"
      />
      <PhotoSection
        title="Concert Backstage"
        images={concertBackstageImages}
        folder="about_concerts_backstage"
      />
      <PhotoSection
        title="Concert Onstage"
        images={concertOnstageImages}
        folder="about_concerts"
      />
      <PhotoSection
        title="The Voice Backstage"
        images={voiceBackstageImages}
        folder="about_voice_backstage"
      />
    </main>
    </>
  );
}
