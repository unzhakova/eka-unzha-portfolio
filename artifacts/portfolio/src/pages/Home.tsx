import { Link } from "wouter";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-black pb-20 mb-20 max-w-2xl mx-auto !overflow-hidden">
      <div className="px-6 pt-16 pb-16 mb-20">
        <h1 className="!text-[20px] md:!text-[36px] tracking-widest text-white uppercase mb-8">
          EKA UNZHA
        </h1>
        <div className="space-y-4 text-white leading-relaxed max-w-xs">
          <p>I build visual narratives rooted in photojournalism.</p>
          <p>
            I see beauty in the way people experience reality through themselves
            — through effort, chaos, contradiction, and emotions. The layers of
            a moment that a casual viewer might miss.
          </p>
          <p>Observing the unseen.</p>
          <p>— Ekaterina Unzhakova</p>
        </div>
      </div>

      <ul
        className="space-y-12 md:space-y-0 ml-4 mr-4 mb-4 md:mb-0">
        {projects.map((p, i) => {
          const triangleRight = p.triangleRight ?? false;

          const textBlock = (
            <div className="flex-1 flex flex-col justify-center px-0 md:px-2 py-5">
              <Link
                href={`/projects/${p.slug}`}
                className="hover:opacity-60 transition-opacity"
              >
                <p className="text-white !text-[20px] md:!text-[36px] tracking-widest leading-tight mb-0">
                  {p.number}
                </p>
                <h2 className="text-white !text-[20px] md:!text-[36px] tracking-widest uppercase leading-tight mb-3">
                  {p.title}
                </h2>
              </Link>
              <p className="text-white !text-[12px] md:text-[14px] leading-relaxed mb-3 mt-1">
                {p.description}
              </p>
              <p className="project text-white !text-[9px] md:!text-[10px] tracking-widest uppercase opacity-70">
                {p.meta}
              </p>
            </div>
          );

          const triangleImg = (
            <Link
              href={`/projects/${p.slug}`}
              className={`triangle-cell${!triangleRight ? " triangle-left" : ""} hover:opacity-60 transition-opacity`}
              style={{
                "--t-size": p.triangleSize ?? "55%",
                "--t-size-md": p.triangleSizeMd ?? p.triangleSize ?? "55%",
                "--t-bleed": p.triangleBleed ?? "0px",
                "--t-bleed-md": p.triangleBleedMd ?? p.triangleBleed ?? "0px",
              } as React.CSSProperties}
            >
              <img
                src={p.triangle}
                alt={p.title}
              />
            </Link>
          );

          return (
            <li key={p.slug} className="flex items-center">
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
            </li>
          );
        })}
      </ul>
    </main>
  );
}
