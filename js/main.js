const TEXT = {
  id: {
    skip: "Langsung ke isi", navExperience: "Pengalaman", navContact: "Kontak",
    activities: "Kegiatan", experience: "Pengalaman kerja", skills: "Keahlian",
    education: "Pendidikan dan sertifikasi", projects: "Proyek", contact: "Hubungi saya",
    emailMe: "Kirim email", latest: "Terbaru", all: "Semua", more: "Tampilkan kegiatan lain",
    filter: "Saring kegiatan", noDescription: "Belum ada deskripsi.", openPhoto: "Buka foto",
    previous: "Foto sebelumnya", next: "Foto berikutnya", close: "Tutup",
  },
  en: {
    skip: "Skip to content", navExperience: "Experience", navContact: "Contact",
    activities: "Activities", experience: "Work experience", skills: "Skills",
    education: "Education and certificates", projects: "Projects", contact: "Contact me",
    emailMe: "Send an email", latest: "Latest", all: "All", more: "Show more activities",
    filter: "Filter activities", noDescription: "No description yet.", openPhoto: "Open photo",
    previous: "Previous photo", next: "Next photo", close: "Close",
  },
};
const PAGE_SIZE = 6;
const MAX_PHOTOS = 5;

const $ = (id) => document.getElementById(id);
const activities = [...ACTIVITIES].sort((a, b) => b.date.localeCompare(a.date));
const state = { lang: readLang(), repos: [], category: null, shown: PAGE_SIZE };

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

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}

function formatDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(state.lang === "id" ? "id-ID" : "en-GB", {
    year: "numeric", month: "long", ...(day ? { day: "numeric" } : {}),
  }).format(new Date(year, month - 1, day || 1));
}

function photo({ src, width, height, alt, focus = "" }, eager) {
  const image = el("img", { loading: eager ? "eager" : "lazy", width, height, alt: alt[state.lang], src });
  image.style.objectPosition = focus;
  return image;
}

function createActivity({ slug, date, category, place, title, text, photos = [], showDate = true }) {
  const { lang } = state;
  const details = [showDate && formatDate(date), CATEGORIES[category]?.[lang], place?.[lang]].filter(Boolean).join(" · ");
  const paragraphs = [text[lang]].flat().map((paragraph) => el("p", { textContent: paragraph }));
  const viewable = photos.map(({ src, alt }) => ({ src, alt: alt[lang] }));
  const visible = photos.slice(0, MAX_PHOTOS);
  const grid = el("div", { className: `photos n${visible.length}${visible.every(({ width, height }) => height > width) ? " all-tall" : ""}` }, ...visible.map((item, index) => {
    const button = el("button", { type: "button", className: item.height > item.width ? "tall" : "" }, photo(item));
    button.setAttribute("aria-label", `${TEXT[lang].openPhoto}: ${item.alt[lang]}`);
    const rest = photos.length - MAX_PHOTOS;
    if (rest > 0 && index === MAX_PHOTOS - 1) button.append(el("span", { textContent: `+${rest}` }));
    button.addEventListener("click", () => viewer.open(viewable, index));
    return button;
  }));
  return el("article", { className: "activity", id: slug },
    el("div", { className: "story" },
      el("div", {}, el("h3", { textContent: title[lang] }), el("p", { className: "meta", textContent: details })),
      el("div", {}, ...paragraphs)),
    photos.length && grid);
}

function renderActivities() {
  const t = TEXT[state.lang];
  const used = Object.keys(CATEGORIES).filter((key) => activities.some((item) => item.category === key));
  $("filters").hidden = used.length < 2;
  $("filters").setAttribute("aria-label", t.filter);
  $("filters").replaceChildren(...[null, ...used].map((key) => {
    const button = el("button", { type: "button", textContent: key ? CATEGORIES[key][state.lang] : t.all });
    button.setAttribute("aria-pressed", String(state.category === key));
    button.addEventListener("click", () => {
      Object.assign(state, { category: key, shown: PAGE_SIZE });
      renderActivities();
      $("filters").querySelector('[aria-pressed="true"]').focus();
    });
    return button;
  }));
  const matching = activities.filter((item) => !state.category || item.category === state.category);
  $("feed").replaceChildren(...matching.slice(0, state.shown).map(createActivity));
  $("more").hidden = matching.length <= state.shown;
}

