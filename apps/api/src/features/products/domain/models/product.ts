export interface Product {
  id: string;
  name: string;
  description: string | null;
  priceInCents: number;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}
