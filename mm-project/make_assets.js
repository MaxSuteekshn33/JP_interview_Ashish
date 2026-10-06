// Renders the Apple logo and the report's monochrome charts to PNG.
// Run from a folder where `sharp` and `simple-icons` are installed:
//   node make_assets.js <outDir>
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const out = process.argv[2] || path.join(__dirname, "assets");
fs.mkdirSync(out, { recursive: true });

const INK = "#111111", MUTED = "#6e6e73", RULE = "#d2d2d7", SOFT = "#a1a1a6";
const FONT = "Inter, Arial, Helvetica, sans-serif";

async function png(svg, file, width) {
  await sharp(Buffer.from(svg), { density: 300 }).resize({ width }).png().toFile(path.join(out, file));
}

// ---------- Apple logo ----------
const appleSvg = fs.readFileSync(require.resolve("simple-icons/icons/apple.svg"), "utf8")
  .replace("<svg ", `<svg fill="${INK}" `);
const appleWhite = appleSvg.replace(`fill="${INK}"`, 'fill="#ffffff"');

// ---------- Horizontal bar chart helper ----------
function hbar({ title, subtitle, rows, max, fmt, note, highlight }) {
  const W = 1600, left = 360, right = 220, top = 150, rowH = 92, barH = 44;
  const H = top + rows.length * rowH + (note ? 90 : 40);
  const plotW = W - left - right;
  const ticks = 4;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <text x="0" y="48" font-family="${FONT}" font-size="38" font-weight="700" fill="${INK}">${title}</text>
  <text x="0" y="96" font-family="${FONT}" font-size="27" fill="${MUTED}">${subtitle}</text>`;
  for (let i = 0; i <= ticks; i++) {
    const x = left + (plotW * i) / ticks;
    s += `<line x1="${x}" y1="${top - 10}" x2="${x}" y2="${top + rows.length * rowH - 20}" stroke="${RULE}" stroke-width="2"/>`;
  }
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    const w = Math.max(6, (plotW * r.value) / max);
    const fill = highlight(r) ? INK : SOFT;
    s += `<text x="${left - 24}" y="${y + barH / 2 + 10}" text-anchor="end" font-family="${FONT}" font-size="29" fill="${INK}" font-weight="${highlight(r) ? 700 : 400}">${r.label}</text>
    <path d="M${left},${y} H${left + w - 6} Q${left + w},${y} ${left + w},${y + 6} V${y + barH - 6} Q${left + w},${y + barH} ${left + w - 6},${y + barH} H${left} Z" fill="${fill}"/>
    <text x="${left + w + 16}" y="${y + barH / 2 + 10}" font-family="${FONT}" font-size="28" fill="${INK}">${fmt(r.value)}</text>`;
  });
  s += `<line x1="${left}" y1="${top - 10}" x2="${left}" y2="${top + rows.length * rowH - 20}" stroke="${INK}" stroke-width="2"/>`;
  if (note) s += `<text x="0" y="${H - 24}" font-family="${FONT}" font-size="24" fill="${MUTED}">${note}</text>`;
  return s + "</svg>";
}

const inr = (v) => "₹" + v.toLocaleString("en-IN");

const priceChart = hbar({
  title: "Price ladder of the advertised hero models",
  subtitle: "Launch price in India, base variant (₹)",
  rows: [
    { label: "iPhone 18 Pro", value: 164900 },
    { label: "Galaxy S26 Ultra", value: 139999 },
    { label: "OnePlus N6", value: 22999 },
    { label: "Redmi Note 15 SE", value: 19999 },
  ],
  max: 180000, fmt: inr, highlight: (r) => r.label.startsWith("iPhone"),
  note: "Sources: Apple India / 91mobiles; Samsung India / Croma; Smartprix; Croma Unboxed (2026).",
});

const effectiveChart = hbar({
  title: "iPhone 18 Pro: list price vs. effective price",
  subtitle: "256 GB, after stacking exchange + exchange bonus + bank cashback (₹)",
  rows: [
    { label: "Apple list price", value: 164900 },
    { label: "Effective price", value: 107900 },
  ],
  max: 180000, fmt: inr, highlight: (r) => r.label.startsWith("Effective"),
  note: "Source: Business Today, 30 Sep 2026 (offers subject to eligibility). ~₹57,000 of value without cutting the list price.",
});

const scoreChart = hbar({
  title: "Overall ad effectiveness: group scorecard",
  subtitle: "Total of six criteria, each scored 1–5 (max 30)",
  rows: [
    { label: "Apple (iPhone)", value: 28 },
    { label: "Samsung (Galaxy)", value: 26 },
    { label: "OnePlus (N6)", value: 23 },
    { label: "Xiaomi (Redmi)", value: 23 },
  ],
  max: 30, fmt: (v) => `${v} / 30`, highlight: (r) => r.label.startsWith("Apple"),
  note: "Scores are the group's qualitative assessment; see Table 7.1 for the criteria-level breakdown.",
});

(async () => {
  await png(appleSvg, "apple_black.png", 600);
  await png(appleWhite, "apple_white.png", 600);
  await png(priceChart, "chart_price.png", 1600);
  await png(effectiveChart, "chart_effective.png", 1600);
  await png(scoreChart, "chart_scores.png", 1600);
  console.log("assets written to", out);
})();
