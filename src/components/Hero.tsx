import Image from "next/image";
import { instagramPosts } from "@/lib/instagram-data";

export default function Hero() {
  const heroImg = instagramPosts[2].url;

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <Image
        src={heroImg}
        alt="Οι Μερακλήδες — Μεζεδοπωλείο Αργοστόλι"
        fill
        priority
        className="object-cover"

      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
        <p className="text-[#CA8A04] text-xs sm:text-sm font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
          Λιθόστρωτο · Αργοστόλι · Κεφαλονιά
        </p>

        <h1
          className="text-white text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-3 sm:mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Οι Μερακλήδες
        </h1>

        <p className="text-white/80 text-base sm:text-lg md:text-xl italic tracking-wide mb-2">
          μεζεδοπωλεῖον — ταβέρνα
        </p>

        <p className="text-white/70 text-sm sm:text-base mb-8 sm:mb-10 max-w-lg mx-auto leading-relaxed">
          Απλότητα, μεράκι, μνήμη.
          <br />
          Γεύσεις που δεν χάνονται στον χρόνο.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a
            href="#booking"
            className="bg-[#C2622A] text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-base font-semibold hover:bg-[#A84E1E] transition-colors duration-200 cursor-pointer shadow-lg"
          >
            Κλείσε Τραπέζι
          </a>
          <a
            href="#menu"
            className="border-2 border-white/70 text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-base font-semibold hover:bg-white/10 transition-colors duration-200 cursor-pointer"
          >
            Δες το Μενού
          </a>
        </div>
      </div>

    </section>
  );
}
