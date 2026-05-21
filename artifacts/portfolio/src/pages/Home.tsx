import { Link } from "wouter";
import { projects } from "../data/projects";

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

      <ul className="space-y-14">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group block">
              <img
                src={p.triangle}
                alt={p.title}
                className="mb-4 max-h-52 w-auto object-contain opacity-90 group-hover:opacity-60 transition-opacity"
              />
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
