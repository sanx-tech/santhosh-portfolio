import {
  FiCode,
  FiServer,
  FiGitBranch,
  FiCpu,
  FiBarChart2,
} from "react-icons/fi";
import { TbBrain, TbRobot } from "react-icons/tb";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { skillCategories } from "../utils/data";

const iconMap = {
  code: FiCode,
  server: FiServer,
  bot: TbRobot,
  brain: TbBrain,
  chart: FiBarChart2,
  git: FiGitBranch,
  cpu: FiCpu,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Skills"
          heading="A toolkit built for AI and automation"
          sub="Tools I reach for to take an idea from raw data to a running system."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? FiCode;
            return (
              <Reveal key={cat.title} delay={(i % 4) * 0.07}>
                <div className="glass glass-hover rounded-2xl p-5 h-full flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-lg bg-mint/10 border border-mint/25 flex items-center justify-center text-mint">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-base font-semibold text-fog">{cat.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-[0.7rem] px-2.5 py-1 rounded-md bg-white/[0.04] border border-ink-line text-sage"
                      >
                        {skill}
                      </span>
                    ))}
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
