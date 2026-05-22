export interface ICartItem {
  productId: string;
  quantity: number;
  price: number; // price at time of adding to cart
}

export interface ICart {
  userId: string;
  items: ICartItem[];
  totalPrice: number;
  totalItems: number;
  createdAt?: Date;
  updatedAt?: Date;
}
