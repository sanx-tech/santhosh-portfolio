import { FiAward } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { achievements } from "../utils/data";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Achievements" heading="Recognized for the work" />

        <div className="grid sm:grid-cols-3 gap-5">
          {achievements.map((item, i) => (
            <Reveal key={`${item.title}-${item.period}`} delay={i * 0.1}>
              <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col gap-4 text-center items-center">
                <div className="w-12 h-12 rounded-full bg-mint/10 border border-mint/25 flex items-center justify-center text-mint">
                  <FiAward size={20} />
                </div>
                <h3 className="font-display text-base font-semibold text-fog leading-snug">{item.title}</h3>
                <p className="text-sage text-sm">{item.org}</p>
                <span className="font-mono text-xs text-moss">{item.period}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
