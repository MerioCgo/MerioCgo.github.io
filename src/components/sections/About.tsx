"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Tentang Aku"
          title="Sedikit tentang orang di balik rumah ini"
        />

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(16px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            {/* Ambient glow behind the frame, part of the archive's signature motif */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-glow-blue/20 to-glow-purple/20 blur-2xl"
            />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative glass rounded-[2rem] p-3"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden border border-white/10"
              >
                <img
                  src="/images/about/akira-profile.jpg"
                  alt="Akira"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/30 via-transparent to-transparent" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
