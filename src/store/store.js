import { configureStore } from '@reduxjs/toolkit'
import cartReducer, { saveCartItems } from './cartSlice'
import wishlistReducer, { saveWishlistItems } from './wishlistSlice'

const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
})

let previousCartItems = store.getState().cart.itemList
let previousWishlistItems = store.getState().wishlist.items

store.subscribe(() => {
  const { cart, wishlist } = store.getState()

  if (cart.itemList !== previousCartItems) {
    previousCartItems = cart.itemList
    saveCartItems(cart.itemList)
  }

  if (wishlist.items !== previousWishlistItems) {
    previousWishlistItems = wishlist.items
    saveWishlistItems(wishlist.items)
  }
})

export default store
