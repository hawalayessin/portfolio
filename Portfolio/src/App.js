import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Footer from "./components/Footer";
import RouteEffects from "./components/RouteEffects";
import { LanguageProvider, useTranslation } from "./i18n";

const About = lazy(() => import("./components/About/About"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Resume = lazy(() => import("./components/Resume/Resume"));

function Shell() {
  const { t } = useTranslation();
  return (
    <>
      <a className="skip-link" href="#main-content">{t("skip_content")}</a>
      <Navbar />
      <RouteEffects />
      <main id="main-content" tabIndex="-1">
        <Suspense fallback={<p className="wrap page-loading" role="status">{t("loading")}</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Shell />
      </Router>
    </LanguageProvider>
  );
}

export default App;
