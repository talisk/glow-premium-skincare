
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  rating: number;
  description: string;
  category: string;
  image: string;
  images?: string[];
  ingredients?: string;
  howToUse?: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  color: string;
}

export interface CartItem extends Product {
  quantity: number;
}
