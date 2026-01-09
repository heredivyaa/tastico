export type Event = {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: {
    url?: string;
  };
};
