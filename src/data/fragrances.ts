export type BottleShape = "round" | "square" | "tall" | "cylinder" | "faceted";
export type CapStyle =
  | "woodSphere"
  | "whiteSquare"
  | "travertineBlock"
  | "blackSquare"
  | "blackCylinder";

export interface Fragrance {
  id: string;
  slug: string;
  number: string;
  name: string;
  nameLine1: string;
  nameLine2: string;
  family: string;
  familyFr: string;
  tagline: string;
  taglineFr: string;
  description: string;
  descriptionFr: string;
  story: string;
  storyFr: string;
  price50ml: number;
  price100ml: number;
  concentration: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  bottleShape: BottleShape;
  capStyle: CapStyle;
  liquidColor: string;
  labelBg: string;
  labelText: string;
  moodBg: string;
  sealColor: string;
  dotColor: string;
}

export const FRAGRANCES: Fragrance[] = [
  {
    id: "oud-fume",
    slug: "oud-fume",
    number: "01",
    name: "Oud Fumé",
    nameLine1: "OUD",
    nameLine2: "Fumé",
    family: "Woody — Resinous",
    familyFr: "Boisé — Résineux",
    tagline: "Charred cedarwood after midnight rain.",
    taglineFr: "Cèdre calciné après la pluie de minuit.",
    description: "Dark agarwood smoke, roasted labdanum and damp forest moss.",
    descriptionFr: "Fumée de bois d'agar, labdanum torréfié et mousse humide.",
    story:
      "Distilled from aged heartwood and resin tears collected at dawn, Oud Fumé settles on the skin like embers cooling beneath wet bark.",
    storyFr:
      "Distillé à partir de bois de cœur vieilli et de larmes de résine récoltées à l'aube.",
    price50ml: 145,
    price100ml: 195,
    concentration: "30%",
    topNotes: ["Black pepper", "Cardamom", "Elemi"],
    heartNotes: ["Smoked oud", "Guaiac wood", "Cistus"],
    baseNotes: ["Labdanum", "Oakmoss", "Dark amber"],
    bottleShape: "faceted",
    capStyle: "blackSquare",
    liquidColor: "#7c3f1d",
    labelBg: "#221414",
    labelText: "#e6cfa3",
    moodBg: "#f3ece4",
    sealColor: "#541619",
    dotColor: "#7c3f1d",
  },
  {
    id: "cedre-blanc",
    slug: "cedre-blanc",
    number: "02",
    name: "Cèdre Blanc",
    nameLine1: "CÈDRE",
    nameLine2: "Blanc",
    family: "Woody — Dry",
    familyFr: "Boisé — Sec",
    tagline: "Sun-bleached timber and linen.",
    taglineFr: "Bois blanchi au soleil et lin frais.",
    description: "Atlas cedar shavings, white iris root and dry mineral salt.",
    descriptionFr: "Copeaux de cèdre de l'Atlas, iris blanc et sel minéral.",
    story:
      "Quiet and architectural. Cèdre Blanc captures the stillness of an empty atelier where pale wood and plaster hold the afternoon light.",
    storyFr:
      "Calme et architectural. Cèdre Blanc capture le silence d'un atelier baigné de lumière.",
    price50ml: 125,
    price100ml: 170,
    concentration: "24%",
    topNotes: ["Pink pepper", "Aldehydes", "Cypress"],
    heartNotes: ["Atlas cedar", "White iris", "Ambrette"],
    baseNotes: ["Cashmere wood", "White musk", "Salt"],
    bottleShape: "square",
    capStyle: "travertineBlock",
    liquidColor: "#e6dcc8",
    labelBg: "#f3eadc",
    labelText: "#3a2522",
    moodBg: "#f7f3ee",
    sealColor: "#632225",
    dotColor: "#c9b38c",
  },
  {
    id: "ambre-sauvage",
    slug: "ambre-sauvage",
    number: "03",
    name: "Ambre Sauvage",
    nameLine1: "AMBRE",
    nameLine2: "Sauvage",
    family: "Amber — Balsamic",
    familyFr: "Ambré — Balsamique",
    tagline: "Molten resin, raw honey, warm skin.",
    taglineFr: "Résine fondue, miel brut, peau chaude.",
    description: "Golden benzoin, wild myrrh and sun-warmed tonka bean.",
    descriptionFr: "Benjoin doré, myrrhe sauvage et fève tonka réchauffée.",
    story:
      "Never polite, never powdery. Ambre Sauvage pours thick and luminous, wrapping the collarbone in ancient sap and spiced vanilla.",
    storyFr:
      "Jamais sage, jamais poudré. Ambre Sauvage enveloppe la peau de sève ancienne.",
    price50ml: 135,
    price100ml: 185,
    concentration: "28%",
    topNotes: ["Bitter orange", "Nutmeg", "Saffron"],
    heartNotes: ["Benzoin", "Myrrh", "Cinnamon bark"],
    baseNotes: ["Tonka bean", "Vanilla pod", "Ambergris"],
    bottleShape: "round",
    capStyle: "woodSphere",
    liquidColor: "#d97b29",
    labelBg: "#e8c89c",
    labelText: "#3d1e12",
    moodBg: "#f5ece2",
    sealColor: "#6e1a1e",
    dotColor: "#d97b29",
  },
  {
    id: "encens-noir",
    slug: "encens-noir",
    number: "04",
    name: "Encens Noir",
    nameLine1: "ENCENS",
    nameLine2: "Noir",
    family: "Incense — Mineral",
    familyFr: "Encens — Minéral",
    tagline: "Cold stone chapels and rising smoke.",
    taglineFr: "Pierre froide et volutes d'encens.",
    description: "Omani frankincense, wet slate and crushed coriander seed.",
    descriptionFr: "Oliban d'Oman, ardoise humide et coriandre froissée.",
    story:
      "A vertical study in shadow and light. Crisp citrus rind cuts through liturgical smoke before resting on cool limestone.",
    storyFr:
      "Une étude verticale d'ombre et de lumière sur pierre calcaire.",
    price50ml: 140,
    price100ml: 190,
    concentration: "27%",
    topNotes: ["Coriander", "Yuzu peel", "Juniper"],
    heartNotes: ["Frankincense", "Black tea", "Clove"],
    baseNotes: ["Mineral accord", "Vetiver", "Cedar"],
    bottleShape: "tall",
    capStyle: "blackSquare",
    liquidColor: "#4f4038",
    labelBg: "#1e1a1a",
    labelText: "#e8dfd5",
    moodBg: "#f2ede8",
    sealColor: "#4e1417",
    dotColor: "#4f4038",
  },
  {
    id: "santal-peau",
    slug: "santal-peau",
    number: "05",
    name: "Santal Peau",
    nameLine1: "SANTAL",
    nameLine2: "Peau",
    family: "Woody — Skin",
    familyFr: "Boisé — Peau",
    tagline: "Second skin, carved in sandalwood.",
    taglineFr: "Seconde peau sculptée dans le santal.",
    description: "Mysore sandalwood cream, fig milk and warm cardamom.",
    descriptionFr: "Crème de santal, lait de figue et cardamome chaude.",
    story:
      "Intimate and tactile. Santal Peau melts into body heat within minutes, leaving a velvety trail of pale wood and human warmth.",
    storyFr:
      "Intime et tactile. Santal Peau fond dans la chaleur du corps.",
    price50ml: 130,
    price100ml: 180,
    concentration: "26%",
    topNotes: ["Cardamom", "Fig leaf", "Violet"],
    heartNotes: ["Sandalwood", "Coconut milk", "Iris"],
    baseNotes: ["Skin musk", "Cedarwood", "Ambroxan"],
    bottleShape: "cylinder",
    capStyle: "woodSphere",
    liquidColor: "#d9b995",
    labelBg: "#efe5d8",
    labelText: "#3a221d",
    moodBg: "#f6efe8",
    sealColor: "#6e1a1e",
    dotColor: "#c59d72",
  },
  {
    id: "fleur-de-lait",
    slug: "fleur-de-lait",
    number: "06",
    name: "Fleur de Lait",
    nameLine1: "FLEUR",
    nameLine2: "de Lait",
    family: "Floral — Lactonic",
    familyFr: "Floral — Lacté",
    tagline: "Porcelain petals in warm almond milk.",
    taglineFr: "Pétales de porcelaine dans le lait d'amande.",
    description: "Gardenia absolute, steamed rice and white sandalwood.",
    descriptionFr: "Absolue de gardénia, riz vapeur et santal blanc.",
    story:
      "Softness with backbone. Fleur de Lait pairs creamy white blossoms with a dry woody base that keeps sweetness at bay.",
    storyFr:
      "La douceur structurée par un fond boisé sec qui évite tout excès sucré.",
    price50ml: 125,
    price100ml: 175,
    concentration: "25%",
    topNotes: ["Almond milk", "Bergamot", "Neroli"],
    heartNotes: ["Gardenia", "Steamed rice", "Jasmine"],
    baseNotes: ["White sandalwood", "Benzoin", "Musk"],
    bottleShape: "square",
    capStyle: "whiteSquare",
    liquidColor: "#f0eadf",
    labelBg: "#f3ece2",
    labelText: "#3b2321",
    moodBg: "#f7f2ec",
    sealColor: "#6e1a1e",
    dotColor: "#dfd3c0",
  },
  {
    id: "vetiver-sable",
    slug: "vetiver-sable",
    number: "07",
    name: "Vétiver Sable",
    nameLine1: "VÉTIVER",
    nameLine2: "Sable",
    family: "Earthy — Vetiver",
    familyFr: "Terreux — Vétiver",
    tagline: "Dry roots, coastal wind, crushed grass.",
    taglineFr: "Racines sèches, vent côtier, herbe froissée.",
    description: "Haitian vetiver, bitter grapefruit zest and sun-baked clay.",
    descriptionFr: "Vétiver d'Haïti, zeste de pamplemousse et argile sèche.",
    story:
      "Earthy yet brisk. Vétiver Sable opens with a sharp snap of green citrus before sinking into smoky, mineral roots.",
    storyFr:
      "Terreux mais vif. Une ouverture d'agrumes verts avant de plonger dans les racines.",
    price50ml: 125,
    price100ml: 170,
    concentration: "24%",
    topNotes: ["Grapefruit", "Bitter orange", "Angelica"],
    heartNotes: ["Haitian vetiver", "Cypress", "Galbanum"],
    baseNotes: ["Smoked roots", "Oakmoss", "Dry clay"],
    bottleShape: "cylinder",
    capStyle: "blackCylinder",
    liquidColor: "#686238",
    labelBg: "#1b1c15",
    labelText: "#ebe2cb",
    moodBg: "#f3f0e9",
    sealColor: "#571e1e",
    dotColor: "#686238",
  },
  {
    id: "cuir-brule",
    slug: "cuir-brule",
    number: "08",
    name: "Cuir Brûlé",
    nameLine1: "CUIR",
    nameLine2: "Brûlé",
    family: "Leather — Smoky",
    familyFr: "Cuir — Fumé",
    tagline: "Warm hands, long roads.",
    taglineFr: "Mains chaudes, longues routes.",
    description: "Saddle leather left in the sun, singed birch and black tea.",
    descriptionFr: "Cuir de selle au soleil, bouleau brûlé et thé noir.",
    story:
      "Our signature extrait. Cuir Brûlé opens with tannic black tea and juniper, deepens into supple saddle leather and birch tar, and lingers with castoreum and golden amber.",
    storyFr:
      "Notre extrait signature. Thé noir tannique, cuir souple, bouleau brûlé et ambre doré.",
    price50ml: 145,
    price100ml: 195,
    concentration: "28%",
    topNotes: ["Black tea", "Bergamot", "Juniper"],
    heartNotes: ["Leather", "Birch", "Iris"],
    baseNotes: ["Castoreum", "Patchouli", "Amber"],
    bottleShape: "round",
    capStyle: "woodSphere",
    liquidColor: "#c85b28",
    labelBg: "#dca76d",
    labelText: "#471e14",
    moodBg: "#f4ebe1",
    sealColor: "#6e1a1e",
    dotColor: "#b3261e",
  },
  {
    id: "figue-blanche",
    slug: "figue-blanche",
    number: "09",
    name: "Figue Blanche",
    nameLine1: "FIGUE",
    nameLine2: "Blanche",
    family: "Green — Lactonic",
    familyFr: "Vert — Lacté",
    tagline: "Crushed leaves and milky sap at noon.",
    taglineFr: "Feuilles froissées et sève laiteuse à midi.",
    description: "Wild fig tree bark, green sap and sun-warmed white cedar.",
    descriptionFr: "Écorce de figuier sauvage, sève verte et cèdre blanc.",
    story:
      "The whole tree in one bottle—not just the fruit, but the snapped branch, the bitter leaf and the dusty stone wall behind it.",
    storyFr:
      "L'arbre entier dans un flacon : la branche cassée, la feuille amère et le mur de pierre.",
    price50ml: 120,
    price100ml: 165,
    concentration: "23%",
    topNotes: ["Fig leaf", "Green mandarin", "Galbanum"],
    heartNotes: ["Fig milk", "Coconut sap", "Iris"],
    baseNotes: ["White cedar", "Vetiver", "Tonka"],
    bottleShape: "square",
    capStyle: "travertineBlock",
    liquidColor: "#e6dfb8",
    labelBg: "#f2ece1",
    labelText: "#45372b",
    moodBg: "#f6f2ea",
    sealColor: "#6e1a1e",
    dotColor: "#d4c89a",
  },
  {
    id: "rose-ebene",
    slug: "rose-ebene",
    number: "10",
    name: "Rose Ébène",
    nameLine1: "ROSE",
    nameLine2: "Ébène",
    family: "Floral — Woody",
    familyFr: "Floral — Boisé",
    tagline: "Crimson petals pressed against dark ebony.",
    taglineFr: "Pétales pourpres pressés contre l'ébène.",
    description: "Centifolia rose, crushed clove and polished ebony wood.",
    descriptionFr: "Rose Centifolia, clou de girofle et bois d'ébène poli.",
    story:
      "A nocturnal rose harvested in Grasse before sunrise, stripped of innocence by smoky clove buds and dark heartwood.",
    storyFr:
      "Une rose nocturne récoltée à Grasse avant l'aube, relevée de girofle et de bois noir.",
    price50ml: 145,
    price100ml: 195,
    concentration: "29%",
    topNotes: ["Pink pepper", "Clove bud", "Blood orange"],
    heartNotes: ["Rose Centifolia", "Geranium", "Plum"],
    baseNotes: ["Ebony wood", "Patchouli", "Dark musk"],
    bottleShape: "tall",
    capStyle: "blackSquare",
    liquidColor: "#b82a2a",
    labelBg: "#1b1414",
    labelText: "#ebd7c3",
    moodBg: "#f5ece8",
    sealColor: "#6e1a1e",
    dotColor: "#b82a2a",
  },
];

