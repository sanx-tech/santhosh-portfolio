import { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload, FiEye } from "react-icons/fi";
import useScrolled from "../hooks/useScrolled";
import { navLinks } from "../utils/data";
import { siteConfig } from "../utils/siteConfig";

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 transition-all duration-400`}
        >
          <div
            className={`flex items-center justify-between rounded-2xl glass transition-all duration-400 ${
              scrolled ? "px-4 py-2.5" : "px-5 py-3.5"
            }`}
          >
            <ScrollLink
              to="hero"
              smooth
              duration={500}
              className="font-display font-semibold text-lg cursor-pointer flex items-center gap-2 text-fog"
            >
              <span className="w-8 h-8 rounded-lg bg-mint/10 border border-mint/30 flex items-center justify-center font-mono text-mint text-sm">
                SB
              </span>
              <span className="hidden sm:inline">Santhosh B</span>
            </ScrollLink>

            <nav className="hidden lg:flex items-center gap-1 font-mono text-[0.78rem]">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-90}
                  spy
                  activeClass="text-mint bg-white/5"
                  className="cursor-pointer px-3 py-2 rounded-lg text-sage hover:text-fog transition-colors duration-200"
                >
                  {link.label}
                </ScrollLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              <a
                href={siteConfig.resumeFile}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass glass-hover text-fog text-sm font-medium"
              >
                <FiEye size={14} /> View Resume
              </a>
              <a
                href={siteConfig.resumeFile}
                download
                aria-label="Download resume"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-mint text-ink hover:shadow-[0_0_24px_rgba(79,255,176,0.45)] transition-shadow duration-300"
              >
                <FiDownload size={14} />
              </a>
            </div>

            <button
              className="lg:hidden text-fog p-2"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-fog p-2">
                <FiX size={26} />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-2 mt-6 font-display text-2xl">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <ScrollLink
                    to={link.to}
                    smooth
                    duration={500}
                    offset={-60}
                    onClick={() => setOpen(false)}
                    className="cursor-pointer px-6 py-3 block text-sage hover:text-mint transition-colors"
                  >
                    {link.label}
                  </ScrollLink>
                </motion.div>
              ))}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={siteConfig.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-5 py-3 rounded-lg glass text-fog font-medium text-sm"
                >
                  <FiEye size={15} /> View Resume
                </a>
                <a
                  href={siteConfig.resumeFile}
                  download
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-5 py-3 rounded-lg bg-mint text-ink font-medium text-sm"
                >
                  <FiDownload size={15} /> Download
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
