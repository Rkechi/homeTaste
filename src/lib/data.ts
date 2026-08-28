import type { DeliveryZone, MenuCategory, MenuItem } from "./types";

/**
 * MENU DATA — edit dish names, prices, descriptions, and categories freely.
 * `icon` must be one of the keys exported from components/Icons.tsx (DISH_ICONS).
 * `accent` should be one of: "ember" | "gold" | "leaf".
 */
export const MENU_DATA: MenuCategory[] = [
  {
    cat: "Rice & Sides",
    icon: "bowl",
    accent: "ember",
    items: [
      {
        id: "p1",
        name: "Party Jollof Rice",
        price: 3500,
        desc: "Slow-smoked over wood embers, the way owambe caterers do it.",
        tag: "Bestseller",
        image: "/media/rice-bowl.jpeg",
      },
      {
        id: "p2",
        name: "Jollof with Meats",
        price: 5500,
        desc: "Jollof rice with snails, kpomo, and meat chunks.",
        tag: null,
        image: "/media/rice-chicken.jpeg",
      },
      {
        id: "p3",
        name: "Fried Rice Deluxe",
        price: 4000,
        desc: "Mixed vegetable fried rice with liver and shrimp.",
        tag: null,
        image: "/media/fried-rice-deluxe.png",
      },
      {
        id: "p4",
        name: "Ofada Rice & Ayamase",
        price: 4800,
        desc: "Local ofada rice served with fiery green pepper stew.",
        tag: "Spicy",
        image: "/media/ofada.webp",
      },
      {
        id: "p33",
        name: "White Rice with Beef Sauce",
        price: 3500,
        desc: "Local white rice served with sauce on the side.",
        tag: null,
        image: "/media/rice-beef-sauce.webp",
      },
      {
        id: "p34",
        name: "White Rice with Fish Sauce",
        price: 3200,
        desc: "Local white rice served with sauce on the side.",
        tag: null,
        image: "/media/fish-sauce.webp",
      },
      {
        id: "p35",
        name: "White Rice with Mixed Meat Sauce",
        price: 4200,
        desc: "Local white rice served with sauce on the side.",
        tag: null,
        image: "/media/mixed.webp",
      },
    ],
  },
  {
    cat: "Swallow & Soups",
    icon: "soup",
    accent: "gold",
    items: [
      {
        id: "p5",
        name: "Pounded Yam & Egusi",
        price: 4500,
        desc: "Smooth pounded yam with egusi soup, assorted meat.",
        tag: "Bestseller",
        image: '/media/egusi.webp'
      },
      {
        id: "p6",
        name: "Amala & Ewedu-Gbegiri",
        price: 4200,
        desc: "Classic Yoruba combo — amala with two soups, gizdodo on request.",
        tag: null,
        image: "/media/amala.webp",
      },
      {
        id: "p7",
        name: "Semo & Oha Soup",
        price: 4700,
        desc: "Semovita with a rich Igbo-style oha soup.",
        tag: null,
        image: "/media/oha-soup.jpeg",
      },
      {
        id: "p8",
        name: "Fufu & Afang Soup",
        price: 5000,
        desc: "Fufu paired with vegetable-forward afang soup.",
        tag: null,
        image: "/media/afang.webp",
      },
      {
        id: "p27",
        name: "Goat Meat Peppersoup",
        price: 5000,
        desc: "Goat meat mixed in pepper soup.",
        tag: null,
        image: "/media/goat-pepper-soup.webp",
      },
      {
        id: "p28",
        name: "Ogbono Soup",
        price: 5000,
        desc: "Ogbono soup with assorted meat and kpomo.",
        tag: null,
        image: "/media/ogbono.jpg",
      },
      {
        id: "p29",
        name: "Efo Riro",
        price: 5000,
        desc: "Efo riro with assorted meat and kpomo.",
        tag: null,
        image: "/media/eforiro.jpeg",
      },
    ],
  },
  {
    cat: "Grills & Suya",
    icon: "skewer",
    accent: "ember",
    items: [
      {
        id: "p9",
        name: "Beef Suya Platter",
        price: 6000,
        desc: "Chargrilled beef suya, yaji spice, onions and tomato.",
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
      },
      {
        id: "p10",
        name: "Peppered Grilled Chicken",
        price: 5500,
        desc: "Flame-grilled chicken tossed in fresh pepper sauce.",
        tag: "Spicy",
        image: "/media/grilled-chicken.webp",
      },
      {
        id: "p11",
        name: "Asun (Spicy Goat Meat)",
        price: 6500,
        desc: "Diced goat meat, charred and pepper-tossed.",
        tag: "Spicy",
        image: "/media/asun.jpg",
      },
      {
        id: "p12",
        name: "Grilled Croaker Fish",
        price: 7000,
        desc: "Whole croaker, grilled and finished with pepper sauce.",
        tag: null,
        image: "/media/croaker.jpg",
      },
      {
        id: "p37",
        name: "Fried Yams, Plantain with Chicken",
        price: 7000,
        desc: "Fried yams, plantain with chicken.",
        tag: null,
        image: "/media/fries.jpeg",
      },
      {
        id: "p38",
        name: "Fried Yams, Plantain with Fish",
        price: 7000,
        desc: "Fried yams, plantain with fish.",
        tag: null,
        image: "/media/fried-yam-fish.jpg",
      },
      {
        id: "p39",
        name: "Akara & Pap",
        price: 1000,
        desc: "Akara balls served with pap.",
        tag: null,
        image: "/media/akara.jpeg",
      },
    ],
  },
  {
    cat: "Small Chops & Sides",
    icon: "snack",
    accent: "leaf",
    items: [
      {
        id: "p13",
        name: "Puff-Puff (10pcs)",
        price: 1500,
        desc: "Soft, lightly sweet, fried to order.",
        tag: null,
        image: "/media/puff.jpg",
      },
      {
        id: "p14",
        name: "Spring Rolls (6pcs)",
        price: 2000,
        desc: "Crisp pastry, vegetable filling.",
        tag: null,
        image: "/media/spring.webp",
      },
      {
        id: "p15",
        name: "Peppered Snails",
        price: 4000,
        desc: "Bush snails simmered in pepper sauce.",
        tag: "Spicy",
        image: "/media/snail.webp",
      },
      {
        id: "p16",
        name: "Fried Plantain (Dodo)",
        price: 1200,
        desc: "Ripe plantain, fried golden.",
        tag: null,
        image: "/media/plantain.webp",
      },
      {
        id: "p30",
        name: "Small Chops Bowl",
        price: 1200,
        desc: "Assorted small chops.",
        tag: null,
        image: "/media/small-chops.jpeg",
      },
      {
        id: "p31",
        name: "Small Chops Family Size",
        price: 7000,
        desc: "Assorted small chops.",
        tag: null,
        image: "/media/chops.webp",
      },
      {
        id: "p32",
        name: "Meat Pie",
        price: 1200,
        desc: "Flaky pastry filled with minced meat and potatoes.",
        tag: null,
        image: "/media/meat-pie.webp",
      },
    ],
  },
  {
    cat: "Drinks",
    icon: "cup",
    accent: "gold",
    items: [
      {
        id: "p17",
        name: "Chapman (1L)",
        price: 2500,
        desc: "House-mixed, chilled, garnished with cucumber.",
        tag: null,
        image: '/media/chapman.webp',
      },
      {
        id: "p18",
        name: "Zobo (Chilled)",
        price: 1200,
        desc: "Hibiscus drink with ginger and pineapple.",
        tag: null,
        image: "/media/zobo.webp",
      },
      {
        id: "p19",
        name: "Fresh Palm Wine",
        price: 2000,
        desc: "Sourced same-day, served chilled.",
        tag: null,
        image: "/media/palm-wine.webp",
      },
      {
        id: "p20",
        name: "Chilled Malt",
        price: 1000,
        desc: "Ice-cold bottled malt.",
        tag: null,
        image: "/media/malt.webp"
      },
    ],
  },
  {
    cat: "Desserts",
    icon: "dessert",
    accent: "leaf",
    items: [
      {
        id: "p21",
        name: "Chin Chin",
        price: 1500,
        desc: "Crunchy, lightly spiced, packed fresh.",
        tag: null,
        image: "/media/chin-chin.jpg"
      },
      {
        id: "p22",
        name: "Coconut Candy",
        price: 1000,
        desc: "Toasted coconut, caramelised.",
        tag: null,
        image: "/media/coconut-candy.webp",
      },
      {
        id: "p23",
        name: "Bread & Butter Pudding",
        price: 2200,
        desc: "Warm, spiced, finished with a sweet glaze.",
        tag: null,
        image: "/media/bread-butter-pudding.jpg",
      },
    ],
  },
  {
    cat: "Cakes & Pastries",
    icon: "cake",
    accent: "gold",
    items: [
      {
        id: "p24",
        name: "Classic Chicken Pie",
        price: 1200,
        desc: "Flaky pastry filled with minced chicken and potatoes.",
        tag: "Bestseller",
        image: "/media/chicken-pie.webp"
      },
      {
        id: "p25",
        name: "Red Velvet Cake Slice",
        price: 2500,
        desc: "Moist red velvet cake with cream cheese frosting.",
        tag: null,
        image: "/media/red-velvet.webp",
      },
      {
        id: "p26",
        name: "Sausage Roll",
        price: 1000,
        desc: "Savory sausage wrapped in golden shortcrust pastry.",
        tag: null,
        image: "/media/sausage-roll.webp",
      },
      {
        id: "p40",
        name: "Scotch Eggs (1pc)",
        price: 1000,
        desc: "Savory sausage wrapped in golden shortcrust pastry.",
        tag: null,
        image: "/media/scotch.avif",
      },
      {
        id: "p41",
        name: "Chocolate Cake Slice",
        price: 2000,
        desc: "Rich chocolate cake with creamy frosting.",
        tag: null,
        image: "/media/chocolate-cake.webp",
      },
      {
        id: "p42",
        name: "Strawberry Cake Slice",
        price: 2000,
        desc: "Rich strawberry cake with creamy frosting.",
        tag: null,
        image: "/media/strawberry-cake.webp",
      },
      {
        id: "p43",
        name: "Cake Slice",
        price: 2000,
        desc: "Rich vanilla cake with creamy topping.",
        tag: null,
        image: "/media/cake-slice.jpg",
      },
      {
        id: "p44",
        name: "Creamy Cake",
        price: 15000,
        desc: "Full rich creamy cake with extra topping.",
        tag: null,
        image: "/media/cream-cake.jpg",
      },
      {
        id: "p44",
        name: "Binto Cake",
        price: 8000,
        desc: "Rich binto cake with extra topping and different flavours.",
        tag: null,
        image: "/media/binto.jpg",
      },
      {
        id: "p44",
        name: "Full Cake",
        price: 25000,
        desc: "Full rich cake with extra topping and different flavours for different functions.",
        tag: null,
        image: "/media/cake.webp",
      },
    ],
  },
];

