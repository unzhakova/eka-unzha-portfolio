import { useParams, Link } from "wouter";

// Photos live in public/photos/[slug]/ and are served at /photos/[slug]/filename.jpg
const allPhotos = import.meta.glob(
  "/public/photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

function getPhotosForSlug(slug: string): string[] {
  // key: "/public/photos/20260311_lany/photo.jpg"
  // URL: "/photos/20260311_lany/photo.jpg" (strip "/public")
  return Object.keys(allPhotos)
    .filter((path) => {
      const parts = path.split("/").filter(Boolean);
      // parts: ["public", "photos", slug, filename]
      return parts.length === 4 && parts[2] === slug;
    })
    .map((path) => path.replace("/public", ""))
    .sort();
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const photos = getPhotosForSlug(slug ?? "");

  return (
    <main className="min-h-screen bg-black pb-14">
      <div className="px-4 pt-8 pb-4">
        <Link
          href="/"
          className="text-xs tracking-widest text-white/40 uppercase hover:text-white/70 transition-colors"
        >
          ← Back
        </Link>
      </div>

      {photos.length === 0 ? (
        <div className="flex items-center justify-center py-32 px-6">
          <p className="text-white/20 text-xs tracking-widest uppercase text-center">
            Add photos to{" "}
            <code className="text-white/40">public/photos/{slug}/</code>
          </p>
        </div>
      ) : (
        <div className="masonry-grid px-2">
          {photos.map((src, i) => (
            <div key={i} className="masonry-item">
              <img src={src} alt="" className="w-full block" loading="lazy" />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
