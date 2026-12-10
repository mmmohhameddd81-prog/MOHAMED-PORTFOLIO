import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { useLanguage } from "../i18n/LanguageContext";

export default function About() {
  const { copy } = useLanguage();
  const about = copy.about;

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHead
          index={copy.sections.about.index}
          label={copy.sections.about.label}
          title={
            <>
              {about.titleLine1}
              <br />
              {about.titleLine2Prefix}
              <em>{about.titleAccent}</em>
              {about.titleLine2Suffix}
            </>
          }
        />

        <div className="about-grid">
          <Reveal className="about-aside">
            <div className="profile-card">
              <div className="profile-head">
                <div className="profile-avatar" aria-hidden="true">
                  M
                </div>
                <div className="profile-id">
                  <strong>{about.profile.name}</strong>
                  <span>{about.profile.role}</span>
                </div>
                <span className="profile-status" title={about.profile.rows[3].value}>
                  <span className="status-dot" />
                </span>
              </div>

              <div className="profile-rows">
                {about.profile.rows.map((row, i) => (
                  <div className="profile-row" key={row.key}>
                    <span>{row.key}</span>
                    <span className={i === about.profile.rows.length - 1 ? "profile-open" : ""}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <pre className="profile-code" aria-label={about.profile.codeAria}>
                <code>
                  <span className="code-key">const</span> mohamedAdelZaki = {"{"}
                  {"\n"}  role: <span className="code-str">"front-end developer"</span>,
                  {"\n"}  skills: [<span className="code-str">"react"</span>,{" "}
                  <span className="code-str">"javascript"</span>, <span className="code-str">"css"</span>],
                  {"\n"}  tools: [<span className="code-str">"vite"</span>, <span className="code-str">"git"</span>],
                  {"\n"}  focus: <span className="code-str">"responsive UI"</span>,
                  {"\n"}  coffee: <span className="code-num">Infinity</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </Reveal>

          <div className="about-main">
            <Reveal>
              <p className="about-lead">{about.lead}</p>
            </Reveal>
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.05 + i * 0.03}>
                <p className="about-text">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="skill-groups">
                {about.skillGroups.map((group) => (
                  <div className="skill-group" key={group.title}>
                    <h3 className="skill-title">{group.title}</h3>
                    <ul className="skill-list">
                      {group.items.map((item) => (
                        <li className="skill-chip" key={item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="principles">
              {about.principles.map((p, i) => (
                <Reveal key={p.n} delay={0.04 * i}>
                  <div className="principle">
                    <span className="principle-n">{p.n}</span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="stats-row">
          {about.focus.map((item) => (
            <div className="stat" key={item.value}>
              <span className="stat-value stat-value--word">{item.value}</span>
              <span className="stat-label">{item.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
