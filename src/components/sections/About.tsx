"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Tentang Aku"
          title="Sedikit tentang orang di balik rumah ini"
        />

        <GlassCard className="p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-40 h-40 md:w-48 md:h-48 shrink-0 rounded-full bg-gradient-to-br from-glow-blue/30 to-glow-purple/30 border border-white/10 flex items-center justify-center overflow-hidden"
          >
            {/* Tempat foto */}
            <span className="font-display text-4xl text-ink-dim">A.</span>
          </motion.div>

          <div>
            <p className="body-text text-lg leading-relaxed">
              Aku Merio Akira — seorang desainer (aminin aja), developer (aminin aja), dan orang yang suka
              mengoleksi hal-hal kecil yang punya cerita. Website ini bukan CV
              atau tempat buat kelihatan paling keren. Anggap aja ini rumah kecilku
              di internet, tempat aku menyimpan karya, ide, proyek yang dikerjakan
              sampai larut malam, lagu-lagu yang lagi sering diputar, dan mimpi-mimpi
              yang masih aku kejar.
            </p>
            <p className="body-text text-lg leading-relaxed mt-4">
              Jadi, selamat datang. Lihat-lihat aja dulu, siapa tahu betah.
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}