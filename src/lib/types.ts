export type IconKey = "bowl" | "soup" | "skewer" | "snack" | "cup" | "dessert" | "cake";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  desc: string;
  tag?: string | null;
  image?: string;
}

export interface MenuCategory {
  cat: string;
  icon: IconKey;
  accent: string; // tailwind color token, e.g. "ember" | "gold" | "leaf"
  items: MenuItem[];
}

export interface DeliveryZone {
  id: string;
  name: string;
  areas: string;
  fee: number;
  swatch: string; // tailwind color token
}

/** cart is keyed by MenuItem id -> quantity */
export type CartMap = Record<string, number>;
