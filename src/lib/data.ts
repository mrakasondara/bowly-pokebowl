export const menuBowls = [
  {
    id: "sunset-salmon",
    name: "Pacific Sunset Salmon",
    category: "Signature Bowls",
    description:
      "Wild Atlantic salmon over seasoned sushi rice with creamy avocado, sweet mango, edamame, and our signature spicy mayo.",
    price: 56000,
    calories: 640,
    protein: "34g",
    get image() {
      return `${`/menu-images/${this.id}.avif`}`;
    },
    badge: "Most Popular",
    preset: {
      base: "sushi-rice",
      protein: "salmon",
      toppings: ["avocado", "mango", "edamame", "cucumber"],
      sauces: ["spicy-mayo"],
      extras: [],
    },
  },
  {
    id: "volcano-tuna",
    name: "Volcano Ahi Crunch",
    category: "Signature Bowls",
    description:
      "Line-caught ruby Ahi tuna on warm white rice with wakame seaweed, crisp cucumber, carrot ribbons, and fiery wasabi mayo.",
    price: 40000,
    calories: 560,
    protein: "36g",
    get image() {
      return `${`/menu-images/${this.id}.avif`}`;
    },
    badge: "Chef Pick",
    preset: {
      base: "white-rice",
      protein: "tuna",
      toppings: ["seaweed", "cucumber", "carrot", "edamame"],
      sauces: ["wasabi-mayo", "ponzu"],
      extras: [],
    },
  },
  {
    id: "shogun-protein",
    name: "Shogun Double Protein",
    category: "Protein Bowls",
    description:
      "Built for recovery: herb-grilled chicken over hearty brown rice, edamame, sweet corn, jammy ramen egg, and toasted sesame.",
    price: 55000,
    calories: 780,
    protein: "58g",
    get image() {
      return `${`/menu-images/${this.id}.avif`}`;
    },
    badge: "58g Protein",
    preset: {
      base: "brown-rice",
      protein: "chicken",
      toppings: ["edamame", "sweet-corn", "cucumber", "carrot"],
      sauces: ["sesame", "teriyaki"],
      extras: ["extra-protein", "extra-egg"],
    },
  },
  {
    id: "zen-garden",
    name: "Zen Garden Tofu",
    category: "Vegetarian Bowls",
    description:
      "Crispy organic golden tofu over crisp romaine lettuce, Hass avocado, edamame, wakame seaweed, and yuzu citrus ponzu.",
    price: 31000,
    calories: 420,
    protein: "24g",
    get image() {
      return `${`/menu-images/${this.id}.avif`}`;
    },
    badge: "Plant-Powered",
    preset: {
      base: "lettuce",
      protein: "tofu",
      toppings: ["avocado", "edamame", "seaweed", "carrot"],
      sauces: ["ponzu"],
      extras: [],
    },
  },
  {
    id: "golden-mango-shrimp",
    name: "Golden Mango Tiger Shrimp",
    category: "Seasonal Specials",
    description:
      "Poached garlic tiger shrimp with sweet seasonal Alphonso mango, avocado, sweet corn, and toasted sesame drizzle.",
    price: 50000,
    calories: 545,
    protein: "31g",
    get image() {
      return `${`/menu-images/${this.id}.avif`}`;
    },
    badge: "Limited Harvest",
    preset: {
      base: "sushi-rice",
      protein: "shrimp",
      toppings: ["mango", "avocado", "sweet-corn", "cucumber"],
      sauces: ["sesame"],
      extras: [],
    },
  },
  {
    id: "emerald-keto",
    name: "Emerald Greens & Salmon",
    category: "Protein Bowls",
    description:
      "Low-carb, high-omega wild salmon over crisp chilled romaine, double avocado, cucumber, and tangy citrus ponzu.",
    price: 56000,
    calories: 510,
    protein: "33g",
    get image() {
      return `${`/menu-images/${this.id}.avif`}`;
    },
    badge: "Low Carb",
    preset: {
      base: "lettuce",
      protein: "salmon",
      toppings: ["avocado", "cucumber", "edamame"],
      sauces: ["ponzu"],
      extras: ["extra-avocado"],
    },
  },
];

export const bases = [
  {
    id: "white-rice",
    name: "White Rice",
    desc: "Steamed fluffy short-grain jasmine rice",
    price: 0,
    calories: 210,
    color: "#F9F8F3",
    texture: "rice-white",
    get layerImage() {
      return `${`/ingredient-images/bases/${this.id}.png`}`;
    },
  },
  {
    id: "brown-rice",
    name: "Brown Rice",
    desc: "Nutty organic whole-grain brown rice",
    price: 0,
    calories: 215,
    color: "#C8A986",
    texture: "rice-brown",
    get layerImage() {
      return `${`/ingredient-images/bases/${this.id}.png`}`;
    },
  },
  {
    id: "sushi-rice",
    name: "Sushi Rice",
    desc: "Seasoned with aged rice vinegar & mirin",
    price: 5000,
    calories: 230,
    color: "#FFFDF7",
    texture: "rice-sushi",
    get layerImage() {
      return `${`/ingredient-images/bases/${this.id}.png`}`;
    },
  },
  {
    id: "lettuce",
    name: "Crisp Lettuce",
    desc: "Chilled organic romaine & baby greens",
    price: 0,
    calories: 35,
    color: "#78A85A",
    texture: "greens",
    get layerImage() {
      return `${`/ingredient-images/bases/${this.id}.png`}`;
    },
  },
];

