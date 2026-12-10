import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { copy } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-copy">{copy.footer.copyright}</span>
        <span className="footer-note">{copy.footer.note}</span>
        <a href="#home" className="footer-top">
          {copy.footer.top} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
