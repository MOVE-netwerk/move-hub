// Zijtak bij Halte 1: een klik op een aanbodkaart laat de uitleg uitklappen
// als aftakking van de lijn, in plaats van naar een nieuwe pagina te gaan.
// Zonder JavaScript gaan de kaarten gewoon naar /aanbod/<slug>/.

const row = document.getElementById("halte1");
const panel = document.getElementById("zijtak");
const pad = document.getElementById("tak-pad") as SVGPathElement | null;
const start = document.getElementById("tak-start");
const eind = document.getElementById("tak-eind");

// De reis-sectie snijdt af wat buiten de rand valt. Een link naar een anker in de sectie
// (zoals #netwerk) mag die sectie niet zelf laten scrollen, anders verdwijnt de bovenkant.
const reis = document.querySelector<HTMLElement>("[data-journey]");
reis?.addEventListener("scroll", () => {
  reis.scrollTop = 0;
  reis.scrollLeft = 0;
});

if (row && panel && pad && start && eind) {
  const kaarten = Array.from(row.querySelectorAll<HTMLAnchorElement>("[data-tak]"));
  const details = Array.from(panel.querySelectorAll<HTMLElement>("[data-detail]"));
  const smal = matchMedia("(max-width: 900px)");
  const rustig = matchMedia("(prefers-reduced-motion: reduce)");
  let open: string | null = null;

  // Tekent de aftakking: van de lijn in de middenkolom naar de bovenkant van de uitleg
  function teken(animeer: boolean) {
    if (!open || smal.matches) return;
    const kaart = kaarten.find((k) => k.dataset.tak === open);
    const art = details.find((d) => d.dataset.detail === open);
    if (!kaart || !art) return;
    const r = row!.getBoundingClientRect();
    const k = kaart.getBoundingClientRect();
    const p = panel!.getBoundingClientRect(); // de container, niet het artikel: dat schuift nog in
    const blok = document.getElementById("aanbodblok")!.getBoundingClientRect();
    const y0 = k.top + k.height / 2 - r.top;
    // Begin op de lijn zelf: zoek het punt van het pad dat op deze hoogte ligt
    let x0 = (blok.right + p.left) / 2 - r.left;
    const route = document.querySelector<SVGPathElement>("#track-svg path[data-route]");
    const svg = document.getElementById("track-svg");
    if (route && svg && route.getTotalLength() > 0) {
      const s = svg.getBoundingClientRect();
      const doel = y0 + r.top - s.top;
      const L = route.getTotalLength();
      let best = Infinity;
      for (let i = 0; i <= 600; i++) {
        const q = route.getPointAtLength((L * i) / 600);
        const d = Math.abs(q.y - doel);
        if (d < best) { best = d; x0 = q.x + s.left - r.left; }
      }
    }
    const x1 = p.left - r.left;
    const y1 = Math.min(p.top + 60, p.bottom - 40) - r.top;
    const dx = (x1 - x0) * 0.6;
    pad!.setAttribute("d", `M${x0.toFixed(1)} ${y0.toFixed(1)} C${(x0 + dx).toFixed(1)} ${y0.toFixed(1)} ${(x1 - dx).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);
    start!.setAttribute("cx", x0.toFixed(1));
    start!.setAttribute("cy", y0.toFixed(1));
    start!.style.stroke = getComputedStyle(kaart).getPropertyValue("--tak");
    eind!.setAttribute("cx", x1.toFixed(1));
    eind!.setAttribute("cy", y1.toFixed(1));
    const len = pad!.getTotalLength();
    pad!.style.strokeDasharray = `${len}`;
    if (animeer && !rustig.matches) {
      pad!.style.transition = "none";
      pad!.style.strokeDashoffset = `${len}`;
      pad!.getBoundingClientRect();
      pad!.style.transition = "";
    }
    requestAnimationFrame(() => (pad!.style.strokeDashoffset = "0"));
    start!.setAttribute("opacity", "1");
    eind!.setAttribute("opacity", "1");
  }

  function wis() {
    pad!.style.strokeDashoffset = pad!.style.strokeDasharray || "0";
    start!.setAttribute("opacity", "0");
    eind!.setAttribute("opacity", "0");
  }

  function toon(slug: string) {
    open = slug;
    panel!.hidden = false;
    row!.classList.add("tak-open");
    details.forEach((d) => (d.hidden = d.dataset.detail !== slug));
    kaarten.forEach((k) => k.setAttribute("aria-expanded", String(k.dataset.tak === slug)));
    const art = details.find((d) => d.dataset.detail === slug)!;
    // animatie opnieuw starten bij wisselen van kaart
    art.style.animation = "none";
    art.getBoundingClientRect();
    art.style.animation = "";
    requestAnimationFrame(() => teken(true));
    art.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    if (smal.matches) art.scrollIntoView({ behavior: rustig.matches ? "auto" : "smooth", block: "start" });
  }

  function sluit() {
    const was = kaarten.find((k) => k.dataset.tak === open);
    open = null;
    wis();
    panel!.hidden = true;
    row!.classList.remove("tak-open");
    kaarten.forEach((k) => k.setAttribute("aria-expanded", "false"));
    was?.focus({ preventScroll: true });
  }

  kaarten.forEach((k) =>
    k.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // nieuw tabblad blijft werken
      e.preventDefault();
      if (open === k.dataset.tak) sluit();
      else toon(k.dataset.tak!);
    }),
  );
  panel.querySelectorAll("[data-tak-sluit]").forEach((b) => b.addEventListener("click", sluit));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && open) sluit();
  });
  addEventListener("resize", () => teken(false));
  smal.addEventListener("change", () => teken(false));
  if ("ResizeObserver" in window) new ResizeObserver(() => teken(false)).observe(row);
}
