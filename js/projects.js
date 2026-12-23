// Mengambil repo publik (bukan fork) dari GitHub.
async function fetchRepos(username) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`;
  const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
  return (await response.json()).filter((repo) => !repo.fork && !repo.archived);
}

function selectRepos(repos, { featuredRepos, hiddenRepos, maxRepos }) {
  const names = featuredRepos.map((name) => name.toLowerCase());
  const hidden = hiddenRepos.map((name) => name.toLowerCase());
  const rank = (repo) => {
    const index = names.indexOf(repo.name.toLowerCase());
    return index === -1 ? names.length : index;
  };
  return repos
    .filter((repo) => !hidden.includes(repo.name.toLowerCase()))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, maxRepos);
}
