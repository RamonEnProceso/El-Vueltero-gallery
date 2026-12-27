"use client"
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import Home from "./pages/home";
import Tec from "./pages/tec";

/**
 * Al cambiar de ruta vuelve al comienzo de la página. Si se navega con
 * `state.scrollTo` (enlaces del menú a una sección de Home), no toca nada:
 * Home se encarga de hacer scroll a esa sección.
 */
const ScrollToTop = () => {
  const { pathname, state } = useLocation();

  useLayoutEffect(() => {
    const scrollTo = (state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollTo) return;
    window.scrollTo(0, 0);
  }, [pathname, state]);

  return null;
};

export default function AppRouter() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tec" element={<Tec />} />
      </Routes>
    </HashRouter>
  );
}
