// src/types/menu.ts
export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  weight: number;
  image?: {
    url: string;
  } | null;
}
