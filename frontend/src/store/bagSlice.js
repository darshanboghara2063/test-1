import { createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const saveBagToStorage = async (items) => {
  try {
    await AsyncStorage.setItem('shopping_bag', JSON.stringify(items));
  } catch (err) {
    // Ignore error
  }
};

const initialState = {
  items: []
};

const bagSlice = createSlice({
  name: 'bag',
  initialState,
  reducers: {
    setBagItems: (state, action) => {
      state.items = action.payload || [];
    },
    addToBag: (state, action) => {
      const existingItem = state.items.find(item => item._id === action.payload._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      saveBagToStorage(state.items);
    },
    removeFromBag: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload);
      saveBagToStorage(state.items);
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find(item => item._id === action.payload);
      if (item) {
        item.quantity += 1;
      }
      saveBagToStorage(state.items);
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find(item => item._id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(i => i._id !== action.payload);
        }
      }
      saveBagToStorage(state.items);
    },
    clearBag: (state) => {
      state.items = [];
      saveBagToStorage(state.items);
    }
  }
});

export const { setBagItems, addToBag, removeFromBag, increaseQuantity, decreaseQuantity, clearBag } = bagSlice.actions;
export default bagSlice.reducer;
