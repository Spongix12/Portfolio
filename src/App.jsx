/* src/App.jsx */
import React from "react";                // ← <‑‑ IMPORTA REACT
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";

/* ------------------------------------------------------------------ */
/* 404 – pagina non trovata                                            */
/* ------------------------------------------------------------------ */
function NotFound() {
  return (
    <section style={{ padding: "4rem 1rem", textAlign: "center" }}>
      <h2>404 – Pagina non trovata</h2>
      <p>Ops! La pagina che stai cercando non esiste.</p>
      <button onClick={() => window.history.back()}>Torna indietro</button>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll‑to‑top ad ogni cambio rotta (facoltativo ma buona UX)       */
/* ------------------------------------------------------------------ */
function ScrollToTop() {
  const { pathname } = useLocation();
  // ora “React” è definito perché l’abbiamo importato
  React.useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

/* ------------------------------------------------------------------ */
/* Layout globale                                                     */
/* ------------------------------------------------------------------ */
export default function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
