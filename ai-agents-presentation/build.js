const pptxgen = require("pptxgenjs");

// ---------- palette ----------
const BG = "0B0F14";        // near-black, blue-tinted surface
const PANEL = "141B24";     // card surface
const PANEL2 = "101722";    // deeper panel / table body
const PRIMARY = "22D3EE";  // cyan — tech primary
const PRIM_DIM = "0E7A94";  // dim cyan (big decorative numerals)
const ACCENT = "F59E0B";    // amber — used sparingly on the "now" era
const TEXT = "E6EDF3";
const MUTED = "8B98A5";
const HAIR = "2A3644";      // hairline separators

const SANS = "Segoe UI";
const MONO = "Consolas";

const W = 13.33, H = 7.5, M = 0.6;
const shadow = () => ({ type: "outer", color: "000000", blur: 9, offset: 3, angle: 90, opacity: 0.35 });

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "ZCode";
pres.title = "The Evolution of AI Agents";

// ---------- helpers ----------
function bg(s) { s.background = { color: BG }; }

function kicker(s, text, opts = {}) {
  s.addText(text, { x: M, y: 0.42, w: 9, h: 0.35, fontFace: MONO, fontSize: 13,
    color: opts.color || PRIMARY, charSpacing: 4, margin: 0, bold: true });
}

function title(s, text, opts = {}) {
  s.addText(text, { x: M, y: 0.78, w: 12.13, h: 0.75, fontFace: SANS, fontSize: 32,
    bold: true, color: TEXT, margin: 0, ...opts });
}

// stage tracker: three mono chips top-right, active one cyan
function tracker(s, active) {
  const labels = ["01", "02", "03"];
  labels.forEach((lb, i) => {
    s.addText(lb, { x: 11.55 + i * 0.42, y: 0.38, w: 0.4, h: 0.3, fontFace: MONO,
      fontSize: 13, bold: i === active, color: i === active ? PRIMARY : "3D4A58",
      align: "left", margin: 0 });
  });
}

function footer(s, n) {
  s.addText(`${String(n).padStart(2, "0")} / 10`, { x: 12.05, y: 7.02, w: 0.9, h: 0.3,
    fontFace: MONO, fontSize: 12, color: "3D4A58", align: "right", margin: 0 });
}

// horizontal node-timeline motif (cover + overview + closing)
function miniTimeline(s, yLine, opts = {}) {
  const dot = opts.dot || 0.17;
  const cx = [2.4, 6.665, 10.9];
  const cols = [PRIM_DIM, PRIMARY, ACCENT];
  const labels = ["01 PROMPT", "02 CONTEXT", "03 HARNESS"];
  s.addShape(pres.shapes.LINE, { x: 1.2, y: yLine, w: 11.3, h: 0,
    line: { color: HAIR, width: 1.75, endArrowType: "none" } });
  cx.forEach((c, i) => {
    s.addShape(pres.shapes.OVAL, { x: c - dot / 2, y: yLine - dot / 2, w: dot, h: dot,
      fill: { color: cols[i] }, line: { color: BG, width: 1 } });
    s.addText(labels[i], { x: c - 1.1, y: yLine + 0.18, w: 2.2, h: 0.3, fontFace: MONO,
      fontSize: 12, color: i === 2 ? ACCENT : (i === 1 ? PRIMARY : MUTED),
      align: "center", margin: 0, bold: i > 0 });
  });
}

// lead-in row: small square dot + bold lead + muted description
function row(s, x, y, w, lead, desc, leadColor) {
  s.addShape(pres.shapes.RECTANGLE, { x: x, y: y + 0.09, w: 0.1, h: 0.1,
    fill: { color: leadColor || PRIMARY } });
  s.addText(lead, { x: x + 0.28, y: y - 0.05, w: w - 0.28, h: 0.32, fontFace: SANS,
    fontSize: 15, bold: true, color: TEXT, margin: 0 });
  s.addText(desc, { x: x + 0.28, y: y + 0.27, w: w - 0.28, h: 0.55, fontFace: SANS,
    fontSize: 13, color: MUTED, margin: 0 });
}

