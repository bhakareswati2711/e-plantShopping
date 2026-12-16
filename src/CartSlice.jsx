import { createSlice } from ‘@reduxjs/toolkit’;

const initialState = {
  items: []
};

export const CartSlice = createSlice({
  name: ‘cart’,
  initialState,

  reducers: {
    // Add a product to cart
    addItem: (state, action) => {
      const newItem = action.payload;

      const existingItem = state.items.find(
        item => item.name === newItem.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...newItem,
          quantity: 1
        });
      }
    },

    // Remove a product from cart
    removeItem: (state, action) => {
      state.items = state.items.filter(
        item => item.name !== action.payload
      );
    },

    // Update product quantity
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;

      const existingItem = state.items.find(
        item => item.name === name
      );

      if (existingItem) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            item => item.name !== name
          );
        } else {
          existingItem.quantity = quantity;
        }
      }
    }
  }
});

export const {
  addItem,
  removeItem,
  updateQuantity
} = CartSlice.actions;

export default CartSlice.reducer;
