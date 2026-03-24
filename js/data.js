/* ============================================================
   ZOE'S DASHBOARD — STATIC DATA
   ============================================================ */

// ── MAKE-UP TIPS (leeftijdsgeschikt voor 11 jaar) ─────────────
const MAKEUP_TIPS = [
  {
    emoji: "✨",
    title: "Glowy Skin",
    text: "Een goede dagcrème met SPF is de basis van alles! Breng 's ochtends een klein beetje aan op je gezicht en masseer zachtjes in. Zo blijft je huid zacht en beschermd tegen de zon.",
    product: "💡 Probeer: Nivea Q10 dagcrème SPF15",
    category: "Skincare"
  },
  {
    emoji: "💋",
    title: "Lip Gloss Queen",
    text: "Lip gloss geeft je een instant glam look! Kies voor een roze of nude tint. Breng eerst lippenbalsem aan om je lippen soepel te houden, daarna de gloss er overheen.",
    product: "💡 Probeer: Etos lip gloss collectie of NYX Butter Gloss",
    category: "Lippen"
  },
  {
    emoji: "🌸",
    title: "Blush Look",
    text: "Een vleugje blush (rouge) op je wangen maakt je gezicht meteen stralender! Glimlach, breng de blush aan op het hoogste punt van je wangen en blend zachtjes omhoog.",
    product: "💡 Probeer: e.l.f. Monochromatic Multi Stick",
    category: "Wangen"
  },
  {
    emoji: "🌟",
    title: "Glitter Party Look",
    text: "Glitter is perfect voor een feestje! Gebruik cosmetische glitter (nooit craft glitter!) op je oogleden of wangen. Mix met een beetje vaseline voor een makkelijke toepassing.",
    product: "💡 Probeer: Makeup Revolution Glitter Bomb",
    category: "Glitter & Shimmer"
  },
  {
    emoji: "💧",
    title: "Skincare Routine",
    text: "Je huid verzorgen is het allerbelangrijkste! Gebruik 's ochtends en 's avonds een zachte reiniger. Dit verwijdert vuil en overtollig talg zonder je huid uit te drogen.",
    product: "💡 Probeer: Etos Sensitive reinigingsgel of La Roche-Posay Effaclar",
    category: "Skincare"
  },
  {
    emoji: "💅",
    title: "Nail Art Inspo",
    text: "Nail art is zoveel fun! Begin met een base coat, kies daarna je kleur en maak leuke designs met een dunne nailart kwastje. French tips zijn altijd chic!",
    product: "💡 Probeer: Essie of OPI nail polish",
    category: "Nagels"
  },
  {
    emoji: "🎀",
    title: "Hair Glam",
    text: "Haaraccessoires zijn the vibe this season! Claw clips, butterfly clips en satin haarbandjes zijn super trendy. Maak een messy bun met een paar losse plukjes voor een effortless look.",
    product: "💡 Probeer: ASOS of Primark accessoires collectie",
    category: "Haar"
  },
  {
    emoji: "🍓",
    title: "Strawberry Tinted Balm",
    text: "Gekleurde lippenbalsem is perfect voor jouw leeftijd — het verzorgt en kleurt tegelijk! De strawberry of raspberry tinten geven een subtiele kleur én een lekkere geur.",
    product: "💡 Probeer: Eos tinted balm of Fenty Beauty Poutsicle",
    category: "Lippen"
  },
  {
    emoji: "✨",
    title: "Mascara 101",
    text: "Als je mascara wilt proberen, gebruik dan eerst een lash primer. Curl je wimpers eerst met een wimpertang, dan de mascara aanbrengen in zigzag bewegingen van wortel tot punt.",
    product: "💡 Probeer: Catrice Glam & Doll Volume Mascara",
    category: "Ogen"
  },
  {
    emoji: "🌈",
    title: "Oogschaduw Basics",
    text: "Begin met neutrale tinten zoals roze, beige en licht bruin. Breng de lichtste kleur over je hele ooglid aan, de donkere kleur in de buitenhoek voor diepte. Blend, blend, blend!",
    product: "💡 Probeer: NYX Ultimate Shadow Palette",
    category: "Ogen"
  },
  {
    emoji: "💦",
    title: "Face Mist Refresh",
    text: "Een face mist is perfect na het dansen! Spuit even op je gezicht voor een instant verfrissing en glow. Je make-up blijft langer zitten en je huid voelt heerlijk aan.",
    product: "💡 Probeer: Mario Badescu Rose Face Mist",
    category: "Skincare"
  },
  {
    emoji: "🌺",
    title: "Subtle Perfume",
    text: "Parfum draag je op de polsen en hals. Spray nooit direct in je gezicht! Een bloemen- of fruitige geur past perfect bij jou. Bewaar je parfum op een koele, donkere plek.",
    product: "💡 Probeer: Rituals of Sakura of Escada Sunny Frutti",
    category: "Geur"
  }
];

