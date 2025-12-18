// src/types/city.ts
export interface City {
  id: string;
  name: string;
  district: string;
  state: string;
  image?: {
    url: string;
  } | null;
}
