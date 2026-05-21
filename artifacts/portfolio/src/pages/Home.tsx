import { Link } from "wouter";

const projects = [
  {
    number: "01/",
    title: "LANY SHOW",
    description:
      "A documentary sequence on the collective hunger for connection, where the spiritual intensity meets the raw truth of sweat and flesh.",
    meta: "Sao Paulo, Brazil | 2026",
    slug: "20260311_lany",
  },
  {
    number: "02/",
    title: "THE VOICE",
    description:
      "Observing the unseen stakes and human vulnerability behind the television gloss. A documentary sequence on how people process extreme pressure in the shadows of an industrial set.",
    meta: "2 seasons | 2016–2017",
    slug: "20171230_thevoice",
  },
  {
    number: "03/",
    title: "FASHION WEEK",
    description:
      "The absolute contrast between a 15-minute glossy illusion and the brutal mechanics required to build it. Observing the unseen exhaustion and chaos of the fashion industry.",
    meta: "10 seasons | 2013–2017",
    slug: "20170312_MBFW",
  },
  {
    number: "04/",
    title: "ART JAM",
    description:
      "The complete collapse of boundaries between creator and observer. A visual study of extreme intimacy and shifted sensory perception within a chaotic, collective creative process.",
    meta: "Bangkok, Thailand | 2025",
    slug: "20250406_lukso",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black pb-20 px-6 pt-16 max-w-2xl">
      <h1 className="text-sm tracking-widest text-white uppercase mb-10">
        EKA UNZHA
      </h1>

      <div className="mb-16 space-y-4 text-white/60 text-sm leading-relaxed max-w-md">
        <p>I build visual narratives rooted in photojournalism.</p>
        <p>
          I see beauty in the way people experience reality through themselves —
          through effort, chaos, contradiction, and emotions. The layers of a
          moment that a casual viewer might miss.
        </p>
        <p>Observing the unseen.</p>
        <p className="text-white/30 italic">— Ekaterina Unzhakova</p>
      </div>

      <ul className="space-y-10">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group block">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-white/20 text-xs tracking-widest">
                  {p.number}
                </span>
                <span className="text-white text-sm tracking-widest uppercase group-hover:text-white/60 transition-colors">
                  {p.title}
                </span>
              </div>
              <p className="text-white/40 text-xs leading-relaxed mb-1 max-w-sm">
                {p.description}
              </p>
              <p className="text-white/20 text-xs tracking-widest uppercase">
                {p.meta}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
