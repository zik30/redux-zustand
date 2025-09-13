import { configureStore } from "@reduxjs/toolkit";
import newsReducer from "../redux/NewsSlice";
import savedReducer from "../redux/savedSlice";

export const store = configureStore({
  reducer: {
    news: newsReducer,
    savedExample: savedReducer,
  },
});
