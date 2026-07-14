import { useEffect, useState } from "react";

/**
 * useGithubStats — fetches public profile + repo data from the GitHub
 * REST API for the given username. No auth token, so it's rate-limited
 * to 60 requests/hour per IP — fine for a portfolio.
 */
export default function useGithubStats(username) {
  const [state, setState] = useState({ loading: true, error: null, profile: null, repos: [], languages: {} });

  useEffect(() => {
    if (!username || username === "your-github-username") {
      setState({ loading: false, error: "no-username", profile: null, repos: [], languages: {} });
      return;
    }

    let cancelled = false;

    async function load() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        ]);

        if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API request failed");

        const profile = await profileRes.json();
        const repos = await reposRes.json();

        const languages = {};
        repos.forEach((r) => {
          if (r.language) languages[r.language] = (languages[r.language] || 0) + 1;
        });

        if (!cancelled) {
          setState({ loading: false, error: null, profile, repos, languages });
        }
      } catch (err) {
        if (!cancelled) {
          setState({ loading: false, error: err.message, profile: null, repos: [], languages: {} });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
