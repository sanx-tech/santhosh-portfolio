import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { aboutCopy } from "../utils/data";
import profilePhoto from "../assets/profile.jpg";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow={aboutCopy.eyebrow} heading={aboutCopy.heading} />

        <div className="grid lg:grid-cols-[0.8fr_1.4fr] gap-12 items-start">
          <Reveal className="flex flex-col gap-6">
            <div className="relative mx-auto w-56 sm:w-64 lg:w-full">
              <div className="absolute -inset-2 rounded-[1.6rem] border border-mint/25" aria-hidden="true" />
              <div className="relative rounded-[1.4rem] overflow-hidden glass p-1.5">
                <img
                  src={profilePhoto}
                  alt="Santhosh B"
                  className="w-full aspect-[4/5] object-cover rounded-xl"
                />
              </div>
              <span className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-ink-raised border border-mint/40 flex items-center justify-center font-mono text-mint text-xs">
                SB
              </span>
            </div>
          </Reveal>

          <div className="space-y-5">
            {aboutCopy.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-sage text-base md:text-[1.05rem] leading-relaxed">{p}</p>
              </Reveal>
            ))}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {aboutCopy.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <div className="glass glass-hover rounded-2xl p-5 h-full flex flex-col gap-1">
                    <span className="font-display text-2xl md:text-3xl font-semibold text-gradient">
                      {stat.value}
                    </span>
                    <span className="text-sage text-xs leading-snug">{stat.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
