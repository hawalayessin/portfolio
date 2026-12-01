import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "../i18n";

// Fenêtre native dialog : piège du focus et retour du focus gérés par le navigateur.
function Lightbox({ title, images, onClose }) {
  const { t, lang } = useTranslation();
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const image = images[active];
  const caption = image.caption?.[lang];
  const several = images.length > 1;
  const move = (step) => setActive((index) => (index + step + images.length) % images.length);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
    document.documentElement.classList.add("has-dialog");
    return () => document.documentElement.classList.remove("has-dialog");
  }, []);

  // Fermer avant de retirer du DOM : c'est ce qui rend le focus au bouton d'origine.
  const close = () => {
    if (ref.current?.close) ref.current.close();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={title}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => event.target === ref.current && close()}
      onKeyDown={(event) => {
        if (several && event.key === "ArrowLeft") move(-1);
        if (several && event.key === "ArrowRight") move(1);
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <h2>{title}</h2>
          <button type="button" className="button button-quiet" onClick={close}>{t("projects_close")}</button>
        </div>
        <figure>
          <img key={image.src} src={image.src} width={image.width} height={image.height} alt={caption ? `${title}, ${caption}` : title} />
          <figcaption aria-live="polite">{caption}{several && ` (${active + 1} / ${images.length})`}</figcaption>
        </figure>
        {several && (
          <div className="lightbox-nav">
            <button type="button" className="button button-quiet" onClick={() => move(-1)}>{t("projects_previous")}</button>
            <button type="button" className="button button-quiet" onClick={() => move(1)}>{t("projects_next")}</button>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default Lightbox;
