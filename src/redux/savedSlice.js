import { createSlice } from "@reduxjs/toolkit";

const savedSlice = createSlice({
  name: "savings",
  initialState: {
    saved: [],
  },
  reducers: {
    addToSaved(state, action) {
      state.saved.push(action.payload);
    },
    removeFromSaved(state, action) {
      state.saved = state.saved.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addToSaved, removeFromSaved } = savedSlice.actions;
export default savedSlice.reducer;
