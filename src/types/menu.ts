// src/types/menu.ts
export interface MenuCategory {
  id: string;
  name: string;
}

export interface MenuCuisine {
  id: string;
  name: string;
}

export interface MenuImage {
  url: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  weight: number;

  image?: MenuImage | null;

  category: MenuCategory;
  cuisine: MenuCuisine;

  categoryId: string;
  cuisineId: string;
}
