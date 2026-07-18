export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  reviewsCount: number;
  chefId: string;
  chefName: string;
  chefAvatar: string;
  category: string;
  isVeg: boolean;
  isGlutenFree: boolean;
  prepTime: string; // e.g., "45 mins"
}

export interface Chef {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  avatar: string;
  specialty: string;
  bio: string;
  completedOrders: number;
  isVerified: boolean;
  location: string;
  joinedDate: string;
  pinCode: string;
  availability: boolean;
  earnings: number;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  instructions?: string;
}

export interface Order {
  id: string;
  date: string;
  chefId: string;
  chefName: string;
  items: {
    dishId: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  subtotal: number;
  gst: number;
  deliveryFee: number;
  total: number;
  status: 'pending' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  paymentMethod: 'UPI' | 'Card' | 'COD';
  pinCode: string;
  address: string;
  trackingStep: number; // 0: Browse, 1: Place Order, 2: Chef Prepares, 3: Fast Delivery, 4: Delivered
  customerName: string;
  customerPhone: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  description: string;
}

export interface Review {
  id: string;
  customerName: string;
  customerPhoto: string;
  rating: number;
  text: string;
  dishName: string;
  date: string;
}

export type Language = 'en' | 'hi' | 'te' | 'ta';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'order' | 'info' | 'earning' | 'support';
  read: boolean;
}
