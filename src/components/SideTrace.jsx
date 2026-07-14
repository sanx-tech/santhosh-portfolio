import { Link as ScrollLink } from "react-scroll";
import useActiveSection from "../hooks/useActiveSection";
import { navLinks } from "../utils/data";

/**
 * SideTrace — the page's signature element. A vertical PCB-style trace
 * running down the left edge with one node per section; the active
 * node lights up like a powered trace as you scroll. A nod to
 * Santhosh's electronics background, reinterpreted as navigation.
 */
export default function SideTrace() {
  const ids = navLinks.map((l) => l.to);
  const active = useActiveSection(ids);
  const activeIndex = Math.max(0, ids.indexOf(active));

  return (
    <div className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center">
      <svg width="2" height={navLinks.length * 44} className="absolute top-0 left-1/2 -translate-x-1/2">
        <line
          x1="1"
          y1="0"
          x2="1"
          y2={navLinks.length * 44}
          stroke="var(--color-ink-line)"
          strokeWidth="2"
        />
        <line
          x1="1"
          y1="0"
          x2="1"
          y2={(activeIndex / Math.max(navLinks.length - 1, 1)) * (navLinks.length * 44)}
          stroke="var(--color-mint)"
          strokeWidth="2"
          className="transition-all duration-500"
        />
      </svg>
      <div className="flex flex-col gap-[28px] relative">
        {navLinks.map((link, i) => (
          <ScrollLink
            key={link.to}
            to={link.to}
            smooth
            duration={500}
            offset={-90}
            className="group relative flex items-center cursor-pointer h-2"
          >
            <span
              className={`block w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                i === activeIndex
                  ? "bg-mint border-mint scale-125 shadow-[0_0_10px_var(--color-mint)]"
                  : "bg-ink border-ink-line group-hover:border-mint/60"
              }`}
            />
            <span className="absolute left-6 whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-wider text-sage opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-ink-raised px-2 py-1 rounded-md border border-ink-line">
              {link.label}
            </span>
          </ScrollLink>
        ))}
      </div>
    </div>
  );
}
