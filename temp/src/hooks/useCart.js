import { useMemo } from 'react';
import useCartStore from '../store/useCartStore';

/**
 * Custom hook for cart operations
 * Provides convenient access to cart state and actions
 */
export const useCart = () => {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const getCartTotal = useCartStore((state) => state.getCartTotal);
  const getCartItemsCount = useCartStore((state) => state.getCartItemsCount);

  // Memoized calculations
  const total = useMemo(() => getCartTotal(), [cart, getCartTotal]);
  const itemsCount = useMemo(() => getCartItemsCount(), [cart, getCartItemsCount]);
  const isEmpty = cart.length === 0;

  // Check if a product is in cart
  const isInCart = (productId) => {
    return cart.some((item) => item.id === productId);
  };

  // Get quantity of a specific product in cart
  const getProductQuantity = (productId) => {
    const item = cart.find((item) => item.id === productId);
    return item ? item.quantity : 0;
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    itemsCount,
    isEmpty,
    isInCart,
    getProductQuantity,
  };
};
