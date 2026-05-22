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
  return (
    <div className="mt-14">
      <p className="text-[20px] md:text-[30px] tracking-widest text-white uppercase mb-8 px-0">
        {title}
      </p>
      {images.length === 0 ? (
        <div className="flex items-center justify-center py-32">
          <p className="text-white/20 text-xs tracking-widest uppercase text-center">
            Add photos to{" "}
            <code className="text-white/40">public/photos/{folder}/</code>
          </p>
        </div>
      ) : (
        <div className="masonry-grid px-2">
          {images.map((src, i) => (
            <div key={i} className="masonry-item">
              <img src={src} alt="" className="w-full block" loading="lazy" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function About() {
  return (
    <main className="min-h-screen bg-black pb-14 px-6 pt-16 max-w-2xl mx-auto">
      <div className="max-w-xl">
        <p className="text-[20px] md:text-[30px] tracking-widest text-white uppercase mb-8">About</p>
        <div className="space-y-4 text-white text-xs leading-relaxed max-w-xs">
          <p>
            All photographs taken personally, without a team. Credits include
            Mercedes-Benz Fashion Week Moscow (10 seasons, 2013–2017), The Voice
            Russia (2 seasons, 2016–2017), LANY (São Paulo, 2026), and Art Jam
            (Bangkok, 2025).
          </p>
          <p>
            Over 12 years of documentary and fashion photography. Collaborators
            include Ekaterina Unzhakova and the artists, performers, and subjects
            who allowed an honest lens into their world.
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
  );
}
