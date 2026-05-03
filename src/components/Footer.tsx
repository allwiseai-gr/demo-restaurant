import { MapPin, Phone, Star } from "lucide-react";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#1A0E08] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Οι Μερακλήδες
            </h3>
            <p className="text-[#CA8A04] text-xs tracking-[0.2em] uppercase mb-4">
              μεζεδοπωλεῖον · ταβέρνα
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Απλότητα, μεράκι, μνήμη.
              <br />
              Γεύσεις που δεν χάνονται στον χρόνο.
            </p>

            <div className="flex items-center gap-1 mt-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-[#CA8A04] text-[#CA8A04]" />
              ))}
              <span className="text-white/60 text-xs ml-2">4.8 · 136 κριτικές Google</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#CA8A04] mb-5">
              Επικοινωνία
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://maps.google.com/?q=Andrizeneli+281,+Argostoli+28100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors duration-200 cursor-pointer group"
                >
                  <MapPin size={16} className="text-[#C2622A] mt-0.5 shrink-0" />
                  <span className="text-sm">
                    Ανδριτσένη 281
                    <br />
                    28100 Αργοστόλι, Κεφαλονιά
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+302671080002"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <Phone size={16} className="text-[#C2622A] shrink-0" />
                  <span className="text-sm">26710 800002</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/the_meraklides/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <span className="text-[#C2622A] shrink-0"><InstagramIcon size={16} /></span>
                  <span className="text-sm">@the_meraklides</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#CA8A04] mb-5">
              Ώρες Λειτουργίας
            </h4>
            <div className="space-y-2 text-sm text-white/70">
              <div className="flex justify-between">
                <span>Τρίτη – Κυριακή</span>
                <span className="text-white">12:00 – 00:00</span>
              </div>
              <div className="flex justify-between">
                <span>Δευτέρα</span>
                <span className="text-[#C2622A]">Κλειστά</span>
              </div>
              <p className="text-white/40 text-xs mt-4 italic">
                * Ώρες ενδέχεται να αλλάξουν το καλοκαίρι
              </p>
            </div>

            <a
              href="#booking"
              className="inline-block mt-6 bg-[#C2622A] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#A84E1E] transition-colors duration-200 cursor-pointer"
            >
              Κλείσε Τραπέζι
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs text-center md:text-left">
            © 2026 Οι Μερακλήδες · Αργοστόλι, Κεφαλονιά
          </p>
          <p className="text-white/20 text-xs text-center italic">
            Demo website — not officially affiliated with the business
          </p>
        </div>
      </div>
    </footer>
  );
}
