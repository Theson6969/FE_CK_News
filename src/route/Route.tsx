import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/home";
import Search from "../pages/search";
import NotFound from "../pages/notFound";
import CategoryPage from "../pages/CategoryPage";
import Login from "../components/Login.tsx";


export const AppRoutes: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />

      {/* Trang chuyên mục */}
      <Route path="/:category" element={<CategoryPage />} />
        <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;