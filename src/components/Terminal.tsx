import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useLanguage } from "../i18n/LanguageContext";
import type { TermLine } from "../i18n/content";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function Terminal() {
  const { copy } = useLanguage();
  const script = copy.terminal.script;
  const reduced = usePrefersReducedMotion();
  const [lines, setLines] = useState<TermLine[]>([]);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    if (reduced) {
      const all: TermLine[] = [];
      for (const block of script) {
        all.push({ kind: "cmd", text: block.cmd });
        all.push(...block.out);
      }
      setLines(all);
      setTyping("");
      setDone(true);
      return;
    }

    const run = async () => {
      setLines([]);
      setTyping("");
      setDone(false);
      for (const block of script) {
        for (let i = 1; i <= block.cmd.length; i++) {
          if (cancelled) return;
          setTyping(block.cmd.slice(0, i));
          await sleep(34);
        }
        if (cancelled) return;
        setLines((prev) => [...prev, { kind: "cmd", text: block.cmd }]);
        setTyping("");
        await sleep(240);
        for (const out of block.out) {
          if (cancelled) return;
          setLines((prev) => [...prev, out]);
          await sleep(110);
        }
        await sleep(520);
      }
      if (!cancelled) setDone(true);
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [reduced, script]);

  return (
    <div className="terminal" role="img" aria-label={copy.terminal.aria}>
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal-title">{copy.terminal.title}</span>
        <span className="terminal-badge">zsh</span>
      </div>
      <div className="terminal-body" aria-hidden="true">
        {lines.map((line, i) => (
          <div key={`${line.text}-${i}`} className={`terminal-line terminal-${line.kind}`}>
            {line.kind === "cmd" && <span className="terminal-prompt">❯</span>}
            <span>{line.text}</span>
          </div>
        ))}
        {typing && (
          <div className="terminal-line terminal-cmd">
            <span className="terminal-prompt">❯</span>
            <span>
              {typing}
              <span className="caret" />
            </span>
          </div>
        )}
        {done && (
          <div className="terminal-line terminal-cmd">
            <span className="terminal-prompt">❯</span>
            <span className="caret" />
          </div>
        )}
      </div>
    </div>
  );
}