function hair(s, x, y, w) {
  s.addShape(pres.shapes.LINE, { x: x, y: y, w: w, h: 0, line: { color: HAIR, width: 1 } });
}

// ============================================================
// SLIDE 1 — COVER
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  s.addText("FIELD BRIEFING // AI AGENTS", { x: M, y: 1.7, w: 8, h: 0.35,
    fontFace: MONO, fontSize: 14, color: PRIMARY, charSpacing: 5, bold: true, margin: 0 });
  s.addText("The Evolution of AI Agents", { x: M, y: 2.15, w: 12.13, h: 1.05,
    fontFace: SANS, fontSize: 56, bold: true, color: TEXT, margin: 0 });
  s.addText("From Prompt Engineering to Context Engineering to Harness Engineering",
    { x: M, y: 3.35, w: 11, h: 0.5, fontFace: SANS, fontSize: 20, color: MUTED, margin: 0 });
  s.addText("2020 — 2026 · three eras of building autonomous software",
    { x: M, y: 3.95, w: 10, h: 0.35, fontFace: MONO, fontSize: 13, color: "5A6B7C", margin: 0 });
  miniTimeline(s, 5.9);
  s.addNotes("Welcome. This deck walks the three engineering eras of AI agents: prompt, context, harness.");
}

// ============================================================
// SLIDE 2 — THE TIMELINE (focal slide)
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  kicker(s, "THE TIMELINE");
  title(s, "Three Eras, One Trajectory");
  footer(s, 2);

  const yLine = 4.05, cx = [2.4, 6.665, 10.9], R = 0.38;
  const cols = [PRIM_DIM, PRIMARY, ACCENT];
  const names = ["Prompt Engineering", "Context Engineering", "Harness Engineering"];
  const years = ["2020 — 2023", "2023 — 2025", "2025 →"];
  const mottos = ["“The program is the prompt”", "“The program is the context”", "“The program is the loop”"];
  const sums = [
    "GPT-3 few-shot, Chain-of-Thought, ReAct — raw capability, steered by text.",
    "RAG, memory, tool use — engineer what the model sees each step.",
    "Frameworks, sandboxes, protocols — engineer where the model runs.",
  ];

  s.addShape(pres.shapes.LINE, { x: 1.1, y: yLine, w: 11.4, h: 0,
    line: { color: HAIR, width: 2.5, endArrowType: "triangle" } });

  cx.forEach((c, i) => {
    // stage name + years + motto above the line
    s.addText(names[i], { x: c - 1.75, y: 2.02, w: 3.5, h: 0.4, fontFace: SANS,
      fontSize: 20, bold: true, color: TEXT, align: "center", margin: 0 });
    s.addText(years[i], { x: c - 1.75, y: 2.44, w: 3.5, h: 0.3, fontFace: MONO,
      fontSize: 13, color: cols[i], align: "center", margin: 0, bold: true });
    s.addText(mottos[i], { x: c - 1.75, y: 2.78, w: 3.5, h: 0.32, fontFace: SANS,
      fontSize: 13, italic: true, color: MUTED, align: "center", margin: 0 });
    // node
    s.addShape(pres.shapes.OVAL, { x: c - R, y: yLine - R, w: R * 2, h: R * 2,
      fill: { color: BG }, line: { color: cols[i], width: 2.5 } });
    s.addText(`0${i + 1}`, { x: c - R, y: yLine - R, w: R * 2, h: R * 2, fontFace: MONO,
      fontSize: 18, bold: true, color: cols[i], align: "center", valign: "middle", margin: 0 });
    // summary below
    s.addText(sums[i], { x: c - 1.75, y: 4.75, w: 3.5, h: 1.1, fontFace: SANS,
      fontSize: 13, color: MUTED, align: "center", margin: 0 });
  });

  s.addText("Era boundaries are indicative — techniques overlap and co-evolve.",
    { x: M, y: 6.55, w: 9, h: 0.3, fontFace: MONO, fontSize: 12, color: "5A6B7C", margin: 0 });
  s.addNotes("The core map: each era reframes what engineers actually build — the prompt, the context, the harness.");
}

