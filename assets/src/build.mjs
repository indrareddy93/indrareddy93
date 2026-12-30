// Draws the profile graphics: node build.mjs
// Text is converted to outlines, so the SVGs need no web fonts and look the same everywhere.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";

const here = dirname(fileURLToPath(import.meta.url));

/* ---------- content ---------- */

const hero = {
  eyebrow: "SENIOR SOFTWARE ENGINEER  ·  BENGALURU",
  name: "Indra Sena Reddy",
  tagline: "Python backends and AWS pipelines, built so that failure is boring.",
  stats: [
    ["4+", "live products owned on AWS"],
    ["~8M", "records a month ingested"],
    ["500+", "concurrent users"],
    ["~40%", "faster on 20M+ row tables"],
  ],
};

const pipeline = {
  eyebrow: "IN PRODUCTION  ·  SUJANIX",
  title: "TrueRead ingestion pipeline",
  sub: "Every payload ends somewhere: written and archived, or set aside with the reason it failed.",
};

const utinix = {
  eyebrow: "IN PROGRESS  ·  RAG PLATFORM",
  title: "Utinix AI",
  sub: "Private company knowledge for internal AI assistants, with permissions enforced in the database.",
};

/* ---------- drawing helpers ---------- */

const themes = {
  light: { ink: "#0f172a", ink2: "#475569", rule: "#d8dee9", box: "#f8fafc", a: "#4f46e5", b: "#7c3aed", bad: "#dc2626" },
  dark: { ink: "#f1f5f9", ink2: "#a9b4c4", rule: "#30394a", box: "#151b27", a: "#818cf8", b: "#a78bfa", bad: "#f87171" },
};

const fonts = Object.fromEntries(
  [500, 600, 700, 800].map((w) => {
    const file = `node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${w}-normal.woff`;
    const buf = readFileSync(join(here, file));
    return [w, opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))];
  }),
);

const width = (s, size, w, ls = 0) => fonts[w].getAdvanceWidth(s, size) + ls * s.length;

function text(s, x, y, size, w, fill, { ls = 0, anchor = "start" } = {}) {
  if (anchor === "middle") x -= width(s, size, w, ls) / 2;
  let d = "";
  if (ls) {
    for (const ch of s) {
      d += fonts[w].getPath(ch, x, y, size).toPathData(1);
      x += width(ch, size, w, ls);
    }
  } else d = fonts[w].getPath(s, x, y, size).toPathData(1);
  return `<path fill="${fill}" d="${d}"/>`;
}

function wrap(s, max, size, w) {
  const lines = [""];
  for (const word of s.split(" ")) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (width(next, size, w) > max && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}

const paragraph = (s, x, y, max, size, w, fill, lh = 1.45) => {
  const lines = wrap(s, max, size, w);
  return { svg: lines.map((l, i) => text(l, x, y + i * size * lh, size, w, fill)).join(""), end: y + (lines.length - 1) * size * lh };
};

const svg = (w, h, label, body, style = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${Math.round(h)}" width="${w}" height="${Math.round(h)}" role="img" aria-label="${label}">` +
  (style && `<style>${style}</style>`) + body + `</svg>\n`;

const mix = (a, b, t) =>
  "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");

/* ---------- hero ---------- */

// A field of records. One failed, and it is still there.
function records(x, y, cols, rows, t) {
  let out = "";
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const failed = c === cols - 3 && r === 1;
      const px = x + c * 20, py = y + r * 20;
      out += failed
        ? `<rect x="${px + 0.75}" y="${py + 0.75}" width="12.5" height="12.5" rx="3" fill="none" stroke="${t.bad}" stroke-width="1.5"/>`
        : `<rect x="${px}" y="${py}" width="14" height="14" rx="3.5" fill="${mix(t.a, t.b, c / (cols - 1))}" opacity="${(0.3 + 0.7 * ((c + r) / (cols + rows - 2))).toFixed(2)}"/>`;
    }
  return out;
}

