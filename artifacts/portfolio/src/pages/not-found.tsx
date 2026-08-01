import { Link } from "wouter";
import SiteIdentity from "@/components/SiteIdentity";

export default function NotFound() {
  return (
    <>
      <SiteIdentity />
      <main className="min-h-screen bg-[#202020] flex items-center px-[7vw]">
        <div>
          <p className="text-[clamp(2.4rem,7vw,4.6rem)] leading-[0.86] uppercase text-[#f4f7f8] font-medium">
            Nothing here
          </p>
          <Link
            href="/"
            className="mt-8 inline-block text-[0.72rem] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors"
          >
            Index
          </Link>
        </div>
      </main>
    </>
  );
}