export type CampaignCategory = "ALL" | "ATELIER" | "CAMPAIGN" | "NIGHT" | "SKIN";

export interface CampaignPhoto {
  id: string;
  number: string;
  title: string;
  category: Exclude<CampaignCategory, "ALL">;
  imageUrl: string;
  accent: string;
}

export const CAMPAIGN_PHOTOS: CampaignPhoto[] = [
  {
    id: "p1",
    number: "01",
    title: "Pearl noir",
    category: "NIGHT",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
    accent: "#2b1416",
  },
  {
    id: "p2",
    number: "02",
    title: "Gilded hour",
    category: "CAMPAIGN",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80",
    accent: "#b3261e",
  },
  {
    id: "p3",
    number: "03",
    title: "After hours",
    category: "NIGHT",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
    accent: "#6e1a1e",
  },
  {
    id: "p4",
    number: "04",
    title: "Last light",
    category: "NIGHT",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
    accent: "#2b1416",
  },
  {
    id: "p5",
    number: "05",
    title: "Cypress",
    category: "NIGHT",
    imageUrl:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=700&q=80",
    accent: "#4f4038",
  },
  {
    id: "p6",
    number: "06",
    title: "Black silk",
    category: "CAMPAIGN",
    imageUrl:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=700&q=80",
    accent: "#1b1414",
  },
  {
    id: "p7",
    number: "07",
    title: "Morning sheets",
    category: "SKIN",
    imageUrl:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=700&q=80",
    accent: "#c9a04e",
  },
  {
    id: "p8",
    number: "08",
    title: "Grasse mirror",
    category: "ATELIER",
    imageUrl:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",
    accent: "#6e1a1e",
  },
];

