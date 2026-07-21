"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Palette,
  BookOpen,
  Camera,
  Shirt,
  Moon,
  Music,
  ArrowUpRight,
  LucideIcon,
} from "lucide-react";

interface HubItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const items: HubItem[] = [
  {
    icon: User,
    title: "About",
    description: "A little about the person behind this archive.",
    href: "/about",
  },
  {
    icon: Palette,
    title: "Projects",
    description: "Things built from midnight notes into something real.",
    href: "/projects",
  },
  {
    icon: BookOpen,
    title: "Story",
    description: "Comics, cerpen, and dongeng — read like a webtoon.",
    href: "/story",
  },
  {
    icon: Camera,
    title: "Photography",
    description: "AI art, photography, edits, and sketches.",
    href: "/photography",
  },
  {
    icon: Shirt,
    title: "Football",
    description: "My dream lineup, and the squad I'd pick every time.",
    href: "/football",
  },
  {
    icon: Moon,
    title: "Dreams",
    description: "The bucket list — some checked off, some still waiting.",
    href: "/dreams",
  },
  {
    icon: Music,
    title: "Music",
    description: "The soundtrack behind all of this.",
    href: "/music",
  },
];

export default function ArchiveGrid() {
  return (
    <section id="archive-grid" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center max-w-xl mx-auto"
        >
          <span className="eyebrow">Archive Hub</span>
          <h2 className="heading-lg mt-3">Where do you want to start?</h2>
          <p className="body-text mt-4">
            Every part of this archive lives here — pick a room to step into.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Link
                href={item.href}
                className="group relative flex flex-col h-full glass glass-hover rounded-3xl p-8 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-glow-blue to-glow-purple flex items-center justify-center mb-6 shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                >
                  <item.icon size={24} className="text-white" strokeWidth={1.8} />
                </div>

                <h3 className="font-display text-xl text-ink mb-2">{item.title}</h3>
                <p className="body-text text-sm flex-1">{item.description}</p>

                <span className="inline-flex items-center gap-1.5 mt-6 font-accent text-xs tracking-wide text-ink-dim group-hover:text-glow-blue transition-colors duration-300">
                  Enter
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
