import { useLanguage } from "../i18n/LanguageContext";

export default function Marquee() {
  const { copy } = useLanguage();
  // Each half of the track contains the list twice so the loop stays seamless
  // on very wide screens even with a short list of technologies.
  const half = [...copy.marquee, ...copy.marquee];
  const row = [...half, ...half];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`}>
            {item}
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