// ============================================================
// SLIDE 3 — STAGE 01: PROMPT ENGINEERING
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 0); footer(s, 3);

  // left rail
  s.addText("01", { x: M, y: 0.85, w: 2.6, h: 1.5, fontFace: MONO, fontSize: 88,
    bold: true, color: PRIM_DIM, margin: 0 });
  s.addText("PROMPT\nENGINEERING", { x: M, y: 2.5, w: 3.1, h: 0.9, fontFace: SANS,
    fontSize: 24, bold: true, color: TEXT, margin: 0, lineSpacingMultiple: 1.05 });
  s.addText("2020 — 2023", { x: M, y: 3.5, w: 3, h: 0.3, fontFace: MONO, fontSize: 13,
    color: PRIMARY, bold: true, margin: 0 });
  s.addText("Capability already lives inside the model. The craft is coaxing it out with words.",
    { x: M, y: 3.95, w: 3.15, h: 1.3, fontFace: SANS, fontSize: 13.5, color: MUTED, margin: 0 });

  hair(s, M, 5.5, 3.15);
  s.addText("Origins of the discipline:\nthe GPT-3 moment", { x: M, y: 5.7, w: 3.15, h: 0.8,
    fontFace: SANS, fontSize: 12.5, color: "5A6B7C", margin: 0 });

  // right: origins rows
  const rx = 4.45, rw = 8.25;
  s.addText("ORIGINS", { x: rx, y: 0.82, w: 3, h: 0.3, fontFace: MONO, fontSize: 13,
    color: PRIMARY, charSpacing: 4, bold: true, margin: 0 });
  row(s, rx, 1.3, rw, "2020 · GPT-3 — “Language Models are Few-Shot Learners”",
    "175B parameters; plain text in, plain text out — few-shot prompting becomes programming.", PRIM_DIM);
  hair(s, rx + 0.28, 2.18, rw - 0.28);
  row(s, rx, 2.42, rw, "2022 · Chain-of-Thought prompting",
    "“Let's think step by step” unlocks multi-step reasoning inside a single generation.", PRIM_DIM);
  hair(s, rx + 0.28, 3.3, rw - 0.28);
  row(s, rx, 3.55, rw, "2022 · ReAct — reasoning meets acting",
    "Thoughts, tool calls, and observations interleaved — the first agent loop on paper.", PRIM_DIM);

  // techniques chips
  s.addText("CORE TECHNIQUES", { x: rx, y: 4.75, w: 4, h: 0.3, fontFace: MONO, fontSize: 13,
    color: PRIMARY, charSpacing: 4, bold: true, margin: 0 });
  const chips = [["Zero-shot", 1.15], ["Few-shot", 1.15], ["Role prompting", 1.7], ["Chain-of-Thought", 2.0], ["Self-consistency", 1.85]];
  let cx0 = rx;
  chips.forEach(([label, cw]) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx0, y: 5.15, w: cw, h: 0.52,
      fill: { color: PANEL }, line: { color: HAIR, width: 1 }, rectRadius: 0.26 });
    s.addText(label, { x: cx0, y: 5.15, w: cw, h: 0.52, fontFace: SANS, fontSize: 12.5,
      color: TEXT, align: "center", valign: "middle", margin: 0 });
    cx0 += cw + 0.16;
  });

  // example prompt panel (mono, terminal vibe)
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: 5.95, w: rw, h: 1.15,
    fill: { color: PANEL2 }, line: { color: HAIR, width: 1 }, rectRadius: 0.08, shadow: shadow() });
  s.addText([
    { text: "> You are an expert systems analyst.", options: { breakLine: true } },
    { text: "> Think step by step before answering.", options: { breakLine: true } },
    { text: "> Q: Will this agent architecture scale?", options: {} },
  ], { x: rx + 0.25, y: 6.08, w: rw - 0.5, h: 0.9, fontFace: MONO, fontSize: 12.5,
    color: PRIMARY, margin: 0, lineSpacingMultiple: 1.25 });
  s.addNotes("Stage 1: GPT-3 (2020) made the prompt a program; CoT and ReAct (2022) extended it to reasoning and acting.");
}

