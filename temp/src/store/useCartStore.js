import { create } from 'zustand';

const useCartStore = create(
  (set, get) => ({
      cart: [],
      
      addToCart: (product, quantity = 1) => {
        const { cart } = get();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { ...product, quantity }] });
        }
      },
      
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.id !== productId) });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        
        set({
          cart: get().cart.map(item =>
            item.id === productId ? { ...item, quantity } : item
          ),
        });
      },
      
      clearCart: () => {
        set({ cart: [] });
      },
      
      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
      
      getCartItemsCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },
    })
);

// Persistence with localStorage
if (typeof window !== 'undefined') {
  const savedCart = localStorage.getItem('cart-storage');
  if (savedCart) {
    try {
      const { cart } = JSON.parse(savedCart);
      useCartStore.setState({ cart });
    } catch (e) {
      console.error('Failed to load cart from storage', e);
    }
  }

  useCartStore.subscribe((state) => {
    try {
      localStorage.setItem('cart-storage', JSON.stringify({ cart: state.cart }));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  });
}

export default useCartStore;
