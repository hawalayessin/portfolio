import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "../i18n";

const origin = "https://portfoliohawala.vercel.app";
const pages = { "/": "home", "/about": "about", "/project": "project", "/resume": "resume" };

// Titre et description par page, puis position de lecture après chaque navigation.
function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { t } = useTranslation();
  const firstRender = useRef(true);

  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const page = pages[path];
    if (!page) return;
    document.title = t(`meta_${page}_title`);
    document.querySelector('meta[name="description"]')?.setAttribute("content", t(`meta_${page}_description`));
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${origin}${path}`);
  });

  useEffect(() => {
    const initial = firstRender.current;
    firstRender.current = false;
    if (!hash) {
      window.scrollTo(0, 0);
      if (!initial) document.getElementById("main-content")?.focus({ preventScroll: true });
      return undefined;
    }
    // Les pages sont chargées à la demande : attendre que la cible existe.
    let attempts = 0;
    const timer = setInterval(() => {
      const target = document.getElementById(hash.slice(1));
      attempts += 1;
      if (target) {
        target.scrollIntoView();
        if (target.tabIndex === -1) target.focus({ preventScroll: true });
      }
      if (target || attempts > 40) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash]);

  return null;
}

export default RouteEffects;