// ============================================================
// SLIDE 4 — STAGE 01 LIMITS
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 0); footer(s, 4);
  kicker(s, "STAGE 01 // LIMITS");
  title(s, "Why the Prompt Alone Hit a Wall");

  // left focal statement
  s.addText("The prompt is the program —", { x: M, y: 2.0, w: 5.45, h: 0.55,
    fontFace: SANS, fontSize: 24, bold: true, color: TEXT, margin: 0 });
  s.addText("and the program is stateless.", { x: M, y: 2.6, w: 5.45, h: 0.55,
    fontFace: SANS, fontSize: 24, bold: true, color: ACCENT, margin: 0 });

  // compact one-shot diagram
  const dy = 3.9, bw = 1.45, gap = 0.35, bx = M;
  ["Prompt", "LLM", "Answer"].forEach((t, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx + i * (bw + gap), y: dy, w: bw, h: 0.6,
      fill: { color: PANEL }, line: { color: HAIR, width: 1 }, rectRadius: 0.08 });
    s.addText(t, { x: bx + i * (bw + gap), y: dy, w: bw, h: 0.6, fontFace: SANS,
      fontSize: 13, bold: true, color: TEXT, align: "center", valign: "middle", margin: 0 });
    if (i < 2) s.addShape(pres.shapes.LINE, { x: bx + i * (bw + gap) + bw + 0.04, y: dy + 0.3,
      w: gap - 0.08, h: 0, line: { color: MUTED, width: 1.5, endArrowType: "triangle" } });
  });
  s.addText("One shot. No state. No world.", { x: M, y: 4.7, w: 5, h: 0.3,
    fontFace: MONO, fontSize: 12.5, color: "5A6B7C", margin: 0 });

  // right: four limits
  const rx = 6.1, rw = 6.6;
  const limits = [
    ["Stateless", "Every session restarts from zero — nothing carries over between turns."],
    ["Knowledge-frozen", "The model sees only its training data; gaps get filled by hallucination."],
    ["Brittle", "Results swing on exact wording; “magic phrases” don't transfer across models."],
    ["Passive", "One reply per turn — no goals, no plans, no autonomous loop."],
  ];
  limits.forEach(([lead, desc], i) => {
    const y = 1.75 + i * 1.25;
    row(s, rx, y, rw, lead, desc, PRIM_DIM);
    if (i < 3) hair(s, rx + 0.28, y + 0.95, rw - 0.28);
  });
  s.addNotes("The four walls: stateless, frozen knowledge, brittle, passive. Each one names the next era's job.");
}

// ============================================================
// SLIDE 5 — STAGE 02: WHY CONTEXT MATTERS
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 1); footer(s, 5);
  kicker(s, "STAGE 02 // CONTEXT ENGINEERING");
  title(s, "The Context Window Became the Workspace");

  // left: focal stat + rows
  s.addText("×500", { x: M, y: 1.75, w: 3.4, h: 1.15, fontFace: SANS, fontSize: 72,
    bold: true, color: PRIMARY, margin: 0 });
  s.addText("growth in usable context window,\n2020 → 2024", { x: 4.15, y: 2.0, w: 3.6, h: 0.8,
    fontFace: SANS, fontSize: 14, color: MUTED, margin: 0 });

  const why = [
    ["Working memory", "The window bounds what the agent can know right now — nothing else counts."],
    ["Composition", "Output quality = model capability × the quality of tokens you put in."],
    ["A new discipline", "The job shifts from one magic prompt to assembling the right context per step."],
  ];
  why.forEach(([lead, desc], i) => {
    const y = 3.45 + i * 1.1;
    row(s, M, y, 7.0, lead, desc, PRIMARY);
    if (i < 2) hair(s, M + 0.28, y + 0.9, 6.7);
  });

  // right: context-window growth cards
  const stats = [
    ["2K", "tokens · GPT-3 · 2020"],
    ["128K", "tokens · GPT-4 Turbo · 2023"],
    ["1M+", "tokens · Gemini 1.5 Pro · 2024"],
  ];
  const sx = 8.35, sw = 4.35;
  stats.forEach(([num, label], i) => {
    const y = 1.7 + i * 1.6;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx, y: y, w: sw, h: 1.25,
      fill: { color: PANEL }, line: { color: HAIR, width: 1 }, rectRadius: 0.1,
      shadow: shadow() });
    s.addText(num, { x: sx + 0.3, y: y + 0.12, w: 1.75, h: 1.0, fontFace: SANS,
      fontSize: 40, bold: true, color: i === 2 ? ACCENT : PRIMARY, valign: "middle", margin: 0 });
    s.addText(label, { x: sx + 2.2, y: y + 0.12, w: sw - 2.45, h: 1.0, fontFace: MONO,
      fontSize: 12, color: MUTED, valign: "middle", margin: 0 });
    if (i < 2) s.addShape(pres.shapes.LINE, { x: sx + sw / 2, y: y + 1.27, w: 0, h: 0.32,
      line: { color: MUTED, width: 1.5, endArrowType: "triangle" } });
  });

  s.addText("Source: public model documentation (OpenAI, Google DeepMind).",
    { x: M, y: 6.9, w: 7, h: 0.3, fontFace: MONO, fontSize: 12, color: "5A6B7C", margin: 0 });
  s.addNotes("Stage 2: capability is bounded by context. Window grew ~500x in four years — enough to treat context as the workspace.");
}

