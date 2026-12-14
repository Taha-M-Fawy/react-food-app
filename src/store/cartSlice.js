import { createSlice } from '@reduxjs/toolkit'

const CART_STORAGE_KEY = 'foodbaz_cart_v1'

export function loadCartItems() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item) =>
        item &&
        item.id !== undefined &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    )
  } catch {
    return []
  }
}

export function saveCartItems(items) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    itemList: loadCartItems(),
  },
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload
      if (!newItem || newItem.id === undefined) return

      const unitPrice = Number(newItem.price) || 0
      const existingItem = state.itemList.find((item) => item.id === newItem.id)

      if (existingItem) {
        existingItem.quantity += 1
        existingItem.totalPrice = Number((existingItem.quantity * existingItem.price).toFixed(2))
      } else {
        state.itemList.push({
          id: newItem.id,
          name: newItem.name || newItem.title || 'Menu Item',
          price: unitPrice,
          quantity: 1,
          totalPrice: Number(unitPrice.toFixed(2)),
          cover: newItem.cover || '',
        })
      }
    },
    removeFromCart(state, action) {
      const id = action.payload
      const existingItem = state.itemList.find((item) => item.id === id)
      if (!existingItem) return

      if (existingItem.quantity <= 1) {
        state.itemList = state.itemList.filter((item) => item.id !== id)
      } else {
        existingItem.quantity -= 1
        existingItem.totalPrice = Number((existingItem.quantity * existingItem.price).toFixed(2))
      }
    },
    removeItem(state, action) {
      const id = action.payload
      if (id === undefined) return
      state.itemList = state.itemList.filter((item) => item.id !== id)
    },
    clearCart(state) {
      state.itemList = []
    },
  },
})

export const cartActions = cartSlice.actions
export const { addToCart, removeFromCart, removeItem, clearCart } = cartSlice.actions

export const selectCartItems = (state) => state.cart.itemList
export const selectCartTotalQuantity = (state) =>
  state.cart.itemList.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartSubtotal = (state) =>
  Number(
    state.cart.itemList
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toFixed(2)
  )

export default cartSlice.reducer
