import { FiGithub, FiStar, FiGitBranch, FiExternalLink } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import useGithubStats from "../hooks/useGithubStats";
import { siteConfig } from "../utils/siteConfig";

export default function GithubSection() {
  const { loading, error, profile, repos, languages } = useGithubStats(siteConfig.github.username);

  return (
    <section id="github" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="GitHub"
          heading="Code, live"
          sub="Pulled directly from the GitHub API — always current."
        />

        {error === "no-username" && (
          <div className="glass rounded-2xl p-8 text-center">
            <FiGithub className="mx-auto text-mint mb-3" size={28} />
            <p className="text-sage text-sm">
              Add your GitHub username in <code className="font-mono text-mint">src/utils/siteConfig.js</code> to
              show live repository stats here.
            </p>
          </div>
        )}

        {error && error !== "no-username" && (
          <div className="glass rounded-2xl p-8 text-center">
            <p className="text-sage text-sm">Couldn't reach the GitHub API right now. Try refreshing shortly.</p>
          </div>
        )}

        {!error && (
          <>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <Reveal>
                <StatCard
                  loading={loading}
                  value={profile?.public_repos}
                  label="Public Repositories"
                />
              </Reveal>
              <Reveal delay={0.08}>
                <StatCard loading={loading} value={profile?.followers} label="Followers" />
              </Reveal>
              <Reveal delay={0.16}>
                <StatCard
                  loading={loading}
                  value={Object.keys(languages).length || undefined}
                  label="Languages in recent repos"
                />
              </Reveal>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {loading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="glass rounded-2xl p-6 h-32 animate-pulse bg-white/[0.02]" />
                ))}

              {!loading &&
                repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="glass glass-hover rounded-2xl p-5 flex flex-col gap-3 group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-mono text-sm text-fog group-hover:text-mint transition-colors truncate">
                        {repo.name}
                      </h3>
                      <FiExternalLink className="text-moss shrink-0" size={14} />
                    </div>
                    <p className="text-sage text-xs leading-relaxed line-clamp-2 min-h-[2rem]">
                      {repo.description || "No description provided."}
                    </p>
                    <div className="flex items-center gap-4 mt-auto pt-2 border-t border-ink-line">
                      {repo.language && (
                        <span className="flex items-center gap-1.5 font-mono text-[0.7rem] text-sage">
                          <span className="w-2 h-2 rounded-full bg-mint" />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1 font-mono text-[0.7rem] text-sage">
                        <FiStar size={11} /> {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[0.7rem] text-sage">
                        <FiGitBranch size={11} /> {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function StatCard({ loading, value, label }) {
  return (
    <div className="glass rounded-2xl p-6 text-center">
      <span className="font-display text-3xl font-semibold text-gradient">
        {loading ? "—" : value ?? "—"}
      </span>
      <p className="text-sage text-sm mt-2">{label}</p>
    </div>
  );
}