// ============================================================
// SLIDE 6 — STAGE 02: RAG / MEMORY / TOOL USE
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 1); footer(s, 6);
  kicker(s, "STAGE 02 // KEY TECHNOLOGIES");
  title(s, "Feeding the Window: RAG · Memory · Tool Use");

  const pw = 3.85, gap = 0.29, py = 1.6, ph = 4.85;
  const px = [M, M + pw + gap, M + 2 * (pw + gap)];
  const tags = ["RAG", "MEMORY", "TOOL USE"];

  px.forEach((x, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x, y: py, w: pw, h: ph,
      fill: { color: PANEL }, line: { color: HAIR, width: 1 }, rectRadius: 0.1, shadow: shadow() });
    s.addText(tags[i], { x: x + 0.3, y: py + 0.25, w: pw - 0.6, h: 0.4, fontFace: MONO,
      fontSize: 17, bold: true, color: PRIMARY, charSpacing: 3, margin: 0 });
  });

  const desc = [
    "Retrieve external knowledge on demand and inject it into the prompt — grounded answers instead of hallucinated ones.",
    "Persist state across turns: the window holds the session, a store holds the history, a policy decides what comes back.",
    "Let the model call functions, APIs, and code — results flow back into context as fresh observations.",
  ];
  desc.forEach((d, i) => {
    s.addText(d, { x: px[i] + 0.3, y: py + 1.02, w: pw - 0.6, h: 1.15, fontFace: SANS,
      fontSize: 13, color: MUTED, margin: 0 });
  });

  // mini diagrams inside each panel
  const boxLine = { color: PRIM_DIM, width: 1 };
  const smallBox = (x, y, w, h, t, col) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: PANEL2 },
      line: { color: col || HAIR, width: 1 }, rectRadius: 0.06 });
    s.addText(t, { x, y, w, h, fontFace: MONO, fontSize: 11, color: TEXT,
      align: "center", valign: "middle", margin: 0 });
  };
  const vArrow = (x, y, h) => s.addShape(pres.shapes.LINE, { x: x, y: y, w: 0, h: h,
    line: { color: MUTED, width: 1.2, endArrowType: "triangle" } });

  // RAG: query -> retrieve -> augment -> generate
  smallBox(px[0] + 0.55, py + 2.3, 2.75, 0.38, "user query");
  vArrow(px[0] + 1.925, py + 2.68, 0.22);
  smallBox(px[0] + 0.55, py + 2.9, 2.75, 0.38, "vector search");
  vArrow(px[0] + 1.925, py + 3.28, 0.22);
  smallBox(px[0] + 0.55, py + 3.5, 2.75, 0.38, "top-k docs");
  vArrow(px[0] + 1.925, py + 3.88, 0.22);
  smallBox(px[0] + 0.55, py + 4.1, 2.75, 0.38, "prompt + docs", PRIMARY);

  // MEMORY: window <-> store
  smallBox(px[1] + 0.35, py + 2.6, 1.45, 0.8, "short-term:\nthe window");
  smallBox(px[1] + 2.05, py + 2.6, 1.45, 0.8, "long-term:\nvector store");
  s.addShape(pres.shapes.LINE, { x: px[1] + 1.83, y: py + 2.76, w: 0.2, h: 0,
    line: { color: MUTED, width: 1.2, endArrowType: "triangle" } });
  s.addShape(pres.shapes.LINE, { x: px[1] + 1.83, y: py + 3.2, w: 0.2, h: 0, flipH: true,
    line: { color: MUTED, width: 1.2, endArrowType: "triangle" } });
  s.addText("recall policy decides what returns", { x: px[1] + 0.35, y: py + 3.62, w: 3.15, h: 0.35,
    fontFace: MONO, fontSize: 11, color: "5A6B7C", align: "center", margin: 0 });

  // TOOLS: decide -> call -> observe
  smallBox(px[2] + 0.55, py + 2.3, 2.75, 0.38, "model decides");
  vArrow(px[2] + 1.925, py + 2.68, 0.22);
  smallBox(px[2] + 0.55, py + 2.9, 2.75, 0.38, "function call");
  vArrow(px[2] + 1.925, py + 3.28, 0.22);
  smallBox(px[2] + 0.55, py + 3.5, 2.75, 0.38, "API / code");
  vArrow(px[2] + 1.925, py + 3.88, 0.22);
  smallBox(px[2] + 0.55, py + 4.1, 2.75, 0.38, "result → context", PRIMARY);

  const cites = ["Lewis et al., 2020", "MemGPT, 2023", "Toolformer, 2023"];
  cites.forEach((c, i) => {
    s.addText(c, { x: px[i] + 0.3, y: py + 0.68, w: pw - 0.6, h: 0.28, fontFace: MONO,
      fontSize: 12, color: "5A6B7C", margin: 0 });
  });
  s.addNotes("Three feeds for the window. RAG: retrieval. Memory: persistence. Tools: action results as observations.");
}

