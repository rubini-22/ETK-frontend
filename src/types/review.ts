export interface Review {
  id: string;
  customer: string;
  product: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
  helpful: number;
}
