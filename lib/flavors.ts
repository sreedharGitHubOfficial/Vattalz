export type FlavorProfile = {
  heat: number; // 0-5 visual cue grounded in seasoning spices
  smokiness: number; // 0-5
  tang: number; // 0-5
  savory: number; // 0-5
};

export type Flavor = {
  id: string;
  sku: string;
  index: string;
  name: string;
  shortName: string;
  packName: string;
  tagline: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  accent: string;
  accentSoft: string;
  accentInk: string;
  surfaceTint: string;
  summary: string;
  keyNotes: string[];
  netWeight: string;
  dietary: string[];
  base: string[];
  seasoning: string[];
  finish: string[];
  allergens: string[];
  labelNote?: string;
  profile: FlavorProfile;
};

const finish = [
  "Rice Maltodextrin",
  "Sunflower Lecithin",
  "Mixed Tocopherols (Vitamin E)",
];

const sharedDietary = [
  "Vegetarian",
  "No Artificial Flavours",
  "Palm Oil Free",
  "No Added Flavour Enhancer",
  "Fried in Rice Bran Oil",
];

export const flavors: Flavor[] = [
  {
    id: "barbeque",
    sku: "VZ-01-BBQ",
    index: "01",
    name: "Barbeque",
    shortName: "BBQ",
    packName: "Barbeque",
    tagline: "Smoked depth. Balanced sweet-spice grip.",
    image: "/images/barbeque.png",
    width: 1800,
    height: 1800,
    alt: "Discibrix VattalZ Barbeque tin with golden crisps, grilled skewers, garlic, and smoky spice blend",
    accent: "#E05A2B",
    accentSoft: "rgba(224, 90, 43, 0.16)",
    accentInk: "#FFD9C9",
    surfaceTint: "#1A0E0A",
    summary:
      "Smoked paprika and brown sugar layered over tomato, onion, garlic, mushroom, nutritional yeast, amchur, and black pepper.",
    keyNotes: ["Smoked Paprika", "Brown Sugar", "Black Pepper"],
    netWeight: "40g",
    dietary: sharedDietary,
    base: [
      "Potato Flour",
      "Rice Bran Oil",
      "Rice Flour",
      "Corn Starch",
      "Wheat Starch",
      "Sea Salt",
    ],
    seasoning: [
      "Smoked Paprika",
      "Brown Sugar",
      "Tomato Powder",
      "Onion Powder",
      "Garlic Powder",
      "Mushroom Powder",
      "Nutritional Yeast",
      "Amchur Powder",
      "Black Pepper",
    ],
    finish,
    allergens: ["Soy"],
    labelNote: "Pack lists Corn Starch before Wheat Starch.",
    profile: { heat: 2, smokiness: 5, tang: 3, savory: 5 },
  },
  {
    id: "sour-cream-onion",
    sku: "VZ-02-SCO",
    index: "02",
    name: "Sour Cream & Onion",
    shortName: "SCO",
    packName: "Sour Cream & Onion",
    tagline: "Cool dairy richness. Sharp herb snap.",
    image: "/images/sour-cream-onion.png",
    width: 1800,
    height: 1800,
    alt: "Discibrix VattalZ Sour Cream & Onion tin with crisps, creamy dip bowl, red onion rings, and mascot",
    accent: "#22C55E",
    accentSoft: "rgba(34, 197, 94, 0.16)",
    accentInk: "#D6FFE3",
    surfaceTint: "#0A170F",
    summary:
      "Skimmed milk powder and onion lifted with garlic, nutritional yeast, mushroom, amchur tang, sea salt, and dried parsley.",
    keyNotes: ["Skimmed Milk", "Onion Powder", "Dried Parsley"],
    netWeight: "40g",
    dietary: sharedDietary,
    base: [
      "Potato Flour",
      "Rice Bran Oil",
      "Rice Flour",
      "Wheat Starch",
      "Corn Starch",
      "Sea Salt",
    ],
    seasoning: [
      "Skimmed Milk Powder",
      "Onion Powder",
      "Sea Salt",
      "Nutritional Yeast",
      "Garlic Powder",
      "Mushroom Powder",
      "Amchur Powder",
      "Dried Parsley Powder",
    ],
    finish,
    allergens: ["Milk", "Soy"],
    profile: { heat: 0, smokiness: 0, tang: 4, savory: 5 },
  },
  {
    id: "tomato-chilli",
    sku: "VZ-03-TMC",
    index: "03",
    name: "Tomato Chilli",
    shortName: "Tomato",
    packName: "Tomato Chilli",
    tagline: "Bright tomato acid. Warm Kashmiri kick.",
    image: "/images/tomato-chilli.png",
    width: 1800,
    height: 1800,
    alt: "Discibrix VattalZ Tomato Chilli tin with crisps, ripe red tomatoes, chillies, and mascot on a tomato bicycle",
    accent: "#EF2D3F",
    accentSoft: "rgba(239, 45, 63, 0.16)",
    accentInk: "#FFD8DC",
    surfaceTint: "#1C090C",
    summary:
      "Concentrated tomato powder and Kashmiri chilli rounded with garlic, nutritional yeast, mushroom powder, and coconut sugar.",
    keyNotes: ["Tomato Powder", "Kashmiri Chilli", "Coconut Sugar"],
    netWeight: "40g",
    dietary: sharedDietary,
    base: [
      "Potato Flour",
      "Rice Bran Oil",
      "Rice Flour",
      "Wheat Starch",
      "Corn Starch",
      "Sea Salt",
    ],
    seasoning: [
      "Tomato Powder",
      "Kashmiri Chilli Powder",
      "Garlic Powder",
      "Nutritional Yeast",
      "Mushroom Powder",
      "Coconut Sugar",
    ],
    finish,
    allergens: ["Soy"],
    profile: { heat: 3, smokiness: 1, tang: 5, savory: 4 },
  },
  {
    id: "peri-peri",
    sku: "VZ-04-PPR",
    index: "04",
    name: "Peri Peri",
    shortName: "Peri Peri",
    packName: "Peri Peri",
    tagline: "Twin-chilli strike. Unapologetic heat.",
    image: "/images/peri-peri.png",
    width: 1800,
    height: 1800,
    alt: "Discibrix VattalZ Peri Peri tin with crisps, bird eye chillies, fiery spice splash, and mascot",
    accent: "#FF5C1A",
    accentSoft: "rgba(255, 92, 26, 0.18)",
    accentInk: "#FFDCC9",
    surfaceTint: "#1A0D07",
    summary:
      "Kashmiri chilli paired with fiery bird eye chilli, garlic, amchur, onion, nutritional yeast, coconut sugar, mushroom, and oregano.",
    keyNotes: ["Bird Eye Chilli", "Kashmiri Chilli", "Oregano"],
    netWeight: "40g",
    dietary: sharedDietary,
    base: [
      "Potato Flour",
      "Rice Bran Oil",
      "Rice Flour",
      "Wheat Starch",
      "Corn Starch",
      "Sea Salt",
    ],
    seasoning: [
      "Kashmiri Chilli Powder",
      "Garlic Powder",
      "Amchur Powder",
      "Onion Powder",
      "Bird Eye Chilli Powder",
      "Nutritional Yeast",
      "Coconut Sugar",
      "Mushroom Powder",
      "Oregano",
    ],
    finish,
    allergens: ["Soy"],
    profile: { heat: 5, smokiness: 2, tang: 4, savory: 4 },
  },
];

