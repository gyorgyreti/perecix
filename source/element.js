/* <perecix-logo>: the Perecix logo as a custom element. No dependencies, works in any front end.
   Made by source/build.py from source/element.js: change that, not web/perecix-logo.js. */
const G = /*DATA*/null;
const STATUS = ["default", "ok", "offline", "loading", "updating", "warning", "error", "paused"];
const CSS = `
:host{display:inline-block;width:12em;vertical-align:middle;--i:var(--perecix-ink,#141414);--d:var(--perecix-dot,#1FA971)}
:host([variant]:not([variant=logo])){width:3em}
:host([hidden]){display:none}
@media(prefers-color-scheme:dark){:host(:not([theme=light])){--i:var(--perecix-ink,#F2F2EF);--d:var(--perecix-dot,#3CCB8B)}}
:host([theme=dark]){--i:var(--perecix-ink,#F2F2EF);--d:var(--perecix-dot,#3CCB8B)}
svg{display:block;width:100%;height:auto;overflow:visible}
.l{fill:none;stroke:var(--i);stroke-linecap:round;stroke-linejoin:round}
.i{fill:var(--i)}.d{fill:var(--d)}.r{fill:none;stroke:var(--d)}.g{fill:#8D8F8C}
.w{fill:#E9A32B}.e{fill:#E04545}
.t path{transition:fill .35s}.t{transition:opacity .35s}.f{opacity:.25}
.s{animation:s 1.1s linear infinite}.b{animation:b 1.2s infinite}.b1{animation-delay:.2s}.b2{animation-delay:.4s}
@keyframes s{to{transform:rotate(360deg)}}@keyframes b{50%{opacity:.25}}
@media(prefers-reduced-motion:reduce){.s,.b{animation:none}.t,.t path{transition:none}}`;

const {sin, cos, exp, max, min, PI} = Math;
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (t, a, b) => { const x = max(0, min(1, (t - a) / (b - a))); return x * x * x * (x * (6 * x - 15) + 10); };
const f = n => +n.toFixed(2);
const on = v => v !== null && v !== false && v !== "false";

function make(tag, attrs = {}, ...inside) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  e.append(...inside);
  return e;
}

/* the rope of the pretzel: G.rope holds x, y and the length so far for every point */
function at(s) {
  const p = G.rope; let a = 0, b = p.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; p[m][2] <= s ? a = m : b = m; }
  const k = max(0, min(1, (s - p[a][2]) / (p[b][2] - p[a][2])));
  return [lerp(p[a][0], p[b][0], k), lerp(p[a][1], p[b][1], k), a];
}
function piece(lo, hi, from, head) {
  const a = max(from, lo), b = min(head, hi);
  if (b - a <= .05) return "";
  const p = at(a), q = at(b), pts = [p, ...G.rope.slice(p[2] + 1, q[2] + 1), q];
  return "M" + pts.map(v => f(v[0]) + " " + f(v[1])).join("L");
}
function travel(t, t0, up, dist, down) {   // smooth start and stop, even speed between
  t -= t0; const V = G.V, full = dist / V - (up + down) / 2, I = (x, d) => V * (x / 2 - d * sin(PI * x / d) / (2 * PI));
  if (t <= 0) return 0;
  if (t < up) return I(t, up);
  if (t < up + full) return V * (up / 2 + t - up);
  const z = t - up - full;
  return z < down ? V * (up / 2 + full + down / 2) - I(down - z, down) : dist;
}

const STILL = "M52 52L148 148M52 148L80 120";

/* The dot. Every status is three rounded shapes that may lie on each other, so any status can turn into any other.
   A shape: the corners of its core, how far the rounding goes around it, and the radius of its hole. */
const round = (x, r, hole = 0) => ({x, core: [[0, 0]], r, hole});
const bar = x => ({x, core: [[-1, -11], [1, -11], [1, 11], [-1, 11]], r: 4, hole: 0});
const all = shape => [shape, shape, shape];
const LOOK = {   // shapes, colour, faint, arc
  default: [all(round(0, 13)), "d"],
  ok: [all(round(0, 17)), "d"],
  offline: [all(round(0, 16, 10)), "g"],
  loading: [all(round(0, 16.5, 9.5)), "d", true, 1],
  updating: [[round(-17, 6.5), round(0, 6.5), round(17, 6.5)], "d"],
  warning: [all({x: 0, core: [[0, -14], [15, 12], [-15, 12]], r: 3.5, hole: 0}), "w"],
  error: [all({x: 0, core: [[0, -11.3], [11.3, 0], [0, 11.3], [-11.3, 0]], r: 6, hole: 0}), "e"],
  paused: [[bar(-9), bar(9), bar(9)], "g"],
};
const RAYS = 72, TURN = .7;   // points of an outline, seconds of a change

