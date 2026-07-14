import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center gap-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
        <circle
          cx="36"
          cy="36"
          r="28"
          stroke="var(--color-ink-line)"
          strokeWidth="2"
        />
        <motion.circle
          cx="36"
          cy="36"
          r="28"
          stroke="var(--color-mint)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="60 120"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          style={{ originX: "36px", originY: "36px" }}
        />
        <circle cx="36" cy="36" r="4" fill="var(--color-amber)" />
      </svg>
      <p className="font-mono text-xs tracking-[0.25em] uppercase text-sage">
        compiling portfolio<span className="animate-pulse">_</span>
      </p>
    </motion.div>
  );
}
