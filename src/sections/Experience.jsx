import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../utils/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Experience"
          heading="Where the skills got tested"
          sub="Internships where theory met production constraints."
        />

        <div className="relative pl-8 md:pl-10">
          <div className="absolute left-2.5 md:left-3 top-1 bottom-1 w-px bg-ink-line" />

          <div className="space-y-12">
            {experience.map((job, i) => (
              <Reveal key={job.org} delay={i * 0.1} className="relative">
                <span className="absolute -left-[27.5px] md:-left-[31.5px] top-1.5 w-3 h-3 rounded-full bg-mint shadow-[0_0_10px_var(--color-mint)]" />
                <div className="glass glass-hover rounded-2xl p-6 md:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="font-display text-xl font-semibold text-fog">{job.role}</h3>
                    <span className="font-mono text-xs text-mint">{job.period}</span>
                  </div>
                  <p className="text-sage text-sm mb-4">{job.org}</p>
                  <ul className="space-y-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="text-sage text-sm leading-relaxed flex gap-3">
                        <span className="text-mint mt-1.5 w-1 h-1 rounded-full bg-mint shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
