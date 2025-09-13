import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchNews = createAsyncThunk("newsFetch", async () => {
  const response = await fetch(
    "https://6880d1a5f1dcae717b6399a5.mockapi.io/news"
  );
  return response.json();
});

const newsSlice = createSlice({
  name: "news",
  initialState: {
    news: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (build) => {
    build
      .addCase(fetchNews.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.status = "success";
        state.news = action.payload;
      })
      .addCase(fetchNews.rejected, (state, action) => {
        (state.status = "error"), (state.error = action.error.message);
      });
  },
});

export default newsSlice.reducer;
