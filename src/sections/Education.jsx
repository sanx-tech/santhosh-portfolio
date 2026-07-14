import { FiBookOpen } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { education } from "../utils/data";

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Education" heading="Academic foundation" />

        <div className="grid md:grid-cols-3 gap-5">
          {education.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 0.1}>
              <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col gap-4">
                <div className="w-10 h-10 rounded-lg bg-amber/10 border border-amber/25 flex items-center justify-center text-amber">
                  <FiBookOpen size={17} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-fog leading-snug">{edu.degree}</h3>
                  <p className="text-sage text-sm mt-1.5">{edu.school}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-ink-line">
                  <span className="font-mono text-xs text-moss">{edu.period}</span>
                  <span className="font-mono text-xs text-mint">{edu.detail}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
