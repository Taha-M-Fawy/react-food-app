import { createSlice } from '@reduxjs/toolkit'

const WISHLIST_STORAGE_KEY = 'foodbaz_wishlist_v1'

export function loadWishlistItems() {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.id !== undefined) : []
  } catch {
    return []
  }
}

export function saveWishlistItems(items) {
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: loadWishlistItems(),
  },
  reducers: {
    toggleWishlistItem(state, action) {
      const product = action.payload
      if (!product || product.id === undefined) return

      const exists = state.items.some((item) => item.id === product.id)
      if (exists) {
        state.items = state.items.filter((item) => item.id !== product.id)
      } else {
        state.items.push({
          id: product.id,
          title: product.title || product.name || 'Menu Item',
          price: Number(product.price) || 0,
          cover: product.cover || '',
          category: product.category || 'MENU',
          subcategory: product.subcategory || '',
          rate: Number(product.rate) || 0,
        })
      }
    },
    removeWishlistItem(state, action) {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
    },
    clearWishlist(state) {
      state.items = []
    },
  },
})

export const wishlistActions = wishlistSlice.actions
export const { toggleWishlistItem, removeWishlistItem, clearWishlist } = wishlistSlice.actions

export const selectWishlistItems = (state) => state.wishlist.items
export const selectWishlistCount = (state) => state.wishlist.items.length
export const selectIsInWishlist = (id) => (state) =>
  state.wishlist.items.some((item) => item.id === id)

export default wishlistSlice.reducer
