import React from "react";
import { useTranslation } from "../i18n";

// Lien vers un nouvel onglet, annoncé aux lecteurs d'écran.
function ExternalLink({ href, label, className, children }) {
  const { t } = useTranslation();
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">{label ? ` ${label}` : ""} {t("new_tab")}</span>
    </a>
  );
}

export default ExternalLink;
