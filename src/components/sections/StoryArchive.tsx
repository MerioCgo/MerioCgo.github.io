"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StoryReader from "@/components/ui/StoryReader";
import { stories } from "@/data/stories";
import { Story } from "@/types";

export default function StoryArchive() {
  const [active, setActive] = useState<Story | null>(null);

  return (
    <section id="stories" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Story Archive"
          title="Komik, cerpen, dan dongeng dari kepala ini"
          description="Cerita-cerita pendek yang lahir di sela-sela proyek lain. Dibaca dengan scroll ke bawah, seperti webtoon — bukan bolak-balik halaman."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={story.cover}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-accent tracking-wide glass text-ink">
                  {story.genre}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl text-ink mb-2">
                  {story.title}
                </h3>
                <p className="body-text text-sm mb-6 flex-1">
                  {story.synopsis}
                </p>
                <p className="font-accent text-[11px] text-ink-faint tracking-widest uppercase mb-4">
                  {story.readingTime}
                </p>

                <motion.button
                  onClick={() => setActive(story)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-accent text-xs tracking-wide bg-white/[0.06] border border-white/10 text-ink hover:bg-white/[0.1] transition-colors duration-300"
                >
                  <BookOpen size={14} />
                  Read Story
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <StoryReader story={active} onClose={() => setActive(null)} />
    </section>
  );
}
