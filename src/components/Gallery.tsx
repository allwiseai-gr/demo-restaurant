import Image from "next/image";
import { instagramPosts } from "@/lib/instagram-data";

export default function Gallery() {
  // Curated 9 posts for clean 3×3 grid — food, atmosphere, location
  const curated = [0, 2, 4, 5, 7, 9, 12, 13, 14];
  const galleryPosts = curated.map((i) => instagramPosts[i]);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FAF5ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-[#CA8A04] text-sm font-medium tracking-[0.25em] uppercase mb-4">
            Στιγμές
          </p>
          <h2
            className="text-[#2C1810] text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Γεύσεις &amp; Ατμόσφαιρα
          </h2>
          <p className="mt-4 text-[#7A5C4A] text-base max-w-xl mx-auto">
            Στιγμές που μοιάζουν να έχουν σταματήσει στον χρόνο — μνήμες που
            ταξιδεύουν με κάθε κύμα.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryPosts.map((post, i) => (
            <div
              key={post.url}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              style={{ aspectRatio: "1/1" }}
            >
              <Image
                src={post.url}
                alt={post.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"

              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium leading-snug">
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/the_meraklides/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#C2622A] text-[#C2622A] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#C2622A] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            @the_meraklides στο Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
