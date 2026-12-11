// De reis: een kronkelend pad dat meegroeit met het scrollen, met haltes links en rechts.
// Zonder JavaScript, bij "minder beweging" of op smalle schermen blijft alles gewoon zichtbaar.

type Item = { key: string; kind: string; t: number; b: number; y: number; edge: number; el: HTMLElement };

const J = document.querySelector<HTMLElement>("[data-journey]");
if (J) init(J);

function init(J: HTMLElement) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = matchMedia("(max-width: 900px)");

  const svg = J.querySelector<SVGSVGElement>("#track-svg")!;
  const routes = svg.querySelectorAll<SVGPathElement>("[data-route]");
  const conn = svg.querySelector<SVGPathElement>("[data-conn]")!;
  const prog = svg.querySelector<SVGPathElement>("#track-progress")!;
  const dotsHost = J.querySelector<HTMLElement>("#track-dots")!;
  const runner = J.querySelector<HTMLElement>("#track-runner")!;
  const rn = runner.querySelector<SVGGElement>("#rn")!;
  const limbs: Record<string, SVGPolylineElement[]> = {};
  runner.querySelectorAll<SVGPolylineElement>("[data-limb]").forEach((el) => (limbs[el.dataset.limb!] ||= []).push(el));
  const heads = Array.from(runner.querySelectorAll<SVGCircleElement>("circle"));
  let facing = 1;
  const stops = Array.from(J.querySelectorAll<HTMLElement>("[data-node]"));
  const scenes = Array.from(J.querySelectorAll<HTMLElement>("[data-scenes-for]"));

  // Schud de volgorde van de sfeerbeelden bij elke halte
  scenes.forEach((s) => {
    const kids = Array.from(s.querySelectorAll<HTMLElement>("[data-scene]"));
    for (let i = kids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kids[i], kids[j]] = [kids[j], kids[i]];
    }
    kids.forEach((k, i) => (k.style.order = String(i)));
  });

  let items: Item[] = [];
  let dots: { el: HTMLElement; y: number }[] = [];
  let mode: "static" | "scroll" = "static";
  let totalLen = 0;
  let cx = 0;
  let raf = 0;
  const shown = new Set<string>();

  const setReveal = (key: string, on: boolean) => {
    const state = on ? "shown" : "hidden";
    J.querySelectorAll<HTMLElement>(`[data-key="${key}"], [data-scenes-for="${key}"]`).forEach((el) => (el.dataset.rv = state));
  };

  function showAll() {
    stops.forEach((el) => setReveal(el.dataset.key!, true));
    scenes.forEach((s) => s.classList.toggle("on", !reduce));
  }

  function measure() {
    if (narrow.matches) {
      mode = "static";
      runner.style.display = "none";
      showAll();
      return;
    }
    const W = J.offsetWidth;
    const H = J.offsetHeight;
    if (!W) return;
    cx = Math.round(W / 2);
    const A = 64;

    const pos = (el: HTMLElement) => {
      let x = 0;
      let y = 0;
      let e: HTMLElement | null = el;
      while (e && e !== J) {
        x += e.offsetLeft;
        y += e.offsetTop;
        e = e.offsetParent as HTMLElement | null;
      }
      return { x, y };
    };

    items = stops.map((el) => {
      const p = pos(el);
      const kind = el.dataset.node!;
      const side = kind === "L" || kind === "R";
      return {
        key: el.dataset.key!,
        kind,
        t: p.y,
        b: p.y + el.offsetHeight,
        y: Math.round(side ? p.y + 44 : p.y + el.offsetHeight / 2),
        edge: kind === "L" ? p.x + el.offsetWidth : p.x,
        el,
      };
    });
    if (!items.length) return;

    let d = `M ${cx} 0`;
    let py = 0;
    let s = 1;
    let c = "";
    items.forEach((it, i) => {
      const dy = it.y - py;
      // Eerste stuk is kort (van de bovenrand naar Halte 1): recht, anders ontstaat een kronkel
      if (i === 0) {
        d += ` L ${cx} ${it.y}`;
        py = it.y;
        if (it.kind === "L" || it.kind === "R") c += ` M ${cx} ${it.y} L ${Math.round(it.edge)} ${it.y}`;
        return;
      }
      d += ` C ${cx + s * A} ${Math.round(py + dy * 0.45)} ${cx + s * A} ${Math.round(it.y - dy * 0.45)} ${cx} ${it.y}`;
      s = -s;
      py = it.y;
      if (it.kind === "L" || it.kind === "R") c += ` M ${cx} ${it.y} L ${Math.round(it.edge)} ${it.y}`;
    });

    svg.setAttribute("width", String(W));
    svg.setAttribute("height", String(H));
    routes.forEach((r) => r.setAttribute("d", d));
    conn.setAttribute("d", c || "M0 0");

    dotsHost.replaceChildren();
    dots = items
      .filter((i) => i.kind === "L" || i.kind === "R")
      .map((i) => {
        const el = document.createElement("div");
        el.className = "track";
        el.setAttribute("aria-hidden", "true");
        el.style.cssText = `position:absolute;left:${cx - 11}px;top:${i.y - 11}px;width:22px;height:22px;border-radius:50%;box-sizing:border-box;z-index:1;transition:background 300ms ease`;
        dotsHost.appendChild(el);
        return { el, y: i.y };
      });

    mode = reduce || innerHeight >= document.documentElement.scrollHeight * 0.9 ? "static" : "scroll";
    totalLen = prog.getTotalLength();
    prog.style.strokeDasharray = String(totalLen || 1);
    track();
  }

  // Zet de loper in de houding die hoort bij de afgelegde afstand over het pad (heen en terug scrollen = heen en terug rennen)
  const rad = Math.PI / 180;
  function pose(len: number) {
    const STRIDE = 78; // pad-pixels per volledige pas (links + rechts)
    const ph = -(len / STRIDE) * 2 * Math.PI; // minus: de benen gaan vooruit als je omlaag scrolt
    const hip = { x: 30, y: 38 };
    const sh = { x: 35, y: 22 }; // schouder: romp leunt licht naar voren
    const pt = (o: { x: number; y: number }, l: number, a: number) => ({ x: o.x + l * Math.sin(a * rad), y: o.y + l * Math.cos(a * rad) });
    const str = (...p: { x: number; y: number }[]) => p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");

    const leg = (p: number) => {
      const t = 42 * Math.sin(p); // bovenbeen t.o.v. verticaal, positief = naar voren
      const flex = 12 + 62 * Math.max(0, Math.sin(p - 1.1)); // knie klapt om bij het naar voren zwaaien
      const knee = pt(hip, 11, t);
      return str(hip, knee, pt(knee, 11, t - flex));
    };
    const arm = (p: number) => {
      const u = -40 * Math.sin(p);
      const elbow = pt(sh, 8, u);
      return str(sh, elbow, pt(elbow, 8, u + 85));
    };
    const set = (k: string, v: string) => limbs[k]?.forEach((e) => e.setAttribute("points", v));
    set("legF", leg(ph));
    set("legB", leg(ph + Math.PI));
    set("armF", arm(ph + Math.PI));
    set("armB", arm(ph));
    set("torso", str(hip, sh));
    const head = { x: 38.5, y: 14 };
    heads.forEach((h) => {
      h.setAttribute("cx", String(head.x));
      h.setAttribute("cy", String(head.y));
    });
    rn.setAttribute("transform", `translate(0 ${(-2.2 * Math.abs(Math.sin(ph))).toFixed(2)})`);
  }

  function track() {
    if (!items.length || !totalLen) return;
    const stat = mode === "static";
    const rect = J.getBoundingClientRect();
    const sc = rect.width / (J.offsetWidth || 1) || 1;
    const drawY = stat ? 1e9 : (innerHeight * 0.6 - rect.top) / sc;
    const showY = stat ? 1e9 : (innerHeight * 0.88 - rect.top) / sc;

    // Hoe ver het pad getekend is: zoek het punt op het pad dat bij drawY hoort
    let lo = 0;
    let hi = totalLen;
    if (drawY >= items[items.length - 1].y) lo = totalLen;
    else if (drawY > 0) {
      for (let k = 0; k < 22; k++) {
        const m = (lo + hi) / 2;
        if (prog.getPointAtLength(m).y < drawY) lo = m;
        else hi = m;
      }
    }
    prog.style.strokeDashoffset = String(Math.max(0, totalLen - lo));

    items.forEach((it) => {
      if (stat) setReveal(it.key, true);
      else if (!shown.has(it.key)) {
        const on = it.t < showY;
        if (on) shown.add(it.key);
        setReveal(it.key, on);
      }
      const sc2 = J.querySelector<HTMLElement>(`[data-scenes-for="${it.key}"]`);
      if (sc2) sc2.classList.toggle("on", !reduce && (stat || (drawY > it.t - 160 && drawY < it.b + 80)));
    });

    dots.forEach((d) => {
      const on = stat || d.y <= drawY;
      d.el.style.background = on ? "#009C82" : "#FFFFFF";
      d.el.style.border = on ? "4px solid #FFFFFF" : "3px solid #AFB1B3";
    });

    const show = !stat && drawY > 0 && lo < totalLen - 1;
    runner.style.display = show ? "block" : "none";
    if (show) {
      const pt = prog.getPointAtLength(lo);
      runner.style.left = `${pt.x - 32}px`;
      runner.style.top = `${pt.y - 32}px`;
      // Kijk in de looprichting (links of rechts)
      const ahead = prog.getPointAtLength(Math.min(totalLen, lo + 6));
      const back = prog.getPointAtLength(Math.max(0, lo - 6));
      if (ahead.x - back.x > 0.5) facing = 1;
      else if (ahead.x - back.x < -0.5) facing = -1;
      runner.style.transform = facing < 0 ? "scaleX(-1)" : "";
      pose(lo);
    }
  }

  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      track();
    });
  };

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", measure);
  narrow.addEventListener("change", measure);
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(J);
  document.fonts?.ready.then(measure);
  addEventListener("load", measure);
  measure();
}