function distance(core, x, y) {   // from a point to a convex core, negative inside
  if (core.length === 1) return Math.hypot(x, y);
  let near = Infinity, inside = true;
  core.forEach(([ax, ay], i) => {
    const [bx, by] = core[(i + 1) % core.length], ex = bx - ax, ey = by - ay, k = max(0, min(1, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey)));
    near = min(near, Math.hypot(x - ax - k * ex, y - ay - k * ey));
    if (ex * (y - ay) - ey * (x - ax) < 0) inside = false;
  });
  return inside ? -near : near;
}
const outline = ({x, core, r, hole}) => {   // [radius of the hole, centre, x, y, x, y, ...]
  const o = [hole, x];
  for (let i = 0; i < RAYS; i++) {
    const a = 2 * PI * i / RAYS, c = cos(a), s = sin(a); let lo = 0, hi = 40;
    for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2; distance(core, m * c, m * s) < r ? lo = m : hi = m; }
    o.push(x + lo * c, lo * s);
  }
  return o;
};
const cache = {}, outlines = status => cache[status] ??= LOOK[status][0].map(outline);
const spring = t => t < 1 ? 1 - exp(-7 * t) * (cos(7 * t) + sin(7 * t)) : 1;   // starts softly, goes a little too far, then back

class Dot {
  #raf = 0; #blobs = [0, 1, 2].map(() => make("path")); #shapes = make("g", {class: "t"}, ...this.#blobs); #now;
  #arc = make("path", {d: "M0 -13A13 13 0 0 1 13 0", class: "r", "stroke-width": 7, "stroke-linecap": "round", pathLength: 1});
  #turn = make("g", {}, this.#arc);
  #inner = make("g", {}, this.#shapes, this.#turn); #gap = []; #cutout; #line; #app; #rest = [0, 0];
  /* app: at rest its dot sits in the gap of its line; for a status it goes inside, and the line closes behind it */
  constructor(status, attrs, app) {
    this.g = make("g", {...attrs, part: "dot"}, this.#inner);
    if (app) {
      this.#rest = [app.dot[0] - app.status[0], app.dot[1] - app.status[1]];
      this.#gap = app.gap.map(d => make("path", {d, class: "l", "stroke-width": 13, pathLength: 1}));
      this.#app = app; this.#line = make("path", {class: "l", "stroke-width": 13});
      this.lines = make("g", {}, this.#line, ...this.#gap);
      if (app.junction) {
        // Clear the branch behind hollow and split indicators on any background.
        const id = "junction" + ++count;
        this.#cutout = make("circle", {cx: app.status[0], cy: app.status[1], fill: "black"});
        this.lines.prepend(make("defs", {}, make("mask", {id},
          make("rect", {width: 200, height: 200, fill: "white"}), this.#cutout)));
        this.#line.setAttribute("mask", `url(#${id})`);
      }
    }
    this.to(status, false);
  }
  #goal(status) {
    const rest = status === "default";
    return {o: outlines(status), arc: LOOK[status][3] ?? 0, seen: [1, 1, 1], at: rest ? this.#rest : [0, 0], shut: rest ? 0 : 1};
  }

  to(status, move = true) {
    const [, colour, faint, arc = 0] = LOOK[status], goal = this.#goal(status);
    const from = this.#now && {...this.#now, seen: this.#blobs.map(b => +getComputedStyle(b).opacity)};
    cancelAnimationFrame(this.#raf); this.#raf = 0;
    this.#shapes.setAttribute("class", faint ? "t f" : "t");
    this.#blobs.forEach(b => b.setAttribute("class", colour));
    if (arc) this.#turn.setAttribute("class", "s");
    const end = () => {
      this.#raf = 0; this.#draw(goal);
      if (!arc) this.#turn.removeAttribute("class");
      if (status === "updating") this.#blobs.forEach((b, i) => { b.removeAttribute("opacity"); b.setAttribute("class", `${colour} b b${i}`); });
    };
    if (!move || !from) { end(); return; }
    let start;
    const step = now => {
      start ??= now; const t = (now - start) / 1000 / TURN;
      if (t >= 1) { end(); return; }
      this.#draw(mix(from, goal, t)); this.#raf = requestAnimationFrame(step);
    };
    this.#draw(from); this.#raf = requestAnimationFrame(step);
  }
  /** One picture of a change, for tests: t from 0 to 1. */
  static between(a, b, t, name) {
    const app = G.apps[name], dot = new Dot(b, {transform: `translate(${app.status})`}, app);
    dot.#draw(mix(dot.#goal(a), dot.#goal(b), t)); return dot;
  }
  #draw(v) {
    this.#now = v;
    let transform = `translate(${f(v.at[0])} ${f(v.at[1])})`;
    if (this.#cutout) {
      const near = 1 - smooth(Math.hypot(...v.at), 0, 40);
      this.#cutout.setAttribute("r", f(this.#app.junction * near));
      transform += ` scale(${f(lerp(1, .72, near))})`;
    }
    this.#inner.setAttribute("transform", transform);
    for (const g of this.#gap) { g.setAttribute("stroke-dasharray", `${f(v.shut)} 2`); g.setAttribute("opacity", v.shut < .02 || v.shut === 1 ? 0 : 1); }
    this.#line?.setAttribute("d", v.shut === 1 ? this.#app.whole : this.#app.line);
    this.#blobs.forEach((b, i) => {
      const [hole, x, ...p] = v.o[i]; let d = "M";
      for (let k = 0; k < p.length; k += 2) d += (k ? "L" : "") + f(p[k]) + " " + f(p[k + 1]);
      if (hole > .05) d += `ZM${f(x + hole)} 0A${f(hole)} ${f(hole)} 0 1 0 ${f(x - hole)} 0A${f(hole)} ${f(hole)} 0 1 0 ${f(x + hole)} 0`;
      b.setAttribute("d", d + "Z"); b.setAttribute("opacity", f(v.seen[i]));
    });
    this.#arc.setAttribute("stroke-dasharray", `${f(v.arc)} 2`); this.#arc.setAttribute("opacity", v.arc < .02 ? 0 : 1);
  }
}
function mix(a, b, t) {
  const k = spring(t), e = smooth(t, 0, .8), open = (v, w) => lerp(v, w, w > v ? smooth(t, .1, .6) : smooth(t, 0, .25));   // a ring closes before it splits
  return {o: a.o.map((p, i) => p.map((v, j) => j ? lerp(v, b.o[i][j], k) : open(v, b.o[i][0]))),
    arc: open(a.arc, b.arc), at: a.at.map((v, i) => lerp(v, b.at[i], k)),
    shut: lerp(a.shut, b.shut, b.shut > a.shut ? smooth(t, .18, .4) : smooth(t, 0, .22)), seen: a.seen.map((v, i) => lerp(v, b.seen[i], e))};
}

let sheet, count = 0;
const Base = globalThis.HTMLElement ?? class {};   // so that a server can import the file too

export class PerecixLogo extends Base {
  static between = Dot.between;
  /** One more app's mark: {line, whole, gap: [path, ...], dot: [x, y], status: [x, y]}, drawn in 200 by 200. */
  static add(name, shape) { G.apps[name] = shape; }
  static has(name) { return name === "app" || Object.hasOwn(G.apps, name); }
  static observedAttributes = ["variant", "status", "intro"];
  #root; #raf = 0; #played = false; #parts; #name; #dot;

  connectedCallback() {
    if (!this.#root) {
      this.#root = this.attachShadow({mode: "open"});
      try {
        if (!sheet) { sheet = new CSSStyleSheet(); sheet.replaceSync(CSS); }
        this.#root.adoptedStyleSheets = [sheet];
      } catch { const s = document.createElement("style"); s.textContent = CSS; this.#root.append(s); }
      for (const p of ["variant", "status", "theme", "intro"])   // set by a framework before the element was known
        if (Object.hasOwn(this, p)) { const v = this[p]; delete this[p]; this[p] = v; }
    }
    if (!this.hasAttribute("role")) this.setAttribute("role", "img");
    this.#label();
    if (this.intro && !this.#played) this.replay(); else if (!this.#raf) this.#still();
  }
  #label() {   // an aria-label given by the app stays
    const now = this.getAttribute("aria-label"), v = this.variant;
    if (now !== null && now !== this.#name) return;
    this.#name = PerecixLogo.has(v) ? "Perecix " + v[0].toUpperCase() + v.slice(1) : "Perecix";
    this.setAttribute("aria-label", this.#name);
  }
  disconnectedCallback() { cancelAnimationFrame(this.#raf); this.#raf = 0; }
  attributeChangedCallback(name, before, now) {
    if (!this.#root || before === now) return;
    if (name === "intro") { if (on(now) && !on(before)) this.replay(); return; }
    if (name === "variant") {
      this.#label();
      if (this.#raf) { if (G.apps[this.variant]) { cancelAnimationFrame(this.#raf); this.#raf = 0; this.#over(); } else this.#moving(); }
    }
    if (this.#raf) return;   // the intro shows it at its end
    if (name === "status" && this.#dot) this.#dot.to(this.#look(), !matchMedia("(prefers-reduced-motion:reduce)").matches);
    else this.#still();
  }
  #look() { const s = this.status; return s === "default" && !G.apps[this.variant] ? "ok" : s; }   // the dot of the logo is the big one

  get variant() { const v = this.getAttribute("variant"); return v === "mark" || PerecixLogo.has(v) ? v : "logo"; }
  set variant(v) { this.#set("variant", v); }
  get status() { const s = this.getAttribute("status"); return STATUS.includes(s) ? s : "default"; }
  set status(v) { this.#set("status", v); }
  get theme() { return this.getAttribute("theme") ?? "auto"; }
  set theme(v) { this.#set("theme", v); }
  get intro() { return on(this.getAttribute("intro")); }
  set intro(v) { this.#set("intro", v === true ? "" : v); }
  #set(name, v) { v == null || v === false ? this.removeAttribute(name) : this.setAttribute(name, v); }

  /** Plays the intro from the start. "introend" is sent when it is over (almost at once if the user asked for less motion, and for the app icons, which do not move). */
  replay() {
    if (!this.isConnected) return;
    cancelAnimationFrame(this.#raf); this.#played = true;
    if (G.apps[this.variant] || matchMedia("(prefers-reduced-motion:reduce)").matches) { this.#still(); this.#raf = 0; setTimeout(() => this.#over(), 100); return; }   // later, so that the app is already listening
    this.#moving(); this.draw(0); let start;
    const step = now => {
      start ??= now; const t = (now - start) / 1000;
      if (t < G.end) { this.draw(t); this.#raf = requestAnimationFrame(step); return; }
      this.#raf = 0; this.#still(); this.#over();
    };
    this.#raf = requestAnimationFrame(step);
  }
  #over() { this.dispatchEvent(new CustomEvent("introend", {bubbles: true, composed: true})); }

  #show(mark) {
    const logo = this.variant === "logo", word = [], svg = make("svg", {viewBox: logo ? "40 40 540 190" : "0 0 200 200", "aria-hidden": "true"});
    if (logo) {
      for (const [d, dot] of G.letters) {
        const g = make("g", {}, make("path", {d, class: "l", "stroke-width": G.stroke}));
        if (dot) g.append(make("circle", {cx: dot, cy: -60.5, r: 6.6, class: "i"}));
        word.push(g);
      }
      svg.append(make("g", {transform: `translate(${G.left} ${G.base}) scale(${G.size})`}, ...word));
    }
    svg.append(mark);
    this.#root.querySelector("svg")?.remove(); this.#root.append(svg);
    return word;
  }
  #place(t) {
    if (this.variant === "mark" || this.variant === "app") return "translate(0 0)";
    const s = smooth(t, G.TE - .5, G.TE + .5), k = lerp(.9, G.mark, s);
    return `translate(${f(lerp(310, G.x, s) - 100 * k)} ${f(lerp(150, G.y, s) - 100 * k)}) scale(${k.toFixed(4)})`;
  }
  #still() {
    this.#parts = null;
    const app = G.apps[this.variant];
    if (app) {
      this.#dot = new Dot(this.#look(), {transform: `translate(${app.status})`}, app);
      this.#show(make("g", {}, this.#dot.lines, this.#dot.g));
      return;
    }
    this.#show(make("g", {transform: this.#place(99)}, make("path", {d: STILL, class: "l", "stroke-width": 22}),
      (this.#dot = new Dot(this.#look(), {transform: `translate(138 62) scale(${19 / 17})`})).g));
  }
  #moving() {
    this.#dot = null;
    const id = "perecix" + ++count, box = {maskUnits: "userSpaceOnUse", x: -60, y: -60, width: 320, height: 320};
    const line = () => make("path", {class: "l", "stroke-width": 22}), gap = () => make("path", {fill: "none", stroke: "#000", "stroke-width": 33, "stroke-linejoin": "round"});
    const p = [line(), gap(), gap(), line(), line(), gap(), line()], hole = [...G.salt, G.DOT].map(() => make("circle", {fill: "#000"}));
    const mask = (n, ...what) => make("mask", {id: id + n, ...box}, make("rect", {x: -60, y: -60, width: 320, height: 320, fill: "#fff"}), ...what);
    const cut = (n, ...what) => make("g", {mask: `url(#${id + n})`}, ...what);
    const ring = make("circle", {cx: 138, cy: 62, class: "r", "stroke-width": 5}), dot = make("circle", {cx: 138, cy: 62, class: "d"});
    const mark = make("g", {}, make("defs", {}, mask("a", p[1], p[2]), mask("b", p[5]), mask("c", ...hole)),
      cut("c", cut("b", cut("a", p[0]), p[3], p[4]), p[6]), ring, dot);
    this.#parts = {p, hole, ring, dot, mark, word: this.#show(mark)};
  }
  /** One picture of the intro, t in seconds. */
  draw(t) {
    if (!this.#parts) this.#moving();
    const {p, hole, ring, dot, mark, word} = this.#parts, {TOT, SHORT, LAST, A, B, L1, L2, DOT, T0, TS, TE, OV, tC} = G;
    const h = travel(t, T0, .2, TOT, OV), tl = SHORT + travel(t, TS, OV, LAST - SHORT, .6), set = (e, k, v) => e.setAttribute(k, v);
    [[A, B, tl], [0, min(L1, SHORT), 0], [SHORT, L1, tl], [0, SHORT, 0], [SHORT, A, tl], [L2, TOT, tl], [B, TOT, tl]]
      .forEach(([lo, hi, from], i) => set(p[i], "d", t > T0 ? piece(lo, hi, from, h) : ""));
    G.salt.forEach((s, i) => { const [x, y] = at(s); set(hole[i], "cx", f(x)); set(hole[i], "cy", f(y)); set(hole[i], "r", f(3.3 * smooth(h - s, 8, 45) * smooth(s - tl, 10, 45))); });
    const w = t - tC, z = t - TE, seen = smooth(w, 0, .12);
    let r = w > 0 ? lerp(3.3, 19, 1 - exp(-7 * w) * cos(15 * w)) : 3.3 * smooth(h - DOT, 8, 45), wave = 0;
    if (w > 0 && z > 0) r += 3.2 * sin(PI * min(1, z / .32));
    for (const t0 of [tC + .12, TE + .02]) {
      const u = (t - t0) / .75;
      if (u > 0 && u < 1) { wave = .55 * (1 - u) ** 1.5; set(ring, "r", f(lerp(17, 46, 1 - (1 - u) ** 2.5))); }
    }
    const last = hole[hole.length - 1]; set(last, "cx", 138); set(last, "cy", 62); set(last, "r", seen < 1 ? f(r) : 0);
    set(ring, "opacity", wave.toFixed(3)); set(dot, "r", f(r)); set(dot, "opacity", seen.toFixed(3)); set(mark, "transform", this.#place(t));
    word.forEach((g, i) => { const a = TE - .12 + i * .07; set(g, "opacity", smooth(t, a, a + .42).toFixed(3)); });
  }
}

if (globalThis.customElements && !customElements.get("perecix-logo")) customElements.define("perecix-logo", PerecixLogo);