// ============================================================
// SLIDE 7 — STAGE 03: HARNESS ENGINEERING
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 2); footer(s, 7);
  kicker(s, "STAGE 03 // HARNESS ENGINEERING");
  title(s, "The Model Gets an Environment");

  s.addText("The harness is everything wrapped around the model — the loop, the tools, the sandbox, the permissions, and the interface.",
    { x: M, y: 1.65, w: 12.13, h: 0.65, fontFace: SANS, fontSize: 17, color: MUTED, margin: 0, italic: true });

  const steps = [
    ["2022 — 23", "Scripted chains", "LangChain, LlamaIndex: fixed pipelines where a human designs every step."],
    ["2023 — 24", "Agent loops", "ReAct generalized: the model itself picks the next action, turn by turn."],
    ["2025", "Coding harnesses", "Claude Code, Codex CLI: sandboxed shells, diffs, human-in-the-loop permissions."],
    ["2025 →", "Ambient harnesses", "Always-on agents wired into chat channels, devices, and org systems."],
  ];
  const bw = 2.78, gap = 0.33, by = 2.75, bh = 2.9;
  steps.forEach(([yr, name, d], i) => {
    const x = M + i * (bw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: by, w: bw, h: bh,
      fill: { color: PANEL }, line: { color: i === 3 ? ACCENT : HAIR, width: 1 },
      rectRadius: 0.1, shadow: shadow() });
    s.addText(yr, { x: x + 0.25, y: by + 0.25, w: bw - 0.5, h: 0.3, fontFace: MONO,
      fontSize: 12, color: i === 3 ? ACCENT : PRIMARY, bold: true, margin: 0 });
    s.addText(name, { x: x + 0.25, y: by + 0.62, w: bw - 0.5, h: 0.75, fontFace: SANS,
      fontSize: 18, bold: true, color: TEXT, margin: 0 });
    s.addText(d, { x: x + 0.25, y: by + 1.45, w: bw - 0.5, h: 1.3, fontFace: SANS,
      fontSize: 12.5, color: MUTED, margin: 0 });
    if (i < 3) s.addShape(pres.shapes.LINE, { x: x + bw + 0.03, y: by + bh / 2, w: gap - 0.06, h: 0,
      line: { color: MUTED, width: 1.5, endArrowType: "triangle" } });
  });

  s.addText("Framework value moved up the stack: from wiring calls, to managing context, to owning the whole runtime.",
    { x: M, y: 6.05, w: 12.13, h: 0.35, fontFace: MONO, fontSize: 12.5, color: "5A6B7C", margin: 0 });
  s.addNotes("Stage 3: the harness is the product. Chains → loops → coding harnesses → ambient, always-on harnesses.");
}

