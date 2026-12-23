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

function createCard({ title, description, language, url, demo, demoLabel }) {
  const card = document.createElement("li");
  card.className = "card";

  const heading = document.createElement("h3");
  if (url) {
    const link = document.createElement("a");
    link.href = url;
    link.textContent = title;
    heading.append(link);
  } else {
    heading.textContent = title;
  }

  const text = document.createElement("p");
  text.textContent = description;

  const footer = document.createElement("div");
  footer.className = "card-foot";
  const lang = document.createElement("span");
  lang.textContent = language || "";
  footer.append(lang);
  if (/^https?:\/\//i.test(demo || "")) {
    const link = document.createElement("a");
    link.href = demo;
    link.textContent = demoLabel;
    footer.append(link);
  }

  card.append(heading, text, footer);
  return card;
}
