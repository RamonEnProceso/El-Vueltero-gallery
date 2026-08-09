"use client"
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Tec from "./pages/tec";

export default function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tec" element={<Tec />} />
      </Routes>
    </HashRouter>
  );
}
