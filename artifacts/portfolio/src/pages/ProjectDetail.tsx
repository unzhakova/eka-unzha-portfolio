import { useParams, Link } from "wouter";

// Glob all photos from src/assets/photos/ at build time.
// Add your photos to: src/assets/photos/[slug]/your-photo.jpg
// The slug in the URL must match the folder name exactly.
const allPhotos = import.meta.glob(
  "../assets/photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true }
) as Record<string, { default: string }>;

function getPhotosForSlug(slug: string): string[] {
  return Object.entries(allPhotos)
    .filter(([path]) => {
      const segments = path.split("/");
      const photosIndex = segments.lastIndexOf("photos");
      return photosIndex !== -1 && segments[photosIndex + 1] === slug;
    })
    .map(([, mod]) => mod.default)
    .sort();
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const photos = getPhotosForSlug(slug ?? "");

  return (
    <main className="min-h-screen bg-black pb-14">
      <div className="px-4 pt-8 pb-4">
        <Link href="/" className="text-xs tracking-widest text-white/40 uppercase hover:text-white/70 transition-colors">
          ← Back
        </Link>
      </div>

      {photos.length === 0 ? (
        <div className="flex items-center justify-center py-32 px-6">
          <p className="text-white/20 text-xs tracking-widest uppercase text-center">
            Add photos to{" "}
            <code className="text-white/40">
              src/assets/photos/{slug}/
            </code>
          </p>
        </div>
      ) : (
        <div className="masonry-grid px-2">
          {photos.map((src, i) => (
            <div key={i} className="masonry-item">
              <img
                src={src}
                alt=""
                className="w-full block"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
