"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/siteConfig";

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: "easeOut" } }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030817]"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-16 w-20 items-center justify-center rounded-2xl border border-cyan-400/45 bg-[#07152B] shadow-[0_0_45px_-8px_rgba(0,229,255,0.65)]">
              <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-gradient-cyan">
                {siteConfig.brandInitials}
              </span>
            </div>
            <div className="h-0.5 w-32 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
