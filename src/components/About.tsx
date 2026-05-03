import Image from "next/image";
import { instagramPosts } from "@/lib/instagram-data";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF5ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <p className="text-[#CA8A04] text-sm font-medium tracking-[0.25em] uppercase mb-4">
              Η Ιστορία μας
            </p>

            <h2
              className="text-[#2C1810] text-4xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Παράδοση με
              <br />
              <em className="text-[#C2622A] not-italic">μεράκι</em>
            </h2>

            <p className="text-[#7A5C4A] text-lg leading-relaxed mb-5">
              Στο γραφικό Λιθόστρωτο του Αργοστολίου, το μεζεδοπωλεῖόν μας σας
              καλωσορίζει με μια ζεστή αγκαλιά γεμάτη αυθεντικές ελληνικές
              γεύσεις.
            </p>

            <p className="text-[#7A5C4A] text-base leading-relaxed mb-5">
              Κάθε πιάτο είναι φτιαγμένο με φροντίδα και μεράκι — από την
              επτανησιακή παστιτσάδα μέχρι τα μεζεδάκια που θυμίζουν παλιές
              γειτονιές. Η Κεφαλονιά, η ιστορία της και οι ανθρώπινες στιγμές
              της ζωντανεύουν στο πιάτο.
            </p>

            <p className="text-[#7A5C4A] text-base leading-relaxed mb-8">
              «Στην καρδιά του Λιθοστρώτου, με γεύσεις που δεν έφυγαν ποτέ.»
            </p>

            <div className="flex flex-wrap gap-6 sm:gap-8 pt-4 border-t border-[#D4C4A8]">
              <div>
                <div
                  className="text-3xl font-bold text-[#C2622A]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  4.8★
                </div>
                <div className="text-sm text-[#7A5C4A]">136 κριτικές</div>
              </div>
              <div className="w-px bg-[#D4C4A8]" />
              <div>
                <div
                  className="text-3xl font-bold text-[#C2622A]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  100%
                </div>
                <div className="text-sm text-[#7A5C4A]">Σπιτική κουζίνα</div>
              </div>
              <div className="w-px bg-[#D4C4A8]" />
              <div>
                <div
                  className="text-3xl font-bold text-[#C2622A]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  🧿
                </div>
                <div className="text-sm text-[#7A5C4A]">Με μεράκι</div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={instagramPosts[6].url}
                alt="Λιθόστρωτο Αργοστόλι παλιό"
                fill
                className="object-cover"

              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#C2622A] text-white p-5 rounded-2xl shadow-xl max-w-[200px]">
              <p
                className="text-sm font-semibold leading-snug italic"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                &ldquo;Old vibes at Lithostroto&rdquo;
              </p>
              <p className="text-xs mt-1 text-white/70">@the_meraklides</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
