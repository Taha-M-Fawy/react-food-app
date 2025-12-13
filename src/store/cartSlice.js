import { createSlice } from '@reduxjs/toolkit'

const initialState = {}

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    itemList : [],
    totalQuantity:0,

  },
  reducers: {
    addToCart(state,actions) {
      const nweItem = actions.payload;

      const existingItem= state.itemList.find((item)=> item.id === nweItem.id);

      if(existingItem ){

        existingItem.quantity++;
        existingItem.totalPrice += nweItem.price;
      }else {
        state.itemList.push({
          id : nweItem.id,
          price: nweItem.price,
          quantity:1,
          totalPrice:nweItem.price,
          name : nweItem.name,
          cover : nweItem.cover,
        });
        state.totalQuantity++;
      }
    },
    removeFromCart(state, actions) {
      const id = actions.payload;

      const existingItem = state.itemList.find((item) => item.id === id);

      if(existingItem.quantity===1){
        state.itemList = state.itemList.filter((item) => item.id !==id);
        state.totalQuantity--;
      }else {
        existingItem.quantity--;
        existingItem.totalPrice -= existingItem.price;
      }
    },
    clearCart(state) {
      state.itemList= [];
      state.totalPrice= 0;
    }
  }
});

export const cartActions = cartSlice.actions;
export const {clearCart} = cartSlice.actions;

export default cartSlice.reducer;
