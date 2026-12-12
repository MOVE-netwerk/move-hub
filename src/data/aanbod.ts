// Het aanbod van MOVE-hub: de vier kaarten in Halte 1 op de homepage.
// Elke kaart linkt naar een eigen uitlegpagina onder /aanbod/<slug>/.
export interface Aanbod {
  slug: string;
  title: string;
  text: string; // korte tekst op de kaart
  intro: string; // eerste regel op de uitlegpagina
  body: string[]; // alinea's op de uitlegpagina
  bg: string;
  stroke: string;
  icon: string;
  cta?: { href: string; label: string }; // extra knop op de uitlegpagina
}

export const aanbod: Aanbod[] = [
  {
    slug: "netwerk",
    title: "Netwerk",
    text: "We brengen het netwerk in kaart en koppelen jouw vraag aan de juiste partners, van onderzoekers en bedrijven tot zorgorganisaties en sportclubs.",
    intro: "MOVE-hub brengt het netwerk rond sport, bewegen en gezondheid in kaart en koppelt vragen aan de juiste partners.",
    body: [
      "Het netwerk bestaat uit kennisinstellingen (universiteiten, hogescholen en mbo), bedrijven, overheid en financiers, zorg en ambassadeurs zoals sportclubs, scholen en evenementen.",
      "Met de netwerktool op deze site zie je in één overzicht welke partners, projecten en faciliteiten er zijn. Je zoekt op thema, domein of kennisinstelling en ontdekt zo wie bij jouw vraag past.",
    ],
    bg: "#0077B3",
    stroke: "#FFFFFF",
    icon: '<circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="12" cy="21" r="2"/><path d="M6 6l4 4M18 6l-4 4M12 15v4"/>',
    cta: { href: "/#netwerk", label: "Ontdek het netwerk" },
  },
  {
    slug: "kennis",
    title: "Kennis",
    text: "Expertise van vier kennisinstellingen, van wo en hbo tot mbo. Zo komt wetenschap de praktijk in.",
    intro: "Vier kennisinstellingen vormen samen één kennisketen: van wetenschappelijk onderzoek tot toepassing in de praktijk.",
    body: [
      "Universiteit Twente, Vrije Universiteit Amsterdam, Saxion en ROC Aventus bundelen hun kennis over sport, bewegen en vitaliteit. Via het netwerk en in gezamenlijke projecten vertalen we die kennis naar toepassingen voor de praktijk.",
    ],
    bg: "#009C82",
    stroke: "#1E2328",
    icon: '<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="M8 8h6"/>',
  },
  {
    slug: "innovatiekracht",
    title: "Innovatiekracht",
    text: "Onderzoekers en studenten van wo, hbo en mbo gaan met jouw praktijkvraag aan de slag.",
    intro: "Veel onderzoekers en studenten die met jouw praktijkvraag aan de slag gaan.",
    body: [
      "Binnen de vier kennisinstellingen werken veel onderzoekers en studenten aan vraagstukken rond sport, bewegen en vitaliteit. Via MOVE-hub zetten zij die kennis in voor vragen uit de praktijk, bijvoorbeeld in onderzoeks- en studentenprojecten.",
      "Je kunt op elk niveau instappen: van wetenschappelijk onderzoek aan de universiteit, via praktijkgericht onderzoek op het hbo, tot toepassing op het mbo.",
      "Zo helpen we innovaties de stap te zetten van het lab naar een werkende toepassing in de praktijk.",
    ],
    bg: "#52BCCE",
    stroke: "#1E2328",
    icon: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  },
  {
    slug: "vouchers",
    title: "Vouchers",
    text: "Een bijdrage die initiatieven zichtbaar maakt en helpt bij het opzetten van duurzame samenwerkingen.",
    intro: "Een bijdrage die initiatieven zichtbaar maakt en helpt bij het opzetten van duurzame samenwerkingen.",
    body: [
      "Met een voucher ondersteunt MOVE-hub een eerste gezamenlijk project van een kennisinstelling en een partner uit de praktijk. Zo'n project laat zien of een idee in de praktijk werkt en of de samenwerking kan uitgroeien tot iets blijvends. Het initiatief krijgt bovendien een zichtbare plek in het netwerk.",
      "De voucherregeling werken we op dit moment uit. Heb je al een idee voor een project? Neem contact met ons op.",
    ],
    bg: "#B8D836",
    stroke: "#1E2328",
    icon: '<rect x="3" y="7" width="18" height="12" rx="3"/><path d="M8 7V5h8v2M12 11v4M10 13h4"/>',
  },
];

// De kennisketen, getoond op de pagina /aanbod/kennis/
export const chain = [
  { tag: "wo", name: "Universiteit Twente en VU Amsterdam", text: "Wetenschappelijke basis, sensoren en meetmethoden.", bg: "#002C5F", ring: "border-4 border-ocean", ink: "text-white" },
  { tag: "hbo", name: "Saxion", text: "Praktijkgericht onderzoek, data en AI, netwerkregie.", bg: "#009C82", ring: "", ink: "text-ink" },
  { tag: "mbo", name: "ROC Aventus", text: "Toepassing en nieuwe werkwijzen in de praktijk.", bg: "#B8D836", ring: "", ink: "text-ink" },
];
