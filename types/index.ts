export type Product = {
  id: string; // "prod_001"
  name: string;
  price: number; // 원화, 정수
  category: string; // "전자기기" | "의류" | "식품"
  stock: number;
  imageUrl: string; // "/images/products/{id}.jpg"
  description: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type User = {
  id: string;
  email: string;
  password: string;
};

export type Session = {
  userId: string;
  email: string;
};

export type ShippingInfo = {
  name: string;
  address: string;
  phone: string;
};

export type Order = {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  shippingInfo: ShippingInfo;
  createdAt: string;
};
