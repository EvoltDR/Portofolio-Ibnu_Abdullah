const TEXT = {
  id: {
    skip: "Langsung ke isi", navAbout: "Tentang", navExperience: "Pengalaman", navGallery: "Galeri", navProjects: "Proyek", navContact: "Kontak",
    shuffle: "Acak pola", aboutTitle: "Tentang saya", experienceTitle: "Pengalaman kerja",
    skillsTitle: "Keahlian", certificatesTitle: "Sertifikasi", galleryTitle: "Galeri", projectsTitle: "Proyek", allRepos: "Semua di GitHub",
    contactTitle: "Mari ngobrol", loading: "Memuat proyek dari GitHub…",
    failed: "Proyek belum bisa dimuat. Coba muat ulang halaman, atau lihat langsung di GitHub.",
    empty: "Belum ada repo publik di akun ini.",
    noDescription: "Belum ada deskripsi.", demo: "Lihat demo", title: "Portofolio",
  },
  en: {
    skip: "Skip to content", navAbout: "About", navExperience: "Experience", navGallery: "Gallery", navProjects: "Projects", navContact: "Contact",
    shuffle: "Shuffle pattern", aboutTitle: "About me", experienceTitle: "Work experience",
    skillsTitle: "Skills", certificatesTitle: "Certificates", galleryTitle: "Gallery", projectsTitle: "Projects", allRepos: "All on GitHub",
    contactTitle: "Let’s talk", loading: "Loading projects from GitHub…",
    failed: "Projects could not be loaded. Reload the page, or see them on GitHub.",
    empty: "This account has no public repos yet.",
    noDescription: "No description yet.", demo: "View demo", title: "Portfolio",
  },
};

const $ = (id) => document.getElementById(id);
const username = CONFIG.githubUsername.trim();
const profileUrl = username && `https://github.com/${encodeURIComponent(username)}`;
const state = { lang: readLang(), repos: [], status: username ? "loading" : "empty" };

function readLang() {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch { /* penyimpanan diblokir */ }
  return saved in TEXT ? saved : CONFIG.defaultLang;
}

function setLang(lang) {
  state.lang = lang;
  try { localStorage.setItem("lang", lang); } catch { /* penyimpanan diblokir */ }
  render();
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function renderFacts(list, facts) {
  const { lang } = state;
  list.replaceChildren(...facts.map(({ label, value }) => {
    const row = document.createElement("div");
    row.append(element("dt", label[lang]), element("dd", value[lang]));
    return row;
  }));
}

function createJob({ role, company, place, period, note, points }) {
  const { lang } = state;
  const job = document.createElement("article");
  const head = document.createElement("div");
  head.append(element("h3", role[lang]), element("p", company), element("p", place[lang]), element("p", period[lang]));
  const body = document.createElement("div");
  if (note) body.append(element("p", note[lang]));
  const list = document.createElement("ul");
  list.append(...points[lang].map((point) => element("li", point)));
  body.append(list);
  job.append(head, body);
  return job;
}

function createAlbum({ title, date, text, photos }) {
  const { lang } = state;
  const album = document.createElement("article");
  const head = document.createElement("div");
  head.className = "album-head";
  head.append(element("h3", title[lang]), element("p", date[lang]), element("p", text[lang]));
  const grid = document.createElement("div");
  grid.className = "photos";
  grid.append(...photos.map(({ src, width, height, alt }) => {
    const link = document.createElement("a");
    link.href = src;
    const image = document.createElement("img");
    image.loading = "lazy";
    image.width = width;
    image.height = height;
    image.alt = alt[lang];
    image.src = src;
    link.append(image);
    return link;
  }));
  album.append(head, grid);
  return album;
}

function renderProjects() {
  const { lang } = state;
  const t = TEXT[lang];
  const own = CONFIG.projects.map((project) => ({
    title: project.title[lang], description: project.description[lang],
    language: project.language, url: project.url,
  }));
  // Kalau sudah ada proyek manual, repo yang kosong atau gagal dimuat tidak perlu diumumkan.
  $("status").textContent = own.length ? "" : t[state.status] || "";
  const repos = state.repos.map((repo) => ({
    title: repo.name, description: repo.description || t.noDescription,
    language: repo.language, url: repo.html_url, demo: repo.homepage, demoLabel: t.demo,
  }));
  $("cards").replaceChildren(...[...own, ...repos].map(createCard));
}

function render() {
  const { lang } = state;
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = `${CONFIG.name} | ${t.title}`;
  document.querySelector('meta[name="description"]').content = CONFIG.tagline[lang];
  document.querySelectorAll("[data-t]").forEach((node) => { node.textContent = t[node.dataset.t]; });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });

  $("tagline").textContent = CONFIG.tagline[lang];
  $("about-text").replaceChildren(...CONFIG.about[lang].map((text) => element("p", text)));
  renderFacts($("facts"), CONFIG.facts);
  $("jobs").replaceChildren(...CONFIG.experience.map(createJob));
  renderFacts($("skill-list"), CONFIG.skills);
  $("certificates").replaceChildren(...CONFIG.certificates[lang].map((text) => element("li", text)));
  $("albums").replaceChildren(...GALLERY.map(createAlbum));
  $("contact-text").textContent = CONFIG.contactText[lang];
  renderProjects();
}

// Perbesar nama sampai kata terpanjang memenuhi lebar layar.
function fitName() {
  const heading = $("name");
  heading.style.fontSize = "100px";
  const widest = Math.max(...[...heading.children].map((word) => word.getBoundingClientRect().width));
  const size = (heading.clientWidth / widest) * 100 * 0.98;
  heading.style.fontSize = `${Math.min(size, 260, window.innerHeight * 0.3)}px`;
}

async function loadProjects() {
  if (!username) return;
  try {
    state.repos = selectRepos(await fetchRepos(username), CONFIG);
    state.status = state.repos.length ? "ready" : "empty";
  } catch (error) {
    console.error(error);
    state.status = "failed";
  }
  renderProjects();
}

function init() {
  CONFIG.name.trim().split(/\s+/).forEach((word, index) => {
    if (index) $("name").append(" ");
    $("name").append(element("span", word));
  });
  drawTiles($("tiles"), CONFIG.name);
  $("shuffle").addEventListener("click", () => drawTiles($("tiles"), String(Math.random())));
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });

  const links = [...(username ? [{ label: "GitHub", url: profileUrl }] : []), ...CONFIG.links];
  $("links").replaceChildren(...links.map(({ label, url }) => {
    const item = document.createElement("li");
    const link = element("a", label);
    link.href = url;
    item.append(link);
    return item;
  }));
  if (username) {
    $("all-repos").href = profileUrl;
    $("all-repos").hidden = false;
  }

  render();
  fitName();
  document.fonts.ready.then(fitName);
  window.addEventListener("resize", fitName);
  loadProjects();
}

init();
