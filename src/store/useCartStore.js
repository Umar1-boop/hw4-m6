import { create } from 'zustand'

export const useCartStore = create((set) => ({
  // товары в корзине, сначала пусто
  cart: [],

  // добавить товар в корзину
  addToCart: (product) =>
    set((state) => ({ cart: [...state.cart, product] })),

  // бонус: удалить один товар по id (убираем только первое совпадение)
  removeFromCart: (id) =>
    set((state) => {
      const index = state.cart.findIndex((item) => item.id === id)
      if (index === -1) return state
      return { cart: state.cart.filter((_, i) => i !== index) }
    }),
}))
