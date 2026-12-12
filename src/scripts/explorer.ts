import { lenses, type NetNode } from "../data/network";

const ZOOM = 2; // zoomniveau na een klik op een cirkel
const CX = 450;
const CY = 320;

const world = document.getElementById("world") as HTMLElement;
const panel = document.getElementById("panel") as HTMLElement;
const crumb = document.getElementById("crumb") as HTMLElement;
const lensButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-lens]"));

let lensKey = Object.keys(lenses)[0];
let selId: string | null = null; // aangeklikt: inzoomen + infopaneel
let hoverId: string | null = null; // aangewezen met de muis: alleen infopaneel
let shownId: string | null | undefined; // welk paneel nu getekend is

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function layout() {
  const lens = lenses[lensKey];
  const themas = lensKey === "themas";
  const R = themas ? 210 : 230;
  const size = themas ? 150 : 132;
  const n = lens.items.length;
  const nodes = lens.items.map((it, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { ...it, x: Math.round(CX + R * Math.cos(a)), y: Math.round(CY + R * Math.sin(a)) };
  });
  return { lens, R, size, nodes };
}

function drawWorld() {
  const { lens, R, size, nodes } = layout();
  const lines = nodes
    .map((n) => `<line x1="${CX}" y1="${CY}" x2="${n.x}" y2="${n.y}" stroke="#686B6E" stroke-width="2" stroke-dasharray="6 7"/>`)
    .join("");
  const buttons = nodes
    .map(
      (n) =>
        `<button type="button" class="node" data-id="${n.id}" style="position:absolute;left:${n.x - size / 2}px;top:${n.y - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;border:0;background:${n.color};color:${n.ink};font-family:'Outfit Variable',Arial,sans-serif;font-weight:700;font-size:16px;line-height:1.15;padding:12px;box-sizing:border-box;hyphens:manual"><span style="display:block;font-size:12px;font-weight:600;opacity:.85;margin-bottom:4px">${esc(n.sub || lens.kicker)}</span>${esc(n.label)}</button>`,
    )
    .join("");
  world.innerHTML =
    `<svg aria-hidden="true" viewBox="0 0 1180 640" style="position:absolute;inset:0;width:1180px;height:640px"><circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#686B6E" stroke-opacity=".45" stroke-width="1.5"/>${lines}</svg>` +
    `<button type="button" class="node" data-id="" aria-label="MOVE-hub, terug naar overzicht" style="position:absolute;left:${CX - 75}px;top:${CY - 75}px;width:150px;height:150px;border-radius:50%;border:0;background:linear-gradient(135deg,#0077B3,#009C82);color:#fff;font-family:'Outfit Variable',Arial,sans-serif;font-weight:700;font-size:22px">MOVE-hub</button>` +
    buttons;
}