// ============================================================
// SLIDE 8 — REPRESENTATIVE PRODUCTS
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 2); footer(s, 8);
  kicker(s, "REPRESENTATIVE PRODUCTS");
  title(s, "Landmark Systems of Each Wave");

  const pw = 3.85, gap = 0.29, py = 1.95, ph = 4.7;
  const px = [M, M + pw + gap, M + 2 * (pw + gap)];

  // timeline strip behind card tops
  s.addShape(pres.shapes.LINE, { x: M + pw / 2, y: 1.55, w: 2 * (pw + gap), h: 0,
    line: { color: HAIR, width: 1.5, endArrowType: "triangle" } });

  const cards = [
    {
      year: "2023", name: "AutoGPT", tag: "The first taste of autonomy", col: PRIMARY,
      pts: [
        "Goal-driven loop: plan → act → self-critique, with no human in the loop.",
        "March 2023: among the fastest-growing repos in GitHub history.",
        "Also exposed the failure mode — drift without a real harness.",
      ],
    },
    {
      year: "2025", name: "ACPAgent", tag: "Harnesses learn to talk to each other", col: PRIMARY,
      pts: [
        "Speaks the Agent Client Protocol — a standard client ↔ agent interface.",
        "Any compliant editor or client can drive any compliant agent.",
        "Turns the harness into a pluggable, swappable surface.",
      ],
    },
    {
      year: "2025 → 26", name: "OpenClaw", tag: "The always-on personal agent", col: ACCENT,
      pts: [
        "Open-source agent living in your chat channels and terminal.",
        "A local gateway wires one LLM to APIs, tools, and a sandbox.",
        "Unit of use shifts from one-shot session to ambient service.",
      ],
    },
  ];

  cards.forEach((c, i) => {
    const x = px[i];
    s.addShape(pres.shapes.OVAL, { x: x + pw / 2 - 0.09, y: 1.46, w: 0.18, h: 0.18,
      fill: { color: c.col }, line: { color: BG, width: 1 } });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: py, w: pw, h: ph,
      fill: { color: PANEL }, line: { color: c.col === ACCENT ? ACCENT : HAIR, width: 1 },
      rectRadius: 0.1, shadow: shadow() });
    s.addText(c.year, { x: x + 0.3, y: py + 0.25, w: pw - 0.6, h: 0.35, fontFace: MONO,
      fontSize: 15, bold: true, color: c.col, margin: 0 });
    s.addText(c.name, { x: x + 0.3, y: py + 0.65, w: pw - 0.6, h: 0.5, fontFace: SANS,
      fontSize: 23, bold: true, color: TEXT, margin: 0 });
    s.addText(c.tag, { x: x + 0.3, y: py + 1.2, w: pw - 0.6, h: 0.6, fontFace: SANS,
      fontSize: 13, italic: true, color: MUTED, margin: 0 });
    c.pts.forEach((p, j) => {
      const y = py + 1.95 + j * 0.92;
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.32, y: y + 0.08, w: 0.08, h: 0.08,
        fill: { color: c.col } });
      s.addText(p, { x: x + 0.56, y: y - 0.06, w: pw - 0.9, h: 0.9, fontFace: SANS,
        fontSize: 12.5, color: TEXT, margin: 0 });
    });
  });
  s.addNotes("AutoGPT = ambition ahead of infrastructure. ACPAgent = standardization of harness interfaces. OpenClaw = always-on ambient agent.");
}

