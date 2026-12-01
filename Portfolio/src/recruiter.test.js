import React from "react";
import fs from "fs";
import path from "path";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "./i18n";
import Projects from "./components/Projects/Projects";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Resume from "./components/Resume/Resume";
import Navbar from "./components/Navbar";
import translations from "./translations";
import { getProjects } from "./components/Projects/projectData";
import { certifications, resumes } from "./profile";

const renderPage = (page) => render(<LanguageProvider><MemoryRouter>{page}</MemoryRouter></LanguageProvider>);
const card = (name) => screen.getByRole("heading", { name }).closest("article");
beforeEach(() => localStorage.clear());

test("a recruiter can narrow projects to data and switch back to all work", () => {
  renderPage(<Projects />);
  expect(screen.getAllByRole("article")).toHaveLength(10);
  fireEvent.click(screen.getByRole("button", { name: "BI et data" }));
  expect(screen.getAllByRole("article")).toHaveLength(4);
  expect(screen.getByRole("heading", { name: "DigMaco Analytics" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Stadium Reservation" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Tous" }));
  expect(screen.getAllByRole("article")).toHaveLength(10);
});

test("internship work has no source link and LouzirModeIntime has no dead demo", () => {
  renderPage(<Projects />);
  for (const name of ["Plateforme SEO Locale", "Plateforme e-learning NeuralBey"]) {
    expect(within(card(name)).queryAllByRole("link")).toHaveLength(0);
  }
  const louzir = card("LouzirModeIntime, boutique en ligne");
  expect(louzir.querySelector('a[href="https://github.com/hawalayessin/LouzirModeIntime"]')).toBeInTheDocument();
  expect(document.querySelector('a[href*="railway.app"]')).toBeNull();
});

test("language choice persists across visits and updates document language", () => {
  renderPage(<><Navbar /><Projects /></>);
  fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
  expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
  cleanup();
  renderPage(<Projects />);
  expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
});

test("both languages define the same interface texts", () => {
  expect(Object.keys(translations.en)).toEqual(Object.keys(translations.fr));
});

test("home provides paths to work, resume, contact and live projects", () => {
  renderPage(<Home />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("link", { name: "Voir les projets" })).toHaveAttribute("href", "/project");
  expect(screen.getByRole("link", { name: "Télécharger le CV" })).toHaveAttribute("href", "/cv/Yassine_Ben_Hawala_CV_FR.pdf");
  expect(screen.getByRole("link", { name: "M’écrire" })).toHaveAttribute("href", "mailto:hawalayessin@gmail.com");
  expect(card("DigMaco Analytics").querySelector('a[href="https://insighthub-demo.vercel.app"]')).toHaveAttribute("target", "_blank");
  expect(card("SOAEXA, console de transactions").querySelector('a[href="https://soaexa-console.vercel.app"]')).toHaveAttribute("target", "_blank");
});

test("the technology matrix answers where a skill was used", () => {
  renderPage(<Home />);
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent("4 stages et 7 projets");
  fireEvent.click(screen.getByRole("button", { name: "Python" }));
  expect(status).toHaveTextContent("Python : DigMaco Analytics, E-DIGIAPP, FIFA World Cup");
  fireEvent.click(screen.getByRole("button", { name: "Tout afficher" }));
  expect(status).toHaveTextContent("4 stages et 7 projets");
});

test("about page lists the four internships, dated certificates and volunteering", () => {
  renderPage(<About />);
  for (const name of ["DigMaco Analytics, Sousse", "SEO LOCALE, Monastir", "E-DIGIAPP", "NeuralBey, Monastir"]) {
    expect(screen.getByRole("heading", { name })).toBeInTheDocument();
  }
  expect(screen.getByText("Microsoft, 29 mai 2025")).toBeInTheDocument();
  expect(screen.getByText("Cisco Networking Academy, 28 février 2024")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /TOEIC.*650/ })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Ahna Likom/ })).toBeInTheDocument();
});

test("screenshots open in a labelled dialog and can be browsed", () => {
  renderPage(<Projects />);
  fireEvent.click(within(card("DigMaco Analytics")).getByRole("button", { name: "Voir les captures DigMaco Analytics" }));
  const dialog = document.querySelector("dialog");
  expect(dialog).toHaveAttribute("aria-label", "DigMaco Analytics");
  expect(dialog).toHaveTextContent("(1 / 10)");
  fireEvent.keyDown(dialog, { key: "ArrowRight" });
  expect(dialog).toHaveTextContent("(2 / 10)");
  fireEvent.click(within(dialog).getByText("Fermer"));
  expect(document.querySelector("dialog")).toBeNull();
});

test("the resume page offers both languages", () => {
  renderPage(<Resume />);
  for (const code of ["FR", "EN"]) {
    expect(document.querySelector(`a[download][href="/cv/Yassine_Ben_Hawala_CV_${code}.pdf"]`)).toBeInTheDocument();
  }
});

test("every local file referenced by the content exists", () => {
  const files = [
    ...resumes.flatMap((resume) => [resume.pdf, resume.preview]),
    ...certifications.flatMap((item) => (item.image ? [item.image.src, item.image.thumb] : [])),
    ...getProjects("fr").flatMap((project) => [
      project.report,
      project.document,
      ...(project.screenshots || []).flatMap((shot) => [shot.src, shot.thumb]),
    ]),
  ].filter(Boolean);
  for (const file of files) expect([file, fs.existsSync(path.join("public", file))]).toEqual([file, true]);
});
