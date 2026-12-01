import React from "react";
import Certifications from "./Certifications";
import { community, education, experience, languages, localize, skills } from "../../profile";
import { useTranslation } from "../../i18n";

function Entries({ entries, lang }) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={entry.date}>
          <p className="timeline-date">{entry.date}</p>
          <div><h3>{entry.title[lang]}</h3><p className="timeline-role">{entry.place[lang]}</p></div>
        </li>
      ))}
    </ol>
  );
}

function About() {
  const { t, lang } = useTranslation();
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>{t("about_title")}</h1>
        <p className="lead">{t("about_intro")}</p>
        <p>{t("about_hobbies")}</p>
      </div>

      <section className="about-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">{t("about_experience_title")}</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.id} id={job.id} tabIndex="-1">
              <p className="timeline-date">{job.date[lang]}</p>
              <div>
                <h3>{job.company}</h3>
                <p className="timeline-role">{job.role[lang]}</p>
                <ul>{job.points[lang].map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section" aria-labelledby="education-heading">
        <h2 id="education-heading">{t("about_education_title")}</h2>
        <Entries entries={education} lang={lang} />
      </section>

      <section className="about-section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">{t("about_skills_title")}</h2>
        <dl className="facts">
          {skills.map((group) => (
            <div key={group.label.en}><dt>{group.label[lang]}</dt><dd>{localize(group.items, lang)}</dd></div>
          ))}
        </dl>
      </section>

      <Certifications />

      <section className="about-section" aria-labelledby="languages-heading">
        <h2 id="languages-heading">{t("about_languages_title")}</h2>
        <dl className="facts">
          {languages.map((language) => (
            <div key={language.name.en}><dt>{language.name[lang]}</dt><dd>{localize(language.level, lang)}</dd></div>
          ))}
        </dl>
      </section>

      <section className="about-section" aria-labelledby="community-heading">
        <h2 id="community-heading">{t("about_community_title")}</h2>
        <Entries entries={community} lang={lang} />
      </section>
    </div>
  );
}

export default About;
