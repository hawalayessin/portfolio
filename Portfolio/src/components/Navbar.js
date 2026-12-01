import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "../i18n";

const links = [
  ["/", "nav_home"],
  ["/about", "nav_about"],
  ["/project", "nav_projects"],
  ["/resume", "nav_resume"],
];

function Navbar() {
  const { lang, setLang, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link className="site-name" to="/">Yassine Ben Hawala</Link>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? t("projects_close") : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label={t("nav_label")}>
          <ul>
            {links.map(([to, key]) => (
              <li key={to}><NavLink to={to} end={to === "/"}>{t(key)}</NavLink></li>
            ))}
          </ul>
          <button
            type="button"
            className="lang-toggle"
            lang={lang === "fr" ? "en" : "fr"}
            aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
          >
            {lang === "fr" ? "English" : "Français"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
