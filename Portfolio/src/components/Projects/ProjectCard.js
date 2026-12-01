import React, { useState } from "react";
import Tilt from "../Tilt";
import ExternalLink from "../ExternalLink";
import Lightbox from "../Lightbox";
import { useTranslation } from "../../i18n";

function ProjectCard({ project, text, headingLevel: Heading = "h2", eager = false }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { screenshots, title } = project;
  const cover = screenshots?.[0];
  const openLabel = t(screenshots?.length > 1 ? "projects_screenshots" : "projects_preview");

  return (
    <article className="project" id={project.id} tabIndex="-1">
      {cover ? (
        <Tilt as="button" type="button" className="project-media" onClick={() => setOpen(true)} aria-label={`${openLabel} : ${title}`}>
          {screenshots.slice(1, 3).reverse().map((shot, index, list) => (
            <img key={shot.src} className={`project-ghost project-ghost-${list.length - index}`} src={shot.thumb} width="800" height="500" alt="" loading="lazy" decoding="async" />
          ))}
          <img
            className="project-cover"
            src={cover.thumb}
            srcSet={`${cover.thumb} 800w, ${cover.src} ${cover.width}w`}
            sizes="(max-width: 60rem) 92vw, 40rem"
            width={cover.width}
            height={cover.height}
            alt=""
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        </Tilt>
      ) : (
        <Tilt className="layer-stack" aria-hidden="true">
          {project.path.map((step, index) => <span key={step} style={{ "--level": index }}>{step}</span>)}
        </Tilt>
      )}
      <div className="project-body">
        <Heading>{title}</Heading>
        <p className="project-kind">{t(`kind_${project.kind}`)}</p>
        <ol className="data-path" aria-label={t("path_label")}>
          {project.path.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <p className="project-text">{text || project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="actions">
          {project.demo && <ExternalLink className="button" href={project.demo} label={title}>{t("projects_demo")}</ExternalLink>}
          {project.code && <ExternalLink className="link" href={project.code} label={title}>{t("projects_code")}</ExternalLink>}
          {screenshots && <button type="button" className="link" onClick={() => setOpen(true)}>{openLabel}<span className="sr-only"> {title}</span></button>}
          {project.report && <a className="link" href={project.report} download>{t("projects_download_report")}<span className="sr-only"> {title}</span></a>}
          {project.document && <ExternalLink className="link" href={project.document} label={title}>{t("projects_document")}</ExternalLink>}
        </div>
      </div>
      {open && <Lightbox title={title} images={screenshots} onClose={() => setOpen(false)} />}
    </article>
  );
}

export default ProjectCard;
