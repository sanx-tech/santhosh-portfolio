import { useState } from "react";
import { FiChevronDown, FiAward } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../utils/data";

export default function Certifications() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Certifications & Training" heading="Structured learning, applied" />

        <div className="space-y-3 max-w-3xl">
          {certifications.map((cert, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={cert.title} delay={i * 0.08}>
                <div className="glass rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
                    aria-expanded={open}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-amber/10 border border-amber/25 flex items-center justify-center text-amber shrink-0">
                        <FiAward size={16} />
                      </div>
                      <div>
                        <h3 className="font-display text-base md:text-lg font-semibold text-fog">{cert.title}</h3>
                        <p className="text-sage text-sm mt-0.5">
                          {cert.issuer}
                          {cert.period && <span className="text-moss"> · {cert.period}</span>}
                        </p>
                      </div>
                    </div>
                    <FiChevronDown
                      className={`text-sage shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      size={18}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <ul className="px-6 pb-6 space-y-2.5">
                        {cert.points.map((point) => (
                          <li key={point} className="text-sage text-sm leading-relaxed flex gap-3">
                            <span className="text-mint mt-1.5 w-1 h-1 rounded-full bg-mint shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
