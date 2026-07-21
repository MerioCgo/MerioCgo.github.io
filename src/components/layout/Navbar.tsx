"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Story", href: "/story" },
  { label: "Photography", href: "/photography" },
  { label: "Football", href: "/football" },
  { label: "Dreams", href: "/dreams" },
  { label: "Music", href: "/music" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Easter egg: clicking the logo 5 times reveals the Secret Room.
  // A normal click (1-4) navigates home as usual via the Link below.
  const handleLogoClick = (e: React.MouseEvent) => {
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 5) {
      e.preventDefault();
      window.location.href = "/secret";
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <div
          className={`mx-4 md:mx-8 rounded-2xl transition-all duration-500 px-6 py-3 flex items-center justify-between ${
            scrolled ? "glass shadow-glow" : "bg-transparent"
          }`}
        >
          <Link
            href="/"
            onClick={handleLogoClick}
            className="font-display text-lg tracking-[0.2em] text-ink select-none"
            aria-label="The Akira Archive home"
          >
            AKIRA<span className="text-glow-blue">.</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative font-accent text-sm text-ink-dim hover:text-ink transition-colors duration-300"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 h-px w-0 bg-gradient-to-r from-glow-blue to-glow-purple group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          <button
            className="lg:hidden text-ink"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy-deep/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-ink"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-3xl text-ink hover:text-glow-blue transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
