import React from "react";
import ExternalLink from "./ExternalLink";
import { contact } from "../profile";
import { useTranslation } from "../i18n";

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <p>© {new Date().getFullYear()} {t("footer_designed")}</p>
        <ul>
          <li><ExternalLink href={contact.github}>GitHub</ExternalLink></li>
          <li><ExternalLink href={contact.linkedin}>LinkedIn</ExternalLink></li>
          <li><a href={`mailto:${contact.email}`}>Email</a></li>
          <li><ExternalLink href={contact.whatsapp}>WhatsApp</ExternalLink></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
