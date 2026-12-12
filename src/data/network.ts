// Inhoud van de netwerkverkenner. Pas hier teksten, partners en kleuren aan.
export type NetNode = {
  id: string;
  label: string;
  sub?: string;
  color: string;
  ink: string;
  text: string;
  tags: string[];
  partners: string[];
  video?: { src: string; poster: string; label: string }; // korte video in het infopaneel
};
export type Lens = { label: string; kicker: string; items: NetNode[] };

const ph = [
  "[PARTNER UIT DE NETWERKTOOL]",
  "[PROJECT UIT DE NETWERKTOOL]",
  "[FACILITEIT OF LAB]",
];

export const lenses: Record<string, Lens> = {
  themas: {
    label: "Thema's",
    kicker: "Thema",
    items: [
      { id: "prest", label: "Prestatie­optimalisatie", color: "#0077B3", ink: "#FFFFFF", text: "Efficiënter presteren door technologie en kennis over te dragen, ook van topsport naar andere sporten en naar de breedtesport.", tags: ["Technologietransfer", "Kennistransfer", "Minimale sensoren"], partners: ph, video: { src: "/video/zwemmer.mp4", poster: "/video/zwemmer.jpg", label: "Zwemmer met bewegingssensor op de arm" } },
      { id: "vita", label: "Vitaliteit", color: "#009C82", ink: "#1E2328", text: "Kennis en gedrag over gezond bewegen verbeteren met gerichte kennisproducten. Ons belangrijkste doel: kinderen in beweging krijgen.", tags: ["Gezond bewegen", "Kinderen", "Kennisproducten"], partners: ph },
      { id: "weer", label: "Weerbaarheid", color: "#52BCCE", ink: "#1E2328", text: "Stress meten en kennis ontwikkelen over presteren onder druk.", tags: ["Stress meten", "Presteren onder druk"], partners: ph },
    ],
  },
  domeinen: {
    label: "Domeinen",
    kicker: "Domein",
    items: [
      { id: "sport", label: "Sport", color: "#0077B3", ink: "#FFFFFF", text: "Topsport en breedtesport: als bron van innovatie én als plek waar kennis landt.", tags: ["Topsport", "Breedtesport"], partners: ph },
      { id: "ond", label: "Onderwijs", color: "#B8D836", ink: "#1E2328", text: "Scholen en studenten: bewegen en vitaliteit in en rond het onderwijs.", tags: ["Scholen", "Studenten"], partners: ph },
      { id: "arb", label: "Werk", color: "#009C82", ink: "#1E2328", text: "Vitaal en productief aan het werk.", tags: ["Werkplek", "Productiviteit"], partners: ph },
      { id: "zorg", label: "Zorg", color: "#52BCCE", ink: "#1E2328", text: "De hele zorgketen, met de zelfredzaamheid van de patiënt of cliënt als focus.", tags: ["Zorgketen", "Zelfredzaamheid"], partners: ph },
      { id: "veil", label: "Veiligheid", color: "#002C5F", ink: "#FFFFFF", text: "Uniformberoepen: defensie, politie en brandweer.", tags: ["Defensie", "Politie", "Brandweer"], partners: ph },
    ],
  },
  keten: {
    label: "Kennisinstellingen",
    kicker: "Kennisinstelling",
    items: [
      { id: "ut", label: "Universiteit Twente", sub: "wo", color: "#002C5F", ink: "#FFFFFF", text: "Biomedical Signals and Systems: meetopzet, sensoren, data-interpretatie en protocollen.", tags: ["wo", "Sensortechnologie", "Ambulant meten"], partners: ph },
      { id: "vu", label: "Vrije Universiteit Amsterdam", sub: "wo", color: "#0077B3", ink: "#FFFFFF", text: "Amsterdam Movement Sciences: wetenschappelijke onderbouwing, interventielogica en evaluatie.", tags: ["wo", "Bewegingswetenschappen"], partners: ph },
      { id: "sax", label: "Saxion", sub: "hbo", color: "#009C82", ink: "#1E2328", text: "Lectoraat Data Driven Innovation: netwerk- en projectregie, data-analyse en methodiek, studententeams. Penvoerder van MOVE-hub.", tags: ["hbo", "Data science", "AI"], partners: ph },
      { id: "av", label: "ROC Aventus", sub: "mbo", color: "#B8D836", ink: "#1E2328", text: "Practoraat Zelfregie bij Positieve Gezondheid: nieuwe werkwijzen invoeren bij praktijkprofessionals, met mbo-studenten.", tags: ["mbo", "Positieve gezondheid", "Praktijk"], partners: ph },
    ],
  },
};
