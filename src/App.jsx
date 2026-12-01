import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";

function PagePosition({ lenis }) {
  const location = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const fragment = location.hash.slice(1);
      let id = fragment;
      try {
        id = decodeURIComponent(fragment);
      } catch {
        // A malformed escape can still be part of a literal element ID.
      }

      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.focus({ preventScroll: true });
        lenis.scrollTo(target, {
          immediate: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
      } else {
        lenis.scrollTo(0, { immediate: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [lenis, location]);

  return null;
}

export default function App({ lenis }) {
  return (
    <>
      <PagePosition lenis={lenis} />
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
