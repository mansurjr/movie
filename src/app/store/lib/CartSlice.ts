import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IMovie } from "@/entities/movie/model/types";

interface CartState {
  items: IMovie[];
}

const loadFromLocalStorage = (): IMovie[] => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToLocalStorage = (items: IMovie[]) => {
  try {
    localStorage.setItem("cart", JSON.stringify(items));
  } catch {
    console.log("Error saving data to localStorage");
  }
};

const initialState: CartState = {
  items: loadFromLocalStorage(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<IMovie>) => {
      if (!state.items.some((m) => m.id === action.payload.id)) {
        state.items.push(action.payload);
        saveToLocalStorage(state.items);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((m) => m.id !== action.payload);
      saveToLocalStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveToLocalStorage(state.items);
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
