import { Link } from "wouter";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-black pb-20">
      <div className="px-6 pt-16 pb-2">
        <h1 className="text-sm tracking-widest text-white uppercase mb-8">
          EKA UNZHA
        </h1>
        <div className="space-y-4 text-white/50 text-xs leading-relaxed max-w-xs">
          <p>I build visual narratives rooted in photojournalism.</p>
          <p>
            I see beauty in the way people experience reality through themselves
            — through effort, chaos, contradiction, and emotions. The layers of
            a moment that a casual viewer might miss.
          </p>
          <p>Observing the unseen.</p>
          <p className="text-white/25 italic">— Ekaterina Unzhakova</p>
        </div>
      </div>

      <ul>
        {projects.map((p, i) => {
          const triangleRight = i % 2 === 0;

          const textBlock = (
            <div className="flex-1 flex flex-col justify-center px-5 py-2">
              <p className="text-white text-xs tracking-widest mb-1">
                {p.number}
              </p>
              <h2 className="text-white text-sm tracking-widest uppercase leading-tight mb-4">
                {p.title}
              </h2>
              <p className="text-white/40 text-xs leading-relaxed mb-2">
                {p.description}
              </p>
              <p className="text-white/25 text-xs tracking-widest uppercase">
                {p.meta}
              </p>
            </div>
          );

          const triangleImg = (
            <img
              src={p.triangle}
              alt={p.title}
              className="w-[62%] object-contain self-stretch"
            />
          );

          return (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex items-stretch"
              >
                {triangleRight ? (
                  <>
                    {textBlock}
                    {triangleImg}
                  </>
                ) : (
                  <>
                    {triangleImg}
                    {textBlock}
                  </>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
