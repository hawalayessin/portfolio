import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import { getProjects } from "./projectData";
import { useTranslation } from "../../i18n";

function Projects() {
  const { t, lang } = useTranslation();
  const [category, setCategory] = useState("all");
  const projects = getProjects(lang).filter((project) => category === "all" || project.category === category);
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>{t("projects_title")}</h1>
        <p className="lead">{t("projects_subtitle")}</p>
      </div>
      <div className="chips" role="group" aria-label={t("projects_filter")}>
        {["all", "web", "data"].map((value) => (
          <button type="button" className="chip" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>
            {t(`projects_filter_${value}`)}
          </button>
        ))}
      </div>
      <p className="result-count" role="status">{projects.length} {t("projects_count")}</p>
      <div className="project-list">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} eager={index === 0} />)}
      </div>
    </div>
  );
}

export default Projects;
