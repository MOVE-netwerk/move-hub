// Nieuwsberichten. Voeg een bericht toe door een item bovenaan de lijst te zetten.
// De pagina's onder /nieuws/<slug>/ worden hier automatisch van gemaakt.
export interface NewsItem {
  slug: string;
  title: string;
  date: string; // ISO-datum, bijvoorbeeld 2026-12-11
  intro: string;
  body: string[]; // alinea's
  color: string; // kleur van het bolletje in de lijst op de homepage
}

export const news: NewsItem[] = [
  {
    slug: "move-gaat-in-januari-van-start",
    title: "MOVE gaat in januari officieel van start",
    date: "2026-12-11",
    color: "#B8D836",
    intro:
      "In januari begint MOVE officieel. Met twee projectleiders aan boord gaat het regionale netwerk voor sport, bewegen en gezondheid aan de slag.",
    body: [
      "MOVE is het regionale netwerk waarin Saxion, Vrije Universiteit Amsterdam, Universiteit Twente en ROC Aventus samenwerken. Samen brengen we wetenschap, technologie en kennis over sport en vitaliteit naar de praktijk, voor iedereen die ermee aan de slag wil.",
      "Voor de start zijn twee projectleiders aangesteld: Michel de Haan en Ben van Oeveren. Zij zorgen voor de uitvoering en zijn het eerste aanspreekpunt voor partners uit de regio.",
      "Vanaf januari bouwen we het netwerk verder uit en verbinden we vragen uit de praktijk aan de juiste partner in de kennisketen, van wo en hbo tot mbo.",
      "Heb je een vraag uit de praktijk of wil je weten wat MOVE voor jou kan betekenen? Mail ons via info@move-hub.nl.",
    ],
  },
];
