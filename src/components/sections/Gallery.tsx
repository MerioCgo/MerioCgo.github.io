"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageModal from "@/components/ui/ImageModal";
import { galleryItems, categories } from "@/data/gallery";
import { GalleryItem } from "@/types";

export default function Gallery() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? galleryItems
        : galleryItems.filter((g) => g.category === active),
    [active]
  );

  return (
    <section id="gallery" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Gallery"
          title="A wall of everything I've made"
          description="AI art, photography, edits, sketches — and the pieces that don't fit anywhere else."
        />

        {/* Category filter */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={clsx(
                "px-5 py-2 rounded-full font-accent text-xs tracking-wide border transition-all duration-300",
                active === cat
                  ? "bg-gradient-to-r from-glow-blue to-glow-purple text-white border-transparent shadow-glow"
                  : "border-white/10 text-ink-dim hover:text-ink hover:border-white/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry layout via CSS columns */}
        <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="mb-4 w-full break-inside-avoid rounded-2xl overflow-hidden relative group block"
            >
              <img
                src={item.src}
                alt={item.title}
                style={{ height: item.height }}
                className="w-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-left">
                  <p className="font-display text-sm text-white">{item.title}</p>
                  <p className="font-accent text-[10px] text-white/70 uppercase tracking-widest">
                    {item.category}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ImageModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
