import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import ArrowIcon from "./ArrowIcon.jsx";
import Brand from "./Brand.jsx";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      toggleRef.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="header-note">
        <div className="container header-note__inner">
          <span>Ulwe, Navi Mumbai <i aria-hidden="true" /> Near JNPT / Nhava Sheva</span>
          <a href="mailto:Eximworld@gmail.com">Eximworld@gmail.com</a>
        </div>
      </div>
      <div className="container nav-wrap">
        <Brand />
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          ref={toggleRef}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`primary-nav${menuOpen ? " primary-nav--open" : ""}`}
          id="primary-navigation"
        >
          <NavLink end to="/">Overview</NavLink>
          <NavLink to="/services">Services</NavLink>
          <Link to="/#about">About</Link>
          <Link
            className="nav-cta"
            to="/services#quote"
          >
            Request a quote <ArrowIcon diagonal />
          </Link>
        </nav>
      </div>
    </header>
  );
}
