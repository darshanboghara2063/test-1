import { configureStore } from '@reduxjs/toolkit';
import bagReducer from './bagSlice.js';

export const store = configureStore({
  reducer: {
    bag: bagReducer
  }
});
export default store;