function renderLatest() {
  const { lang } = state;
  const item = activities.find(({ photos }) => photos?.length);
  $("latest").hidden = !item;
  if (!item) return;
  $("latest").href = `#${item.slug}`;
  $("latest").replaceChildren(photo(item.photos[item.cover ?? 0], true), el("span", {},
    el("b", { textContent: `${TEXT[lang].latest}: ` }), [item.title[lang], item.showDate !== false && formatDate(item.date)].filter(Boolean).join(", ")));
}

function renderPairs(list, pairs) {
  const { lang } = state;
  list.replaceChildren(...pairs.map(({ label, value }) =>
    el("div", {}, el("dt", { textContent: label[lang] }), el("dd", { textContent: value[lang] }))));
}

function createJob({ role, company, place, period, note, points }) {
  const { lang } = state;
  return el("article", {},
    el("div", {},
      el("h3", { textContent: role[lang] }), el("p", { className: "company", textContent: company }),
      el("p", { className: "meta", textContent: period[lang] }), el("p", { className: "meta", textContent: place[lang] })),
    el("div", {},
      note && el("p", { textContent: note[lang] }),
      el("ul", {}, ...points[lang].map((point) => el("li", { textContent: point })))));
}

function createRow({ title, detail, aside, url }) {
  const heading = url ? el("a", { href: url, textContent: title }) : title;
  return el("li", {}, el("div", {}, el("h3", {}, heading), el("p", { textContent: detail })),
    aside && el("p", { className: "meta", textContent: aside }));
}

function renderProjects() {
  const { lang } = state;
  const own = CONFIG.projects.map(({ title, description, language, url }) =>
    ({ title: title[lang], detail: description[lang], aside: language, url }));
  const repos = state.repos.map((repo) => ({
    title: repo.name, detail: repo.description || TEXT[lang].noDescription, aside: repo.language, url: repo.html_url,
  }));
  $("project-list").replaceChildren(...[...own, ...repos].map(createRow));
}

function render() {
  const { lang } = state;
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = `${CONFIG.name} | ${CONFIG.role[lang]}`;
  document.querySelectorAll("[data-t]").forEach((node) => { node.textContent = t[node.dataset.t]; });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  $("viewer-prev").setAttribute("aria-label", t.previous);
  $("viewer-next").setAttribute("aria-label", t.next);
  $("viewer-close").setAttribute("aria-label", t.close);

  $("role").textContent = CONFIG.role[lang];
  $("intro").textContent = CONFIG.intro[lang];
  $("contact-text").textContent = CONFIG.contactText[lang];
  renderPairs($("facts"), CONFIG.facts);
  renderPairs($("skill-list"), CONFIG.skills);
  $("jobs").replaceChildren(...CONFIG.experience.map(createJob));
  $("education").replaceChildren(...CONFIG.education.map(({ title, detail, date }) =>
    createRow({ title: title[lang], detail: detail[lang], aside: date[lang] })));
  renderLatest();
  renderActivities();
  renderProjects();
}

async function loadRepos() {
  try {
    state.repos = selectRepos(await fetchRepos(CONFIG.githubUsername), CONFIG);
    renderProjects();
  } catch (error) {
    console.warn(error); // Proyek yang ditulis manual tetap tampil.
  }
}

function init() {
  $("name").textContent = CONFIG.name;
  $("address").textContent = CONFIG.email;
  document.querySelectorAll("[data-email]").forEach((link) => { link.href = `mailto:${CONFIG.email}`; });
  document.querySelectorAll("[data-github]").forEach((link) => { link.href = `https://github.com/${CONFIG.githubUsername}`; });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });
  $("more").addEventListener("click", () => { state.shown += PAGE_SIZE; renderActivities(); });
  viewer.init();

  // Kabel LAN tersambung saat bagian kontak terlihat.
  new IntersectionObserver(([entry]) => $("lan").classList.toggle("on", entry.isIntersecting), { threshold: 0.6 }).observe($("lan"));

  // Tautan langsung ke kegiatan yang belum termuat, misalnya .../#mandarin-dexin
  const target = activities.findIndex(({ slug }) => `#${slug}` === location.hash);
  if (target >= 0) state.shown = Math.max(PAGE_SIZE, target + 1);
  render();
  if (target >= 0) $(activities[target].slug).scrollIntoView();
  loadRepos();
}

init();
