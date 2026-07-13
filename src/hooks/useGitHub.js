import { useState, useEffect } from "react";
import { FEATURED_REPOS, mergeFeaturedRepos } from "../config";

const LANG_COLORS = {
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  HTML: "#e34f26",
  CSS: "#1572b6",
  "Jupyter Notebook": "#f37626",
  Java: "#b07219",
  TypeScript: "#3178c6",
};

export function getLangColor(language) {
  return LANG_COLORS[language] || "#4db5ff";
}

export function useGitHub() {
  const [repos, setRepos] = useState(FEATURED_REPOS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGitHub() {
      try {
        const res = await fetch(
          "https://api.github.com/users/RajeswariKodigudla/repos?per_page=100&sort=updated"
        );
        if (res.ok) {
          const data = await res.json();
          setRepos(mergeFeaturedRepos(data.filter((r) => !r.fork)));
        }
      } catch {
        setRepos(FEATURED_REPOS);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHub();
  }, []);

  return {
    repos,
    repoCount: FEATURED_REPOS.length,
    loading,
  };
}