/** Flat-fee delivery zones — the practical model for WhatsApp-order food
 * businesses in Lagos, since routing an exact fee per address needs a paid
 * maps API. Swap area names / fees to match the real client's coverage. */
export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: "zone1", name: "Zone 1 — Same Axis", areas: "Osapa, Sangotedo", fee: 1000, swatch: "leaf" },
  { id: "zone2", name: "Zone 2 — Mainland Extended", areas: "Ojota, Ketu, Berger, Isolo, Festac, Egbeda, Iyana Ipaja, Abule Egba, Shasha, Ipaja, Ikotun, Isheri, Okota, Maryland, Ikeja, Yaba", fee: 5000, swatch: "gold" },
  { id: "zone3", name: "Zone 3 — Island Core", areas: "Victoria Island, Ikoyi, Lekki Phase 1", fee: 2500, swatch: "ember" },
  { id: "zone4", name: "Zone 4 — Lekki–Ajah Corridor", areas: "Chevron, Ajah, Sangotedo, Lekki Phase 2, Ajah, Badore, Abraham Adesanya, VGC, Ikate, Eti-Osa", fee: 1500, swatch: "ember-light" },
  { id: "zone5", name: "Zone 5 — Outskirts", areas: "Ikorodu, Epe, Badagry, Ogun environs", fee: 7500, swatch: "char-3" },
];

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

/** Flat list of every dish, used for cart price/name lookups by id. */
export const ALL_ITEMS: (MenuItem & { cat: string })[] = MENU_DATA.flatMap((c) =>
  c.items.map((i) => ({ ...i, cat: c.cat }))
);

export function findItem(id: string): (MenuItem & { cat: string }) | undefined {
  return ALL_ITEMS.find((i) => i.id === id);
}

export function findZone(id: string): DeliveryZone | undefined {
  return DELIVERY_ZONES.find((z) => z.id === id);
}
