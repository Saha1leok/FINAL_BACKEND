import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: JSON.parse(localStorage.getItem('cart')) || [],
  vendorType: null,
  vendorId: null,

  addItem: (item, vendorType, vendorId) => {
    const state = get();
    
    // If adding from different vendor, clear cart
    if (state.vendorId !== vendorId) {
      set({ items: [item], vendorType, vendorId });
    } else {
      const existingItem = state.items.find(i => i.id === item.id);
      if (existingItem) {
        const updatedItems = state.items.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
        set({ items: updatedItems });
      } else {
        set({ items: [...state.items, item] });
      }
    }
    localStorage.setItem('cart', JSON.stringify(get().items));
  },

  removeItem: (itemId) => {
    const updatedItems = get().items.filter(item => item.id !== itemId);
    set({ items: updatedItems });
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(itemId);
    } else {
      const updatedItems = get().items.map(i =>
        i.id === itemId ? { ...i, quantity } : i
      );
      set({ items: updatedItems });
      localStorage.setItem('cart', JSON.stringify(updatedItems));
    }
  },

  clearCart: () => {
    set({ items: [], vendorType: null, vendorId: null });
    localStorage.removeItem('cart');
  },

  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  }
}));

export default useCartStore;