function drawHero(t, narrow) {
  const W = narrow ? 420 : 880;
  let b = text(hero.eyebrow, 0, 22, 12, 700, t.a, { ls: 1.2 });
  b += text(hero.name, -2, narrow ? 72 : 88, narrow ? 46 : 60, 800, t.ink);
  const p = paragraph(hero.tagline, 0, narrow ? 106 : 128, narrow ? 400 : 520, narrow ? 18 : 21, 500, t.ink2);
  b += p.svg;
  if (!narrow) b += records(W - 214, 34, 11, 6, t);
  const top = p.end + (narrow ? 28 : 36);
  b += `<path d="M0 ${top}H${W}" stroke="${t.rule}"/>`;
  const cols = narrow ? 2 : 4, cw = W / cols, rh = narrow ? 78 : 0;
  hero.stats.forEach(([n, label], i) => {
    const x = (i % cols) * cw, y = top + Math.floor(i / cols) * rh;
    b += text(n, x, y + 44, 32, 700, t.ink) + text(label, x, y + 66, 13, 500, t.ink2);
  });
  return svg(W, top + (narrow ? 154 : 76), `${hero.name}. ${hero.tagline}`, b);
}

/* ---------- diagrams ---------- */

// Edges are [path, failed?, animation step].

const pipelineWide = {
  W: 880, H: 236, w: 136, h: 54,
  nodes: { dev: [0, 63], s3: [186, 63], sqs: [372, 63], fn: [558, 63], pg: [744, 18], ok: [744, 108], dlq: [372, 178], bad: [558, 178] },
  edges: [
    ["M136 90H180"], ["M322 90H366"], ["M508 90H552"],
    ["M694 90H719V45H738"], ["M694 90H719V135H738"],
    ["M440 117V172", 1], ["M626 117V172", 1],
  ],
};
const pipelineTall = {
  W: 420, H: 424, w: 180, h: 54,
  nodes: { dev: [0, 0], s3: [0, 92], sqs: [0, 184], fn: [0, 276], pg: [0, 368], dlq: [239, 184], bad: [239, 276], ok: [239, 368] },
  edges: [
    ["M90 54V86"], ["M90 146V178"], ["M90 238V270"], ["M90 330V362"],
    ["M90 330V346H329V362"], ["M180 211H233", 1], ["M180 303H233", 1],
  ],
};
const pipelineLabels = {
  dev: ["Field devices", "Meter readings"], s3: ["Upload bucket", "Amazon S3"], sqs: ["Ingest queue", "Amazon SQS"],
  fn: ["Validator", "AWS Lambda"], pg: ["PostgreSQL", "One transaction"], ok: ["Results", "S3 archive"],
  dlq: ["Dead-letter queue", "Kept for replay"], bad: ["Failed", "S3, with reason"],
};

const utinixWide = {
  W: 880, H: 218, w: 136, h: 54, zone: [546, 0, 160, 218],
  nodes: {
    docs: [0, 12], queue: [186, 12], work: [372, 12], pg: [558, 12],
    ask: [0, 118], api: [186, 118], rls: [372, 118], vec: [558, 84], fts: [558, 152], rrf: [744, 118],
  },
  edges: [
    ["M136 39H180", 0, 0], ["M322 39H366", 0, 1], ["M508 39H552", 0, 2],
    ["M136 145H180", 0, 0], ["M322 145H366", 0, 1],
    ["M508 145H533V111H552", 0, 2], ["M508 145H533V179H552", 0, 2],
    ["M694 111H719V145H738", 0, 3], ["M694 179H719V145H738", 0, 3],
  ],
};
const utinixTall = {
  W: 420, H: 424, w: 180, h: 54,
  nodes: {
    docs: [0, 0], queue: [0, 92], work: [0, 184], pg: [0, 276],
    ask: [239, 0], api: [239, 92], rls: [239, 184], both: [239, 276], rrf: [239, 368],
  },
  edges: [
    ["M90 54V86", 0, 0], ["M90 146V178", 0, 1], ["M90 238V270", 0, 2], ["M180 303H233", 0, 3],
    ["M329 54V86", 0, 0], ["M329 146V178", 0, 1], ["M329 238V270", 0, 2], ["M329 330V362", 0, 3],
  ],
};
const utinixLabels = {
  docs: ["Documents", "Company knowledge"], queue: ["Job queue", "In PostgreSQL"], work: ["Workers", "Retry and recover"],
  pg: ["PostgreSQL", "With pgvector"], ask: ["AI assistants", "Ask a question"], api: ["API", "FastAPI"],
  rls: ["Row-level security", "Who can see what"], vec: ["Vector search", "By meaning"], fts: ["Full-text search", "By exact words"],
  both: ["Hybrid search", "Vector + full-text"], rrf: ["Rank fusion", "One ranked list"],
};

