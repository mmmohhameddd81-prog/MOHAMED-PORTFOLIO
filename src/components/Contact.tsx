import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { ArrowUpRight, Facebook, Github, Linkedin, WhatsApp } from "./icons";
import { useLanguage } from "../i18n/LanguageContext";

/** Edit the contact/social destinations here. */
const SOCIAL_URLS = {
  github: "https://github.com/mmmohhameddd81-prog",
  linkedin: "https://www.linkedin.com/in/mohamed-adel-153147332/",
  facebook: "https://www.facebook.com/share/1HW4cdjX7K/?mibextid=wwXIfr",
  whatsapp: "https://wa.me/201554672640",
} as const;

const socials = [
  {
    label: "GitHub",
    href: SOCIAL_URLS.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: SOCIAL_URLS.linkedin,
    icon: Linkedin,
  },
  {
    label: "Facebook",
    href: SOCIAL_URLS.facebook,
    icon: Facebook,
  },
  {
    label: "WhatsApp",
    href: SOCIAL_URLS.whatsapp,
    icon: WhatsApp,
  },
];

export default function Contact() {
  const { copy } = useLanguage();
  const contact = copy.contact;

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="section-head-top contact-head">
          <span className="section-index">{copy.sections.contact.index}</span>
          <span className="section-label">{copy.sections.contact.label}</span>
          <span className="section-rule" aria-hidden="true" />
        </Reveal>

        <div className="contact-inner">
          <Reveal>
            <h2 className="contact-title">
              {contact.titleLine1}
              <br />
              {contact.titleLine2Prefix}
              <em>{contact.titleAccent}</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="contact-sub">{contact.sub}</p>
          </Reveal>

          <Reveal delay={0.14}>
            <Magnetic strength={0.16}>
              <a className="contact-email" href="mailto:mohamedadelzaki20@gmail.com">
                <span className="contact-email-text">
                  mohamedadelzaki20@<wbr />gmail.com
                </span>
                <span className="contact-email-icon">
                  <ArrowUpRight />
                </span>
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="contact-links">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} className="contact-link" href={href} target="_blank" rel="noreferrer">
                  <Icon />
                  <span>{label}</span>
                  <ArrowUpRight className="contact-link-arrow" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="contact-availability">
              <span className="status-dot" />
              {contact.availability}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="contact-watermark" aria-hidden="true">
        {contact.watermark}
      </div>
    </section>
  );
}
