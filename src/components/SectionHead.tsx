import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
};

export default function SectionHead({ index, label, title, description }: SectionHeadProps) {
  return (
    <div className="section-head">
      <Reveal className="section-head-top">
        <span className="section-index">{index}</span>
        <span className="section-label">{label}</span>
        <span className="section-rule" aria-hidden="true" />
      </Reveal>
      <div className="section-head-main">
        <Reveal>
          <h2 className="section-title">{title}</h2>
        </Reveal>
        {description && (
          <Reveal delay={0.1} className="section-desc-wrap">
            <p className="section-desc">{description}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