function drawDiagram(spec, L, labels, t, narrow) {
  let b = text(spec.eyebrow, 0, 22, 12, 700, t.a, { ls: 1.2 });
  b += text(spec.title, -1, 56, narrow ? 26 : 28, 700, t.ink);
  const p = paragraph(spec.sub, 0, 84, narrow ? 410 : 880, 15, 500, t.ink2);
  b += p.svg;
  const oy = p.end + 26;
  let g = "", css = "", dots = "";
  if (L.zone) {
    const [x, y, w, h] = L.zone;
    g += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="14" fill="${t.a}" fill-opacity=".08" stroke="${t.a}" stroke-opacity=".35"/>`;
  }
  L.edges.forEach(([d, bad, step], i) => {
    const c = bad ? t.bad : t.a;
    g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.5" ${bad ? 'stroke-dasharray="4 4"' : ""} marker-end="url(#${bad ? "x" : "k"})"/>`;
    if (!bad) {
      dots += `<circle class="d" r="3.5" fill="${t.b}" style="offset-path:path('${d}');animation-delay:${(step ?? Math.min(i, 3)) * 0.6}s"/>`;
    }
  });
  for (const [id, [x, y]] of Object.entries(L.nodes)) {
    const bad = id === "dlq" || id === "bad";
    g += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${L.w - 1}" height="${L.h - 1}" rx="10" fill="${t.box}" stroke="${bad ? t.bad : t.rule}"/>`;
    g += text(labels[id][0], x + L.w / 2, y + 24, 13, 700, t.ink, { anchor: "middle" });
    g += text(labels[id][1], x + L.w / 2, y + 41, 11.5, 500, t.ink2, { anchor: "middle" });
  }
  css = `.d{opacity:0;offset-rotate:0deg;animation:f 3.6s linear infinite}@keyframes f{0%{offset-distance:0%;opacity:0}3%{opacity:1}15%{opacity:1}18%,100%{offset-distance:100%;opacity:0}}@media (prefers-reduced-motion:reduce){.d{animation:none}}`;
  const mk = (id, c) => `<marker id="${id}" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8z" fill="${c}"/></marker>`;
  b += `<defs>${mk("k", t.a)}${mk("x", t.bad)}</defs><g transform="translate(0 ${oy})">${g}${dots}</g>`;
  return svg(L.W, oy + L.H + 2, `${spec.title}. ${spec.sub}`, b, css);
}

for (const [name, t] of Object.entries(themes))
  for (const narrow of [false, true]) {
    const suffix = `${narrow ? "-narrow" : ""}-${name}.svg`;
    writeFileSync(join(here, "..", `hero${suffix}`), drawHero(t, narrow));
    writeFileSync(join(here, "..", `pipeline${suffix}`), drawDiagram(pipeline, narrow ? pipelineTall : pipelineWide, pipelineLabels, t, narrow));
    writeFileSync(join(here, "..", `utinix${suffix}`), drawDiagram(utinix, narrow ? utinixTall : utinixWide, utinixLabels, t, narrow));
  }