export const brandKpis = [
  { value: "04", label: "Signature Flavours" },
  { value: "40g", label: "Rigid Sealed Tin" },
  { value: "0%", label: "Palm Oil & MSG" },
  { value: "100%", label: "Vegetarian Range" },
];

export const standards = [
  {
    index: "01",
    code: "STD-TASTE",
    title: "Real Taste",
    body: "We want real taste — not an artificial hit that just feels like it. Carefully selected spices in balanced proportions create distinctive flavours.",
  },
  {
    index: "02",
    code: "STD-OIL",
    title: "Rice Bran Oil",
    body: "Every crisp across all four canisters is fried in rice bran oil. Completely palm oil free from the first batch to the final crunch.",
  },
  {
    index: "03",
    code: "STD-LABEL",
    title: "Clean Declaration",
    body: "No artificial flavours. No added flavour enhancers. Every base, seasoning, finish, and allergen advisory is printed transparently.",
  },
  {
    index: "04",
    code: "STD-PACK",
    title: "Sealed Crispness",
    body: "Packed in rigid 40g canisters to defend structural crunch, aroma integrity, and shelf presentation. Pop the tin and enjoy.",
  },
];

export const ingredientGroups = [
  { key: "base", label: "Base Crisp", code: "BLK-01" },
  { key: "seasoning", label: "Seasoning Blend", code: "BLK-02" },
  { key: "finish", label: "Finish & Antioxidant", code: "BLK-03" },
] as const;

export type IngredientGroupKey = (typeof ingredientGroups)[number]["key"];

export const allAllergens = Array.from(
  new Set(flavors.flatMap((flavor) => flavor.allergens)),
);
