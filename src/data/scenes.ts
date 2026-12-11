// Decoratieve SVG-sfeerbeelden voor de reis. Elke scene is een eigen kleine animatie.
export type Scene = { key: string; title: string; svg: string };

const open = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 200 200">`;

export const scenes: Record<string, Scene> = {
  tennis: {
    key: "tennis",
    title: "Tennisvereniging",
    svg: `${open}<rect width="200" height="200" fill="#00675A"/><rect x="45" y="18" width="110" height="164" rx="4" fill="#0077B3"/><g fill="none" stroke="#FFFFFF" stroke-width="2"><rect x="55" y="28" width="90" height="144"/><line x1="55" y1="58" x2="145" y2="58"/><line x1="55" y1="142" x2="145" y2="142"/><line x1="100" y1="58" x2="100" y2="142"/></g><line x1="48" y1="100" x2="152" y2="100" stroke="#F7F8F8" stroke-width="4"/><circle class="anim sway" cx="88" cy="38" r="7" fill="#F7F8F8"/><circle class="anim sway2" cx="112" cy="162" r="7" fill="#E2476C"/><circle class="anim tball" cx="92" cy="48" r="4" fill="#B8D836"/></svg>`,
  },
  voetbal: {
    key: "voetbal",
    title: "Voetbalclub",
    svg: `${open}<rect width="200" height="200" fill="#009C82"/><g fill="#FFFFFF" opacity=".08"><rect x="0" y="0" width="200" height="25"/><rect x="0" y="50" width="200" height="25"/><rect x="0" y="100" width="200" height="25"/><rect x="0" y="150" width="200" height="25"/></g><g fill="none" stroke="#FFFFFF" stroke-width="2"><rect x="22" y="28" width="156" height="144"/><line x1="22" y1="100" x2="178" y2="100"/><circle cx="100" cy="100" r="22"/><rect x="70" y="28" width="60" height="24"/><rect x="70" y="148" width="60" height="24"/></g><g class="anim drift"><circle cx="70" cy="80" r="6" fill="#002C5F"/><circle cx="120" cy="70" r="6" fill="#002C5F"/><circle cx="95" cy="125" r="6" fill="#E2476C"/><circle cx="140" cy="120" r="6" fill="#E2476C"/></g><circle class="anim fball" cx="100" cy="100" r="4.5" fill="#FFFFFF"/></svg>`,
  },
  zwembad: {
    key: "zwembad",
    title: "Zwembad",
    svg: `${open}<rect width="200" height="200" fill="#F0F1F2"/><rect x="28" y="34" width="144" height="132" rx="12" fill="#52BCCE"/><g stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 5"><line x1="34" y1="67" x2="166" y2="67"/><line x1="34" y1="100" x2="166" y2="100"/><line x1="34" y1="133" x2="166" y2="133"/></g><ellipse class="anim swim1" cx="42" cy="50" rx="8" ry="3.5" fill="#002C5F"/><ellipse class="anim swim2" cx="42" cy="83" rx="8" ry="3.5" fill="#002C5F"/><ellipse class="anim swim3" cx="42" cy="117" rx="8" ry="3.5" fill="#002C5F"/><ellipse class="anim swim1" cx="42" cy="150" rx="8" ry="3.5" fill="#002C5F"/></svg>`,
  },
  fiets: {
    key: "fiets",
    title: "Wielrenners op straat",
    svg: `${open}<rect width="200" height="200" fill="#009C82"/><rect x="0" y="68" width="200" height="64" fill="#686B6E"/><line x1="0" y1="100" x2="200" y2="100" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 10"/><circle cx="30" cy="40" r="16" fill="#00675A"/><circle cx="150" cy="35" r="20" fill="#00675A"/><circle cx="90" cy="165" r="18" fill="#00675A"/><g class="anim ride"><g fill="#1E2328"><ellipse cx="20" cy="84" rx="9" ry="2.5"/><ellipse cx="40" cy="88" rx="9" ry="2.5"/><ellipse cx="8" cy="92" rx="9" ry="2.5"/><ellipse cx="30" cy="114" rx="9" ry="2.5"/><ellipse cx="52" cy="116" rx="9" ry="2.5"/></g><circle cx="20" cy="84" r="3.5" fill="#B8D836"/><circle cx="40" cy="88" r="3.5" fill="#52BCCE"/><circle cx="8" cy="92" r="3.5" fill="#E2476C"/><circle cx="30" cy="114" r="3.5" fill="#FFFFFF"/><circle cx="52" cy="116" r="3.5" fill="#0077B3"/></g></svg>`,
  },
  uni: {
    key: "uni",
    title: "Universiteit (wo)",
    svg: `${open}<rect width="200" height="200" fill="#009C82"/><path d="M30 30h140v40h-30v80h-40v-80h-30v80H30z" fill="#002C5F"/><rect x="70" y="80" width="60" height="70" fill="#F0F1F2"/><path d="M100 80v70M70 115h60" stroke="#AFB1B3" stroke-width="3"/><circle cx="100" cy="115" r="9" fill="#00675A"/><circle cx="20" cy="175" r="12" fill="#00675A"/><circle cx="182" cy="170" r="14" fill="#00675A"/><g class="anim walk"><circle cx="80" cy="170" r="4" fill="#F7F8F8"/><circle cx="92" cy="176" r="4" fill="#B8D836"/></g><g class="anim walk2"><circle cx="120" cy="185" r="4" fill="#52BCCE"/></g></svg>`,
  },
  hbo: {
    key: "hbo",
    title: "Hogeschool (hbo)",
    svg: `${open}<rect width="200" height="200" fill="#F0F1F2"/><rect x="36" y="22" width="128" height="72" rx="10" fill="#009C82"/><path d="M36 46h128M36 70h128" stroke="#00675A" stroke-width="2"/><circle cx="100" cy="148" r="38" fill="#FFFFFF" stroke="#AFB1B3" stroke-width="2"/><g class="anim gather"><circle cx="100" cy="116" r="5" fill="#0077B3"/><circle cx="123" cy="125" r="5" fill="#B8D836"/><circle cx="132" cy="148" r="5" fill="#E2476C"/><circle cx="123" cy="171" r="5" fill="#002C5F"/><circle cx="100" cy="180" r="5" fill="#52BCCE"/><circle cx="77" cy="171" r="5" fill="#009C82"/><circle cx="68" cy="148" r="5" fill="#0077B3"/><circle cx="77" cy="125" r="5" fill="#B8D836"/></g><circle cx="100" cy="148" r="6" fill="#1E2328"/></svg>`,
  },
  mbo: {
    key: "mbo",
    title: "Mbo-praktijklokaal",
    svg: `${open}<rect width="200" height="200" fill="#009C82"/><rect x="26" y="34" width="148" height="132" rx="10" fill="#FFFFFF" stroke="#00675A" stroke-width="4"/><rect x="44" y="52" width="44" height="26" rx="5" fill="#B8D836"/><rect x="112" y="52" width="44" height="26" rx="5" fill="#52BCCE"/><rect x="44" y="118" width="44" height="26" rx="5" fill="#52BCCE"/><rect x="112" y="118" width="44" height="26" rx="5" fill="#B8D836"/><g class="anim bob"><circle cx="66" cy="92" r="5" fill="#002C5F"/><circle cx="134" cy="92" r="5" fill="#E2476C"/></g><g class="anim bob2"><circle cx="66" cy="106" r="5" fill="#0077B3"/><circle cx="134" cy="106" r="5" fill="#002C5F"/></g></svg>`,
  },
  park: {
    key: "park",
    title: "Park",
    svg: `${open}<rect width="200" height="200" fill="#009C82"/><circle cx="100" cy="100" r="64" fill="none" stroke="#F0F1F2" stroke-width="10"/><ellipse cx="100" cy="100" rx="28" ry="20" fill="#52BCCE"/><circle cx="30" cy="30" r="18" fill="#00675A"/><circle cx="172" cy="40" r="16" fill="#00675A"/><circle cx="34" cy="170" r="16" fill="#00675A"/><circle cx="168" cy="166" r="20" fill="#00675A"/><g class="anim spin"><circle cx="100" cy="36" r="5" fill="#002C5F"/></g><g class="anim spin2"><circle cx="164" cy="100" r="5" fill="#E2476C"/><circle cx="36" cy="100" r="5" fill="#B8D836"/></g></svg>`,
  },
  atletiek: {
    key: "atletiek",
    title: "Atletiekbaan",
    svg: `${open}<rect width="200" height="200" fill="#00675A"/><circle cx="100" cy="100" r="72" fill="none" stroke="#E2476C" stroke-width="30"/><g fill="none" stroke="#FFFFFF" stroke-width="1" opacity=".7"><circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="72"/><circle cx="100" cy="100" r="82"/></g><circle cx="100" cy="100" r="57" fill="#009C82"/><g class="anim spin"><circle cx="100" cy="33" r="4.5" fill="#FFFFFF"/></g><g class="anim spin3"><circle cx="100" cy="23" r="4.5" fill="#1E2328"/><circle cx="177" cy="100" r="4.5" fill="#B8D836"/></g></svg>`,
  },
  zkh: {
    key: "zkh",
    title: "Ziekenhuis",
    svg: `${open}<rect width="200" height="200" fill="#F0F1F2"/><path d="M70 20h60v40h40v60h-40v20H70v-20H30V60h40z" fill="#FFFFFF" stroke="#AFB1B3" stroke-width="2"/><circle cx="100" cy="90" r="22" fill="#002C5F"/><path d="M92 80v20M108 80v20M92 90h16" stroke="#FFFFFF" stroke-width="3"/><path d="M44 82h16M52 74v16" stroke="#E2476C" stroke-width="5"/><rect x="0" y="156" width="200" height="30" fill="#AFB1B3"/><g class="anim amb"><rect x="10" y="162" width="30" height="16" rx="3" fill="#FFFFFF" stroke="#686B6E"/><path d="M22 170h6M25 166v8" stroke="#E2476C" stroke-width="2"/><circle class="anim blink" cx="40" cy="166" r="3" fill="#0077B3"/><circle class="anim blink2" cx="40" cy="174" r="3" fill="#52BCCE"/></g></svg>`,
  },
};