// ── DANS EVENTS & TICKETS ─────────────────────────────────────
const DANCE_EVENTS = [
  {
    day: "12",
    month: "Apr",
    name: "Juste Debout Holland 2026",
    venue: "Ziggo Dome, Amsterdam",
    tags: ["Hiphop", "Breakdance", "Competition"],
    tagColors: ["badge-pink", "badge-purple", "badge-teal"],
    url: "https://www.ticketmaster.nl",
    price: "Vanaf €25"
  },
  {
    day: "03",
    month: "Mei",
    name: "K3 — Dromen Tour 2026",
    venue: "AFAS Circustheater, Den Haag",
    tags: ["Pop", "Dans", "Show"],
    tagColors: ["badge-gold", "badge-pink", "badge-purple"],
    url: "https://www.ticketmaster.nl",
    price: "Vanaf €39"
  },
  {
    day: "18",
    month: "Mei",
    name: "ShowDansNL Nationale Finale",
    venue: "Triavium, Nijmegen",
    tags: ["Showtans", "Competition", "Gratis kijken"],
    tagColors: ["badge-purple", "badge-teal", "badge-gold"],
    url: "https://www.showdansnl.nl",
    price: "€15 – €35"
  },
  {
    day: "07",
    month: "Jun",
    name: "Dance4Life Festival",
    venue: "Sportpark De Munnikenpolder, Alphen a/d Rijn",
    tags: ["Dans", "Lokaal", "Gratis"],
    tagColors: ["badge-pink", "badge-teal", "badge-gold"],
    url: "https://www.dance4life.com",
    price: "GRATIS"
  },
  {
    day: "14",
    month: "Jun",
    name: "Mamma Mia! — Het Musical",
    venue: "AFAS Theater, Amsterdam",
    tags: ["Musical", "Abba", "Dansen"],
    tagColors: ["badge-gold", "badge-pink", "badge-purple"],
    url: "https://www.ticketmaster.nl",
    price: "Vanaf €45"
  },
  {
    day: "22",
    month: "Aug",
    name: "Summerdance Open Air",
    venue: "Stadspark Sonsbeek, Arnhem",
    tags: ["Street Dance", "Outdoor", "Urban"],
    tagColors: ["badge-teal", "badge-purple", "badge-pink"],
    url: "https://www.ticketmaster.nl",
    price: "Vanaf €22"
  }
];

// ── SHOPPING PICKS ────────────────────────────────────────────
const SHOPPING_PICKS = [
  {
    icon: "👗",
    name: "ZARA Kids & Teens",
    desc: "Trendy outfits voor school & weekend",
    label: "Nieuw binnen",
    url: "https://www.zara.com/nl"
  },
  {
    icon: "💜",
    name: "H&M",
    desc: "Betaalbare mode — veel keuze",
    label: "Sale −30%",
    url: "https://www2.hm.com/nl_nl"
  },
  {
    icon: "🛍️",
    name: "Primark",
    desc: "Budget fashion & beauty, Alphen ADR",
    label: "Nieuwste trends",
    url: "https://www.primark.com/nl-nl"
  },
  {
    icon: "💄",
    name: "Kruidvat Beauty",
    desc: "Mascara, lipgloss, nagellak & meer",
    label: "2+1 gratis",
    url: "https://www.kruidvat.nl/cosmetica"
  },
  {
    icon: "👟",
    name: "Zalando",
    desc: "Sneakers & schoenen voor dansers",
    label: "Gratis retour",
    url: "https://www.zalando.nl"
  },
  {
    icon: "✨",
    name: "Hema",
    desc: "Leuke accessoires & basics",
    label: "Actie week",
    url: "https://www.hema.nl"
  }
];

// ── DANS TRENDS ───────────────────────────────────────────────
const DANCE_TRENDS = [
  {
    rank: "#1",
    name: "Samba de Janeiro Remix",
    desc: "Viral op TikTok — iedereen danst mee! 🔥",
    fire: true
  },
  {
    rank: "#2",
    name: "BLACKPINK — Lalisa Choreo",
    desc: "K-pop is EVERYWHERE op school",
    fire: true
  },
  {
    rank: "#3",
    name: "Juju on That Beat 2.0",
    desc: "Comeback van de klassieker, nieuwe twist",
    fire: false
  },
  {
    rank: "#4",
    name: "Voogue Walking",
    desc: "Ballroom culture is mainstream aan het worden",
    fire: false
  },
  {
    rank: "#5",
    name: "Breakdance Basics",
    desc: "Olympische sport! Windmill & headspin",
    fire: false
  }
];

