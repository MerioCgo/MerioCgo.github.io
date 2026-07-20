"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { GalleryItem } from "@/types";

interface ImageModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export default function ImageModal({ item, onClose }: ImageModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-navy-deep/95 backdrop-blur-xl flex items-center justify-center p-6"
        >
          <button
            onClick={onClose}
            aria-label="Close image"
            className="absolute top-6 right-6 text-ink hover:text-glow-blue transition-colors"
          >
            <X size={28} />
          </button>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl border border-white/10"
            />
            <div className="mt-4 text-center">
              <p className="font-display text-xl text-ink">{item.title}</p>
              <p className="font-accent text-xs text-ink-dim tracking-widest uppercase mt-1">
                {item.category}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
