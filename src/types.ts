export type ProductCategory = 'earbuds' | 'laptops';
export type BrandName = 'Ronin' | 'HP' | 'Dell' | 'Lenovo';

export interface Product {
  id: string;
  name: string;
  brand: BrandName;
  category: ProductCategory;
  price: number;
  image: string;
  shortSpec: string;
  tag?: string;
  colors?: string[];
  warranty: string;
  inStock: boolean;
  specs: Record<string, string>;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: 'Cash on Delivery' | 'Bank Transfer';
  items: {
    id: string;
    name: string;
    brand: BrandName;
    price: number;
    quantity: number;
    selectedColor?: string;
  }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: string;
}
