import { FiGithub, FiExternalLink, FiCheckCircle } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../utils/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Featured Work"
          heading="Projects that ship, not just demo"
          sub="Each one started as a real problem — manual effort, a security gap, a messy dataset — and ended as a working system."
        />

        <div className="space-y-8">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <article className="glass glass-hover rounded-3xl p-6 md:p-9 grid lg:grid-cols-[0.9fr_1.1fr] gap-8">
                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <span className="font-mono text-xs text-mint">
                      {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-2xl md:text-[1.7rem] font-semibold text-fog mt-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sage text-sm md:text-base mt-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[0.7rem] px-2.5 py-1 rounded-md bg-white/[0.04] border border-ink-line text-sage"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] border border-ink-line text-sm text-fog hover:border-mint/40 transition-colors"
                      >
                        <FiGithub size={15} /> Code
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-moss px-1">GitHub link — add yours</span>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-mint text-ink text-sm font-medium"
                      >
                        <FiExternalLink size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-ink-line p-5 md:p-6">
                  <span className="eyebrow">Highlights</span>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sage text-sm leading-relaxed">
                        <FiCheckCircle className="text-mint mt-0.5 shrink-0" size={15} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
