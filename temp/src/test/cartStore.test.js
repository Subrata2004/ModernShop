import { describe, it, expect, beforeEach } from 'vitest';
import useCartStore from '../store/useCartStore';
import { mockProducts } from '../data/mockProducts';

describe('Cart Store', () => {
  beforeEach(() => {
    // Clear cart before each test
    useCartStore.getState().clearCart();
  });

  it('adds product to cart', () => {
    const { addToCart, cart } = useCartStore.getState();
    const product = mockProducts[0];
    
    addToCart(product);
    
    expect(useCartStore.getState().cart).toHaveLength(1);
    expect(useCartStore.getState().cart[0].id).toBe(product.id);
  });

  it('increases quantity when adding same product', () => {
    const { addToCart } = useCartStore.getState();
    const product = mockProducts[0];
    
    addToCart(product, 1);
    addToCart(product, 2);
    
    const cart = useCartStore.getState().cart;
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(3);
  });

  it('removes product from cart', () => {
    const { addToCart, removeFromCart } = useCartStore.getState();
    const product = mockProducts[0];
    
    addToCart(product);
    removeFromCart(product.id);
    
    expect(useCartStore.getState().cart).toHaveLength(0);
  });

  it('calculates cart total correctly', () => {
    const { addToCart, getCartTotal } = useCartStore.getState();
    
    addToCart(mockProducts[0], 2); // $999 * 2 = $1998
    addToCart(mockProducts[1], 1); // $2499 * 1 = $2499
    
    const total = getCartTotal();
    expect(total).toBe(5497);
  });

  it('counts cart items correctly', () => {
    const { addToCart, getCartItemsCount } = useCartStore.getState();
    
    addToCart(mockProducts[0], 2);
    addToCart(mockProducts[1], 3);
    
    const count = getCartItemsCount();
    expect(count).toBe(5);
  });
});
