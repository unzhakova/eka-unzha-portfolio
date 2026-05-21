import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 h-14 bg-black border-t border-white/10 flex items-center px-6">
      <div className="w-full flex items-center justify-between">
        <Link href="/" className="text-sm tracking-widest text-white uppercase hover:text-white/60 transition-colors">
          Eka Unzha
        </Link>
        <nav className="flex items-center gap-8">
          <Link href="/about" className="text-sm tracking-widest text-white/70 uppercase hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-sm tracking-widest text-white/70 uppercase hover:text-white transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
