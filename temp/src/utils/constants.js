export const APP_NAME = 'ModernShop';
export const APP_VERSION = '1.0.0';

export const COLORS = {
  primary: '#007BFF',
  secondary: '#FFD700',
  accent: '#0056b3',
};

export const SHIPPING_COST = 0; // Free shipping
export const TAX_RATE = 0.1; // 10% tax

export const CURRENCY = 'USD';
export const CURRENCY_SYMBOL = '$';

export const ITEMS_PER_PAGE = 12;

export const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' },
];

export const ANIMATION_DURATION = 0.3;

export const LOCAL_STORAGE_KEYS = {
  CART: 'cart-storage',
  THEME: 'theme-preference',
};

export const API_ENDPOINTS = {
  // For future backend integration
  PRODUCTS: '/api/products',
  CART: '/api/cart',
  ORDERS: '/api/orders',
  USER: '/api/user',
};
