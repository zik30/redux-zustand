import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ArchivePage from "./pages/Archive.jsx";
import NewsDetailedPage from "./pages/DetailedPage.jsx";
import SavePage from "./pages/SavedPage.jsx";
import { store } from "./store/index.js";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="*" element={<NotFoundPage />} />
          <Route index element={<HomePage />} />
          <Route path="archive" element={<ArchivePage />} />
          <Route path="archive/:id" element={<NewsDetailedPage />} />
          <Route path="saved" element={<SavePage />} />
        </Route>
      </Routes>
    </Provider>
  </BrowserRouter>
);
