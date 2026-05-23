import { useState } from "react";
import { useParams } from "wouter";
import { projects } from "../data/projects";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const allPhotos = import.meta.glob(
  "/public/photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

function getPhotosForSlug(slug: string): string[] {
  return Object.keys(allPhotos)
    .filter((path) => {
      const parts = path.split("/").filter(Boolean);
      return parts.length === 4 && parts[2] === slug;
    })
    .map((path) => path.replace("/public", ""))
    .sort();
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const photos = getPhotosForSlug(slug ?? "");
  const project = projects.find((p) => p.slug === slug);

  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const slides = photos.map((src) => ({ src }));

  return (
    <main className="min-h-screen bg-black pb-14 max-w-2xl mx-auto">
      <div className="px-6 pt-8 pb-8">
        {project && (
          <div className="mt-8 max-w-md">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-white text-[20px] md:text-[30px] tracking-widest">
                {project.number}
              </span>
              <h1 className="text-[20px] md:text-[30px] tracking-widest text-white uppercase">
                {project.title}
              </h1>
            </div>
            <p className="text-white text-xs leading-relaxed mb-2">
              {project.description}
            </p>
            <p className="text-white text-xs tracking-widest uppercase">
              {project.meta}
            </p>
          </div>
        )}
      </div>

      {photos.length === 0 ? (
        <div className="flex items-center justify-center py-32 px-6">
          <p className="text-white/20 text-xs tracking-widest uppercase text-center">
            Add photos to{" "}
            <code className="text-white/40">public/photos/{slug}/</code>
          </p>
        </div>
      ) : (
        <div className="masonry-grid-3 px-2">
          {photos.map((src, i) => (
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
    </main>
  );
}