export const COPY = {
  en: {
    collection: "COLLECTION N°1",
    heroLead1: "Ten extraits distilled",
    heroLead2: "from bark, resin",
    heroLeadItalic: "& skin.",
    scrollHint: "Scroll, drag or use ← → keys",
    scrollToDiscover: "SCROLL TO DISCOVER",
    viewPill: "View",
    composedIn: "COMPOSED IN",
    grasseFrance: "Grasse — France",
    addToBag: "ADD TO BAG",
    otherExtraits1: "OTHER",
    otherExtraits2: "extraits",
    viewWholeCollection: "VIEW THE WHOLE COLLECTION",
    wearingNow: "wearing now",
    yours: "YOURS",
    intoTheScent: "INTO THE SCENT — KEEP SCROLLING",
    theComposition: "THE COMPOSITION",
    threeMovements1: "THREE MOVEMENTS,",
    threeMovements2: "one signature.",
    topNotes: "TOP NOTES",
    heartNotes: "HEART NOTES",
    baseNotes: "BASE NOTES",
    topTiming: "The first fifteen minutes",
    heartTiming: "From the first hour",
    baseTiming: "What stays on the skin",
    wornAndWanted1: "WORN",
    wornAndWanted2: "wanted",
    holdToSpray: "HOLD TO SPRAY",
    enterMaison: "Skip intro",
    contactEyebrow: "ATELIER & PRIVATE CONSULTATIONS",
    contactTitle1: "WRITE TO",
    contactTitle2: "Grasse.",
    copyEmail: "CLICK TO COPY EMAIL",
    emailCopied: "EMAIL COPIED TO CLIPBOARD",
    backToCarousel: "ALL EXTRAITS",
  },
  fr: {
    collection: "COLLECTION N°1",
    heroLead1: "Dix extraits distillés",
    heroLead2: "d'écorce, de résine",
    heroLeadItalic: "& de peau.",
    scrollHint: "Défilez, glissez ou utilisez ← →",
    scrollToDiscover: "DÉFILER POUR DÉCOUVRIR",
    viewPill: "Voir",
    composedIn: "COMPOSÉ À",
    grasseFrance: "Grasse — France",
    addToBag: "AJOUTER AU PANIER",
    otherExtraits1: "AUTRES",
    otherExtraits2: "extraits",
    viewWholeCollection: "VOIR TOUTE LA COLLECTION",
    wearingNow: "porté",
    yours: "LE VÔTRE",
    intoTheScent: "AU CŒUR DU SILLAGE — CONTINUER",
    theComposition: "LA COMPOSITION",
    threeMovements1: "TROIS MOUVEMENTS,",
    threeMovements2: "une signature.",
    topNotes: "NOTES DE TÊTE",
    heartNotes: "NOTES DE CŒUR",
    baseNotes: "NOTES DE FOND",
    topTiming: "Les quinze premières minutes",
    heartTiming: "Dès la première heure",
    baseTiming: "Ce qui reste sur la peau",
    wornAndWanted1: "PORTÉ",
    wornAndWanted2: "désiré",
    holdToSpray: "MAINTENIR POUR VAPORISER",
    enterMaison: "Passer l'intro",
    contactEyebrow: "ATELIER & CONSULTATIONS PRIVÉES",
    contactTitle1: "ÉCRIRE À",
    contactTitle2: "Grasse.",
    copyEmail: "CLIQUER POUR COPIER L'E-MAIL",
    emailCopied: "E-MAIL COPIÉ",
    backToCarousel: "TOUS LES EXTRAITS",
  },
} as const;
