export default function Contact() {
  return (
    <main className="min-h-screen bg-black pb-14 px-6 pt-16 max-w-2xl mx-auto">
      <div className="max-w-xl">
        <p className="!text-[20px] md:!text-[36px] tracking-widest text-white uppercase mb-8">Contact</p>
        <p className="text-white/80 text-sm leading-relaxed">
          Based in São Paulo, Brazil.<br />
          Available for concerts, racing events, TV shows, fashion events, and backstage photography.
        </p>
        <p className="text-white/80 text-sm leading-relaxed mt-6">
          Email: <a href="mailto:katerina.unzhakova@gmail.com" className="underline hover:text-white">katerina.unzhakova@gmail.com</a><br />
          Instagram: <a href="https://instagram.com/k_unzhakova" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">@k_unzhakova</a>
        </p>
        <p className="text-white/80 text-sm leading-relaxed mt-6">
          Languages: English and Russian. Portuguese in progress.
        </p>
      </div>
    </main>
  );
}
