import React, { useState } from "react";
import Tilt from "../Tilt";
import Lightbox from "../Lightbox";
import { certifications } from "../../profile";
import { useTranslation } from "../../i18n";

function Certifications() {
  const { t, lang } = useTranslation();
  const [selected, setSelected] = useState(null);
  return (
    <section className="about-section" aria-labelledby="certifications-heading">
      <h2 id="certifications-heading">{t("about_certifications_title")}</h2>
      <ul className="certificates">
        {certifications.map((item) => (
          <li key={item.id}>
            {item.image && (
              <Tilt as="button" type="button" className="certificate" onClick={() => setSelected(item)} aria-label={`${t("about_certificate_open")} : ${item.title}`}>
                <img src={item.image.thumb} width={item.image.width} height={item.image.height} alt="" loading="lazy" decoding="async" />
              </Tilt>
            )}
            <h3>{item.title}</h3>
            <p>{item.date ? `${item.issuer}, ${item.date[lang]}` : item.issuer}</p>
          </li>
        ))}
      </ul>
      {selected && <Lightbox title={selected.title} images={[selected.image]} onClose={() => setSelected(null)} />}
    </section>
  );
}

export default Certifications;
