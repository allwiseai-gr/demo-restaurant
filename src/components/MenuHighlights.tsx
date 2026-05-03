import { menuItems } from "@/lib/instagram-data";

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#EDE0CC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-[#CA8A04] text-sm font-medium tracking-[0.25em] uppercase mb-4">
            Επιλογές μας
          </p>
          <h2
            className="text-[#2C1810] text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Γεύσεις που μιλούν
            <br />
            <em className="text-[#C2622A] not-italic">ελληνικά</em>
          </h2>
          <p className="mt-4 text-[#7A5C4A] text-base max-w-xl mx-auto">
            Η επτανησιακή κουζίνα, με τη βαθιά της ιστορία, σας ταξιδεύει σε
            εμπειρίες γεμάτες γεύση.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="group bg-[#FAF5ED] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-default"
            >
              <div className="p-5 pt-5">
                <div className="mb-3">
                  <span className="bg-[#C2622A] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <h3
                  className="text-[#2C1810] text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.name}
                </h3>
                <p className="text-[#7A5C4A] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-[#7A5C4A] text-sm italic">
          Το πλήρες μενού είναι διαθέσιμο στο εστιατόριο · Εποχιακές αλλαγές
          κατά τη διάρκεια του καλοκαιριού
        </p>
      </div>
    </section>
  );
}
