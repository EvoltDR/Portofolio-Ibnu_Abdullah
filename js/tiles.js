// Pola hero dibentuk dari nama: nama yang sama selalu menghasilkan pola yang sama.
const TILE_COLORS = ["#0b4f3c", "#f2452d", "#ffb800", "#9ad1ff", "#ffffff", "#16130f"];
const TILE_SHAPES = [
  '<path d="M0 100A100 100 0 0 1 100 0V100Z"/>',
  '<circle cx="50" cy="50" r="50"/>',
  '<path d="M0 0H100L0 100Z"/>',
  '<path d="M0 50A50 50 0 0 1 100 50ZM0 100A50 50 0 0 1 100 100Z"/>',
  '<path d="M0 0H20V100H0ZM40 0H60V100H40ZM80 0H100V100H80Z"/>',
  '<path d="M0 0A50 50 0 0 1 50 50A50 50 0 0 1 100 0V50A50 50 0 0 1 50 100A50 50 0 0 1 0 50Z"/>',
  '<path d="M50 0L100 50L50 100L0 50Z"/>',
];

function hashText(text) {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return hash >>> 0;
}

function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawTiles(container, seedText, count = 24) {
  const random = seededRandom(hashText(seedText));
  const pick = (list) => list[Math.floor(random() * list.length)];
  let previous = "";
  container.innerHTML = Array.from({ length: count }, () => {
    const back = pick(TILE_COLORS.filter((color) => color !== previous));
    const front = pick(TILE_COLORS.filter((color) => color !== back));
    previous = back;
    const turn = Math.floor(random() * 4) * 90;
    return `<svg viewBox="0 0 100 100" style="background:${back}"><g fill="${front}" transform="rotate(${turn} 50 50)">${pick(TILE_SHAPES)}</g></svg>`;
  }).join("");
}
