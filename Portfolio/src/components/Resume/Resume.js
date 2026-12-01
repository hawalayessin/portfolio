import React from "react";
import Tilt from "../Tilt";
import ExternalLink from "../ExternalLink";
import { resumes } from "../../profile";
import { useTranslation } from "../../i18n";

function Resume() {
  const { t, lang } = useTranslation();
  const ordered = [...resumes].sort((a, b) => (b.lang === lang) - (a.lang === lang));
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>{t("resume_title")}</h1>
        <p className="lead">{t("resume_intro")}</p>
      </div>
      <div className="resumes">
        {ordered.map((resume) => (
          <section key={resume.lang} aria-labelledby={`resume-${resume.lang}`}>
            <h2 id={`resume-${resume.lang}`}>{t(`resume_${resume.lang}`)}</h2>
            <div className="actions">
              <a className="button" href={resume.pdf} download>{t(`resume_download_${resume.lang}`)}</a>
              <ExternalLink className="link" href={resume.pdf} label={t(`resume_${resume.lang}`)}>{t("resume_open")}</ExternalLink>
            </div>
            <Tilt as="a" className="resume-preview" max={6} href={resume.pdf} target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex="-1">
              <img src={resume.preview} width="1310" height="1853" alt="" />
            </Tilt>
          </section>
        ))}
      </div>
    </div>
  );
}

export default Resume;
