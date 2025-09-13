import { create } from "zustand";

export const useNewsStore = create((set) => ({
  news: [],
  status: "idle",
  error: null,

  fetchNews: async () => {
    set({ status: "loading" });
    try {
      const response = await fetch(
        "https://6880d1a5f1dcae717b6399a5.mockapi.io/news"
      );
      const data = await response.json();

      set({ news: data, status: "success" });
    } catch (error) {
      set({ status: error, error: error.message });
    }
  },
}));