function drawPanel(sel: (NetNode & { x: number; y: number }) | null) {
  if (!sel) {
    panel.innerHTML = "";
    return;
  }
  const lens = lenses[lensKey];
  const tags = sel.tags
    .map((t) => `<span style="font-family:'Outfit Variable',Arial,sans-serif;font-weight:600;font-size:14px;background:#fff;border:1.5px solid #AFB1B3;border-radius:999px;padding:6px 14px">${esc(t)}</span>`)
    .join("");
  const partners = sel.partners
    .map((p) => `<div style="display:flex;align-items:center;gap:12px;background:#fff;border-radius:999px;padding:8px 16px 8px 8px"><span aria-hidden="true" style="width:32px;height:32px;border-radius:50%;background:#F0F1F2;border:2px dashed #686B6E;box-sizing:border-box"></span><span style="font-size:15px">${esc(p)}</span></div>`)
    .join("");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const video = sel.video
    ? `<video src="${esc(sel.video.src)}" poster="${esc(sel.video.poster)}" ${reduce ? "" : "autoplay"} muted loop playsinline preload="metadata" aria-label="${esc(sel.video.label)}" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:20px;flex:none;background:#1E2328"></video>`
    : "";
  panel.innerHTML = `<div class="card-in" style="position:absolute;right:28px;top:28px;bottom:28px;width:420px;background:#F7F8F8;border-radius:28px;padding:28px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;overflow-y:auto">
    ${video}
    <div style="display:flex;align-items:center;gap:12px"><div aria-hidden="true" style="width:20px;height:20px;border-radius:50%;background:${sel.color}"></div><p style="margin:0;font-family:'Outfit Variable',Arial,sans-serif;font-weight:600;font-size:14px;color:#686B6E;text-transform:uppercase;letter-spacing:.06em">${esc(sel.sub || lens.kicker)}</p></div>
    <h3 style="margin:0;font-family:'Outfit Variable',Arial,sans-serif;font-weight:700;font-size:30px;line-height:1.15;color:#002C5F">${esc(sel.label.replace("­", ""))}</h3>
    <p style="margin:0;font-size:16px;line-height:1.6">${esc(sel.text)}</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px">${tags}</div>
    <p style="margin:8px 0 0;font-family:'Outfit Variable',Arial,sans-serif;font-weight:700;font-size:16px;color:#002C5F">Partners en projecten</p>
    <div style="display:flex;flex-direction:column;gap:8px">${partners}</div>
    <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:auto">
      <a href="#contact" style="font-family:'Outfit Variable',Arial,sans-serif;font-weight:700;font-size:15px;color:#fff;background:#002C5F;border-radius:999px;padding:12px 22px;text-decoration:none">Neem contact op</a>
      <button type="button" data-id="" style="font-family:'Outfit Variable',Arial,sans-serif;font-weight:700;font-size:15px;color:#002C5F;background:transparent;border:2px solid #002C5F;border-radius:999px;padding:10px 20px;cursor:pointer">Terug naar overzicht</button>
    </div>
  </div>`;
}

function update() {
  const { lens, nodes } = layout();
  const zoom = nodes.find((n) => n.id === selId) ?? null;
  const showId = selId ?? hoverId;
  const sel = nodes.find((n) => n.id === showId) ?? null;

  world.style.transform = zoom
    ? `translate(${260 - ZOOM * zoom.x}px, ${320 - ZOOM * zoom.y}px) scale(${ZOOM})`
    : "translate(0px, 0px) scale(1)";
  world.querySelectorAll<HTMLButtonElement>("button[data-id]").forEach((b) => {
    if (b.dataset.id) b.style.border = b.dataset.id === showId ? "4px solid #F7F8F8" : "0";
  });
  lensButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lens === lensKey)));
  crumb.textContent = `Netwerk  ›  ${lens.label}` + (sel ? `  ›  ${sel.label.replace("­", "")}` : "");
  // alleen opnieuw tekenen als er een ander paneel moet staan, anders begint de video steeds opnieuw
  if (shownId !== (sel?.id ?? null)) {
    shownId = sel?.id ?? null;
    drawPanel(sel);
  }
}

// Op smalle schermen scrolt de verkenner zijwaarts: naar de kaart in het midden, of naar de infokaart rechts.
const scroller = document.getElementById("stage")!.parentElement as HTMLElement;
function scrollStage(toPanel: boolean) {
  if (scroller.scrollWidth <= scroller.clientWidth) return;
  const left = toPanel ? scroller.scrollWidth : Math.max(0, CX - scroller.clientWidth / 2);
  scroller.scrollTo({ left, behavior: toPanel ? "smooth" : "auto" });
}

function select(id: string | null) {
  selId = id || null;
  hoverId = null;
  update();
  scrollStage(!!selId);
}

document.getElementById("stage")!.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-id]");
  if (b) select(b.dataset.id || null);
});
// Met de muis over een cirkel: het infopaneel verschijnt al, zonder in te zoomen. Klikken zoomt in.
world.addEventListener("pointerover", (e) => {
  if ((e as PointerEvent).pointerType !== "mouse" || selId) return;
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-id]");
  if (!b || !b.dataset.id || b.dataset.id === hoverId) return;
  hoverId = b.dataset.id;
  update();
});
lensButtons.forEach((b) =>
  b.addEventListener("click", () => {
    lensKey = b.dataset.lens!;
    selId = null;
    hoverId = null;
    drawWorld();
    update();
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && selId) select(null);
});

drawWorld();
update();
scrollStage(false);
