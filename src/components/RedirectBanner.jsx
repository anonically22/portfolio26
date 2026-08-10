import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * RedirectBanner — Construction notice bar.
 *
 * To take the site live: flip SHOW_BANNER to false.
 * That is the only change needed — do NOT flip it until explicitly ready.
 */
export const SHOW_BANNER = true;

export default function RedirectBanner() {
  if (!SHOW_BANNER) return null;

  return (
    <AnimatePresence>
      {SHOW_BANNER && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-full bg-neutral-900 text-neutral-300 py-2.5 px-4 text-center flex items-center justify-center gap-2.5"
          style={{ fontSize: '12px', letterSpacing: '0.02em' }}
        >
          {/* Amber pulse dot */}
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0"
            aria-hidden="true"
          />

          <span>This site is under construction — visit my current portfolio at</span>

          <a
            href="https://anirbaan-sarkar-2025.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-white underline underline-offset-2 hover:text-neutral-300 transition-colors duration-200"
          >
            anirbaan-sarkar-2025.vercel.app ↗
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
