/* eslint-disable jsx-a11y/no-redundant-roles -- rôles conservés quand le CSS mobile change display */
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { layers, works, slicers, matchesTech, usesTech } from "../../profile";
import { useTranslation } from "../../i18n";

function TechMatrix() {
  const { t, lang } = useTranslation();
  const [selected, setSelected] = useState(null);
  const matches = works.filter((work) => usesTech(work, selected));
  const all = lang === "fr" ? "4 stages et 7 projets affichés" : "4 internships and 7 projects shown";
  const status = selected ? `${selected} : ${matches.map((work) => work.name).join(", ")}` : all;

  return (
    <section className="matrix wrap" aria-labelledby="matrix-heading">
      <div className="matrix-head">
        <h2 id="matrix-heading">{t("matrix_title")}</h2>
        <p>{t("matrix_intro")}</p>
      </div>
      <div className="chips" role="group" aria-label={t("matrix_slicer")}>
        <button type="button" className="chip" aria-pressed={!selected} onClick={() => setSelected(null)}>{t("matrix_reset")}</button>
        {slicers.map((tech) => (
          <button type="button" className="chip" key={tech} aria-pressed={selected === tech} onClick={() => setSelected(selected === tech ? null : tech)}>
            {tech}
          </button>
        ))}
      </div>
      <p className="result-count" role="status">{status}</p>
      {/* Rôles explicites : sur mobile le CSS change l'affichage du tableau. */}
      <table className={selected ? "matrix-table is-sliced" : "matrix-table"} role="table">
        <caption className="sr-only">{t("matrix_caption")}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">{t("matrix_work")}</th>
            {layers.map((layer) => <th role="columnheader" scope="col" key={layer}>{t(`matrix_layer_${layer}`)}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {works.map((work) => (
            <tr role="row" key={work.id} className={usesTech(work, selected) ? undefined : "is-dim"}>
              <th role="rowheader" scope="row">
                <Link to={work.to}>{work.name}</Link>
                <span>{t(`kind_${work.kind}`)}</span>
              </th>
              {layers.map((layer) => (
                <td role="cell" key={layer} className={work[layer] ? "is-filled" : undefined}>
                  {(work[layer] || []).map((tech, index) => (
                    <React.Fragment key={tech}>
                      {index > 0 && " "}
                      <span className={selected && matchesTech(tech, selected) ? "tech is-match" : "tech"}>{tech}</span>
                    </React.Fragment>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default TechMatrix;
