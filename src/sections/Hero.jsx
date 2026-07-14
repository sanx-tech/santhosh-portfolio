import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { FiArrowDown, FiDownload, FiEye, FiGithub, FiLinkedin } from "react-icons/fi";
import SignalGlow from "../components/SignalGlow";
import { heroCopy, focusAreas } from "../utils/data";
import { siteConfig } from "../utils/siteConfig";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <SignalGlow />
      <div className="grain absolute inset-0 -z-10" />

      <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow inline-flex items-center gap-2 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse-slow" />
            {heroCopy.eyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] text-fog max-w-xl"
          >
            {heroCopy.headline}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2"
          >
            {focusAreas.map((area, i) => (
              <span key={area} className="flex items-center gap-3">
                <span className="font-mono text-sm sm:text-base text-mint">{area}</span>
                {i < focusAreas.length - 1 && <span className="w-1 h-1 rounded-full bg-moss" />}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-sage text-base md:text-lg leading-relaxed max-w-lg"
          >
            {heroCopy.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ScrollLink
              to="projects"
              smooth
              duration={500}
              offset={-80}
              className="cursor-pointer px-6 py-3 rounded-xl bg-mint text-ink font-medium text-sm hover:shadow-[0_0_28px_rgba(79,255,176,0.5)] transition-shadow duration-300"
            >
              View Projects
            </ScrollLink>
            <a
              href={siteConfig.resumeFile}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover text-fog font-medium text-sm"
            >
              <FiEye size={15} /> View Resume
            </a>
            <a
              href={siteConfig.resumeFile}
              download
              aria-label="Download resume"
              className="flex items-center justify-center w-11 h-11 rounded-xl glass glass-hover text-sage hover:text-mint"
            >
              <FiDownload size={16} />
            </a>
            <div className="flex items-center gap-2 ml-1">
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-xl glass glass-hover flex items-center justify-center text-sage hover:text-mint"
              >
                <FiGithub size={17} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl glass glass-hover flex items-center justify-center text-sage hover:text-mint"
              >
                <FiLinkedin size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:flex justify-center"
        >
          <HeroDiagram />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-moss">scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <FiArrowDown className="text-moss" size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

/** A small animated circuit-board glyph — the hero's visual centerpiece. */
function HeroDiagram() {
  return (
    <svg width="320" height="320" viewBox="0 0 320 320" fill="none" className="animate-float">
      <circle cx="160" cy="160" r="100" stroke="var(--color-ink-line)" strokeWidth="1" />
      <circle cx="160" cy="160" r="70" stroke="var(--color-ink-line)" strokeWidth="1" />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = 160 + 100 * Math.cos(rad);
        const y = 160 + 100 * Math.sin(rad);
        return (
          <g key={angle}>
            <line
              x1="160"
              y1="160"
              x2={x}
              y2={y}
              stroke="var(--color-mint)"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="animate-trace"
            />
            <circle cx={x} cy={y} r="5" fill="var(--color-ink-raised)" stroke="var(--color-mint)" strokeWidth="1.5" />
          </g>
        );
      })}
      <circle cx="160" cy="160" r="44" fill="var(--color-ink-raised)" stroke="var(--color-mint)" strokeWidth="2" />
      <text
        x="160"
        y="166"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="20"
        fill="var(--color-mint)"
        fontWeight="600"
      >
        SB
      </text>
      <circle cx="160" cy="160" r="44" fill="none" stroke="var(--color-amber)" strokeWidth="1" strokeOpacity="0.4">
        <animate attributeName="r" values="44;52;44" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