// ============================================================
// SLIDE 9 — COMPARISON MATRIX
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  tracker(s, 2); footer(s, 9);
  kicker(s, "COMPARISON");
  title(s, "What Changed Across the Three Eras");

  const hdr = (t, col) => ({ text: t, options: { fill: { color: PANEL }, color: col,
    bold: true, fontFace: SANS, fontSize: 14, align: "center", valign: "middle" } });
  const lab = t => ({ text: t, options: { fill: { color: PANEL2 }, color: MUTED,
    bold: true, fontFace: SANS, fontSize: 13, valign: "middle" } });
  const cell = (t, hot) => ({ text: t, options: { fill: { color: hot ? "1A1F1A" : "0F141C" },
    color: hot ? TEXT : "C4CFDA", fontFace: SANS, fontSize: 12.5, valign: "middle" } });

  const rows = [
    [hdr(""), hdr("01 · PROMPT"), hdr("02 · CONTEXT"), hdr("03 · HARNESS")],
    [lab("Focus"), cell("What you say"), cell("What the model sees"), cell("Where the model runs", true)],
    [lab("Unit of work"), cell("The prompt"), cell("The context window"), cell("The agent loop", true)],
    [lab("Key technologies"), cell("Few-shot, CoT, ReAct"), cell("RAG, memory, tool use"), cell("Sandbox, permissions, protocols", true)],
    [lab("Limit overcome"), cell("Raw capability needs steering"), cell("Stateless, frozen knowledge"), cell("Bounded, one-shot sessions", true)],
    [lab("Signature systems"), cell("GPT-3 prompting era"), cell("Long-context LLMs + RAG stacks"), cell("AutoGPT · ACPAgent · OpenClaw", true)],
  ];

  s.addTable(rows, { x: M, y: 1.7, w: 12.13, colW: [2.5, 3.2, 3.2, 3.2],
    rowH: [0.55, 0.78, 0.78, 0.78, 0.78, 0.78],
    border: { pt: 1, color: HAIR }, margin: 0.12, valign: "middle" });

  s.addText("Each era widens the last — prompts still matter inside contexts inside harnesses.",
    { x: M, y: 6.75, w: 11.3, h: 0.35, fontFace: MONO, fontSize: 12, color: "5A6B7C", margin: 0 });
  s.addNotes("Summary matrix. Emphasize nesting: nothing is discarded, each layer subsumes the last.");
}

// ============================================================
// SLIDE 10 — CLOSING
// ============================================================
{
  const s = pres.addSlide(); bg(s);
  s.addText("END // THE ROAD AHEAD", { x: M, y: 1.35, w: 8, h: 0.35, fontFace: MONO,
    fontSize: 14, color: PRIMARY, charSpacing: 5, bold: true, margin: 0 });

  s.addText("Intelligence moved out of the prompt,", { x: M, y: 2.15, w: 12.13, h: 0.6,
    fontFace: SANS, fontSize: 30, bold: true, color: MUTED, margin: 0 });
  s.addText("into the context,", { x: M, y: 2.8, w: 12.13, h: 0.6,
    fontFace: SANS, fontSize: 30, bold: true, color: PRIMARY, margin: 0 });
  s.addText("and finally into the harness.", { x: M, y: 3.45, w: 12.13, h: 0.65,
    fontFace: SANS, fontSize: 34, bold: true, color: ACCENT, margin: 0 });

  s.addText("The frontier question is no longer “what can the model do?” — it is “what environment do we give it?”",
    { x: M, y: 4.45, w: 11.5, h: 0.5, fontFace: SANS, fontSize: 16, italic: true, color: MUTED, margin: 0 });

  miniTimeline(s, 6.0);
  s.addNotes("Close: the evolution is a move up the stack — from words, to context, to environment. Invite questions.");
}

pres.writeFile({ fileName: "The-Evolution-of-AI-Agents.pptx" })
  .then(() => console.log("done"));