// ── SCHOOL INFO ───────────────────────────────────────────────
const SCHOOL_INFO = [
  { icon: "🏫", text: "Scala Alphen aan den Rijn", sub: "Mavo-Havo afdeling" },
  { icon: "📍", text: "Koperslagerij 1, Alphen aan den Rijn", sub: "Gemeente Alphen aan den Rijn" },
  { icon: "📚", text: "Mavo (VMBO-TL) + Havo", sub: "Jouw niveau: Mavo-Havo" },
  { icon: "🎭", text: "Drama, Muziek & Dans vakken", sub: "Perfecte school voor jou!" },
  { icon: "🚲", text: "~10 min fietsen vanuit Alphen centrum", sub: "Of bus lijn 30 / 31" },
  { icon: "📞", text: "0172 – 480 480", sub: "Secretariaat Scala" }
];

// ── FUN FACTS ─────────────────────────────────────────────────
const FUN_FACTS = [
  {
    emoji: "💃",
    title: "Dans verbrandt calorieën!",
    text: "Een uur intensief dansen verbrandt evenveel calorieën als een uur joggen — maar het is zoveel leuker!"
  },
  {
    emoji: "👗",
    title: "Fast Fashion feit",
    text: "De mode-industrie produceert 100 miljard kledingstukken per jaar. Tweedehands shoppen is dus super voor het milieu!"
  },
  {
    emoji: "💄",
    title: "Lipstick in WO2",
    text: "Tijdens de Tweede Wereldoorlog was lipstick een van de weinige cosmetica die vrouwen mochten kopen — als moraalboost!"
  },
  {
    emoji: "🎓",
    title: "Scala is groot!",
    text: "Scala Alphen heeft meer dan 2.000 leerlingen. Je maakt zeker nieuwe vrienden — misschien wel een danspartner!"
  },
  {
    emoji: "🧠",
    title: "Dans = slimmer worden",
    text: "Dansen verbetert je geheugen en concentratie! Dansers scoren gemiddeld beter op schriftelijke vakken dan niet-dansers."
  },
  {
    emoji: "🛍️",
    title: "Black Friday feiten",
    text: "De beste shoppingdagen voor kortingen zijn: Black Friday (nov), Zalando sale (jan & jul), en Amazon Prime Day (jul)."
  },
  {
    emoji: "🌈",
    title: "Kleurenpsychologie",
    text: "Roze staat voor vrolijkheid en zelfvertrouwen. Geen wonder dat het jouw favoriete kleur is — jij straalt dat ook uit!"
  },
  {
    emoji: "💅",
    title: "Nagellak feit",
    text: "Nagellak bestaat al meer dan 5.000 jaar! De oude Egyptenaren gebruikten henna en bessen om hun nagels te kleuren."
  },
  {
    emoji: "🎵",
    title: "Muziek & Dans",
    text: "Het brein verwerkt muziek in hetzelfde deel als beweging — dansers 'voelen' muziek letterlijk in hun spieren."
  },
  {
    emoji: "🌍",
    title: "Alphen aan den Rijn",
    text: "Alphen aan den Rijn heeft meer dan 110.000 inwoners en is daarmee een van de grootste steden van Zuid-Holland!"
  },
  {
    emoji: "✨",
    title: "Glitter is eeuwenoud",
    text: "Mensen gebruiken glitter al 40.000 jaar. Vroeg-prehistorische mensen gebruikten glimmend mica poeder als make-up!"
  },
  {
    emoji: "🎭",
    title: "Mavo-Havo feit",
    text: "Na je mavo kun je doorstromen naar havo, en daarna naar het HBO. De wereld staat open voor jou! 🌟"
  }
];

// ── PERSOONLIJKE AGENDA ───────────────────────────────────────
const AGENDA_ITEMS = [
  {
    title: "Zomervakantie 2026 🌞",
    date: "18 jul – 28 aug 2026",
    note: "Genieten voor Scala start!",
    color: "#FFD700"
  },
  {
    title: "Eerste schooldag Scala 🎒",
    date: "ma 31 aug 2026",
    note: "Nieuwe school, nieuwe kansen!",
    color: "#FF6B9D"
  },
  {
    title: "Open Dag Scala",
    date: "za 14 mrt 2026",
    note: "School bekijken — ben jij al geweest?",
    color: "#9B59B6"
  },
  {
    title: "Kerstvakantie 2026 🎄",
    date: "26 dec – 9 jan 2027",
    note: "Eerste kerstvakantie op Scala!",
    color: "#1ABC9C"
  }
];

// ── DAGELIJKSE AFFIRMATIES ────────────────────────────────────
const AFFIRMATIONS = [
  "Jij bent sterker dan je denkt! 💪",
  "Elke dag is een kans om te schitteren! ✨",
  "Jouw dans maakt de wereld mooier! 💃",
  "Je bent mooi precies zoals je bent! 🌸",
  "Geloof in jezelf — jij kunt het! 🌟",
  "Vandaag is een goeie dag voor een goede dag! ☀️",
  "Jij bent uniek en dat is jouw superkracht! 💫",
  "Kleine stapjes leiden tot grote dromen! 🦋"
];
