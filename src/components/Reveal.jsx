import { motion } from "framer-motion";

/**
 * Reveal — fades + lifts children into view once, the first time
 * they cross the viewport. Wraps framer-motion's viewport detection
 * so every section can animate in with one consistent feel.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.6,
  className = "",
  as = "div",
  once = true,
}) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
