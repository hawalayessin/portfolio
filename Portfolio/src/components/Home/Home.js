import React from "react";
import { Link } from "react-router-dom";
import Tilt from "../Tilt";
import portrait from "../../Assets/portrait.webp";
import ExternalLink from "../ExternalLink";
import ProjectCard from "../Projects/ProjectCard";
import TechMatrix from "./TechMatrix";
import { getProjects } from "../Projects/projectData";
import { contact, getResume } from "../../profile";
import { useTranslation } from "../../i18n";

const shots = `${process.env.PUBLIC_URL}/projects`;

function Home() {
  const { t, lang } = useTranslation();
  const featured = getProjects(lang).filter((project) => project.summary);
  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1 id="hero-name">Yassine <span>Ben Hawala</span></h1>
            <p className="hero-role">{t("hero_role")}</p>
            <p className="hero-description">{t("hero_description")}</p>
            <p className="hero-status">{t("hero_status")}</p>
            <div className="actions">
              <a className="button" href={getResume(lang).pdf} download>{t("resume_download")}</a>
              <Link className="link" to="/project">{t("hero_projects")}</Link>
              <a className="link" href={`mailto:${contact.email}`}>{t("hero_contact")}</a>
            </div>
          </div>
          <Tilt className="scene" max={12}>
            <img className="scene-shot scene-shot-back" src={`${shots}/car-sales/dashboard-800.webp`} alt="" width="800" height="457" />
            <img className="scene-shot scene-shot-front" src={`${shots}/soaexa/preview-800.webp`} alt="" width="800" height="600" />
            <img className="scene-portrait" src={portrait} alt="Yassine Ben Hawala" width="400" height="400" />
          </Tilt>
        </div>
      </section>

      <TechMatrix />

      <section className="wrap featured" aria-labelledby="featured-heading">
        <h2 id="featured-heading">{t("featured_title")}</h2>
        <div className="project-list">
          {featured.map((project) => <ProjectCard key={project.id} project={project} text={project.summary} headingLevel="h3" />)}
        </div>
        <Link className="link" to="/project">{t("featured_all")}</Link>
      </section>

      <section className="contact" aria-labelledby="contact-heading">
        <div className="wrap">
          <h2 id="contact-heading">{t("contact_title")}</h2>
          <p>{t("contact_description")}</p>
          <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <ul className="contact-links">
            <li><ExternalLink href={contact.linkedin}>LinkedIn</ExternalLink></li>
            <li><ExternalLink href={contact.github}>GitHub</ExternalLink></li>
            <li><ExternalLink href={contact.whatsapp}>WhatsApp</ExternalLink></li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default Home;
