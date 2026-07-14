import { Link as ScrollLink } from "react-scroll";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { siteConfig } from "../utils/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-ink-line">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <ScrollLink
          to="hero"
          smooth
          duration={500}
          className="font-display font-semibold text-fog cursor-pointer flex items-center gap-2"
        >
          <span className="w-7 h-7 rounded-md bg-mint/10 border border-mint/30 flex items-center justify-center font-mono text-mint text-xs">
            SB
          </span>
          Santhosh B
        </ScrollLink>

        <p className="font-mono text-xs text-moss text-center">
          © {year} Santhosh B. Built with React, Tailwind &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.github.url}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center text-sage hover:text-mint"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center text-sage hover:text-mint"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center text-sage hover:text-mint"
          >
            <FiMail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