export const proteins = [
  {
    id: "salmon",
    name: "Atlantic Salmon",
    desc: "Sashimi-grade wild-caught fresh salmon cubes",
    price: 38000,
    calories: 240,
    protein: 26,
    get layerImage() {
      return `${`/ingredient-images/proteins/${this.id}.png`}`;
    },
    color: "#FA8062",
    accent: "#FFD0C2",
  },
  {
    id: "tuna",
    name: "Ahi Tuna",
    desc: "Line-caught ruby red yellowfin tuna",
    price: 35000,
    calories: 190,
    protein: 30,
    get layerImage() {
      return `${`/ingredient-images/proteins/${this.id}.png`}`;
    },
    color: "#C93B4B",
    accent: "#E86B79",
  },
  {
    id: "chicken",
    name: "Herb Chicken",
    desc: "Sous-vide free-range citrus herb chicken",
    price: 25000,
    calories: 220,
    protein: 32,
    get layerImage() {
      return `${`/ingredient-images/proteins/${this.id}.png`}`;
    },
    color: "#D9A773",
    accent: "#B8814B",
  },
  {
    id: "tofu",
    name: "Organic Tofu",
    desc: "Crispy golden sesame-crusted organic tofu",
    price: 18000,
    calories: 170,
    protein: 18,
    get layerImage() {
      return `${`/ingredient-images/proteins/${this.id}.png`}`;
    },
    color: "#EBD39B",
    accent: "#C8A258",
  },
  {
    id: "shrimp",
    name: "Garlic Shrimp",
    desc: "Poached wild Pacific tiger shrimp",
    price: 32000,
    calories: 165,
    protein: 25,
    get layerImage() {
      return `${`/ingredient-images/proteins/${this.id}.png`}`;
    },
    color: "#F5987E",
    accent: "#FDE2DA",
  },
];

export const toppings = [
  {
    id: "avocado",
    name: "Avocado",
    price: 8000,
    calories: 80,
    color: "#8BB858",
    inner: "#DCEB9E",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
  {
    id: "edamame",
    name: "Edamame",
    price: 0,
    calories: 60,
    color: "#7BB652",
    inner: "#A2D477",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
  {
    id: "cucumber",
    name: "Cucumber",
    price: 0,
    calories: 15,
    color: "#589C48",
    inner: "#D5EFC8",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
  {
    id: "sweet-corn",
    name: "Sweet Corn",
    price: 0,
    calories: 45,
    color: "#F6CA45",
    inner: "#FDE58A",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
  {
    id: "seaweed",
    name: "Seaweed",
    price: 5000,
    calories: 30,
    color: "#2E6B3E",
    inner: "#4A8E5B",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
  {
    id: "carrot",
    name: "Carrot",
    price: 0,
    calories: 20,
    color: "#F28538",
    inner: "#F8A96C",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
  {
    id: "mango",
    name: "Mango",
    price: 5000,
    calories: 50,
    color: "#FFB833",
    inner: "#FFD475",
    get layerImage() {
      return `${`/ingredient-images/toppings/${this.id}.png`}`;
    },
  },
];

export const sauces = [
  {
    id: "spicy-mayo",
    name: "Spicy Mayo",
    desc: "Creamy Japanese kewpie & aged sriracha",
    price: 0,
    calories: 95,
    color: "#E86C4A",
     get layerImage() {
      return `${`/ingredient-images/sauces/${this.id}.png`}`;
    },
  },
  {
    id: "teriyaki",
    name: "Teriyaki",
    desc: "House-simmered sweet soy & ginger glaze",
    price: 0,
    calories: 65,
    color: "#4A2511",
     get layerImage() {
      return `${`/ingredient-images/sauces/${this.id}.png`}`;
    },
  },
  {
    id: "sesame",
    name: "Sesame",
    desc: "Roasted white & black sesame emulsion",
    price: 0,
    calories: 85,
    color: "#C2945B",
     get layerImage() {
      return `${`/ingredient-images/sauces/${this.id}.png`}`;
    },
  },
  {
    id: "ponzu",
    name: "Ponzu",
    desc: "Bright yuzu citrus & dashi soy dressing",
    price: 0,
    calories: 25,
    color: "#8C4A19",
     get layerImage() {
      return `${`/ingredient-images/sauces/${this.id}.png`}`;
    },
  },
  {
    id: "wasabi-mayo",
    name: "Wasabi Mayo",
    desc: "Zesty grated wasabi root & smooth aioli",
    price: 0,
    calories: 90,
    color: "#9CC46B",
     get layerImage() {
      return `${`/ingredient-images/sauces/${this.id}.png`}`;
    },
  },
];

export const extras = [
  {
    id: "extra-protein",
    name: "Extra Protein",
    desc: "Double portion of your chosen protein",
    price: 22000,
    calories: 180,
  },
  {
    id: "extra-avocado",
    name: "Extra Avocado",
    desc: "Half a ripe Hass avocado sliced fresh",
    price: 10000,
    calories: 110,
  },
  {
    id: "extra-egg",
    name: "Extra Egg",
    desc: "6-minute jammy soy-marinated ramen egg",
    price: 8000,
    calories: 75,
  },
  {
    id: "extra-toppings",
    name: "Extra Toppings",
    desc: "Generous bonus crunch & furikake pack",
    price: 7000,
    calories: 60,
  },
];
