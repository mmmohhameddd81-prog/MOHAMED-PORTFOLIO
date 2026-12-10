import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";
import Terminal from "./Terminal";
import { ArrowRight, ArrowUpRight } from "./icons";
import { useFinePointer, useMediaQuery, usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useLanguage } from "../i18n/LanguageContext";

const HeroScene = lazy(() => import("./HeroScene"));

gsap.registerPlugin(ScrollTrigger);

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const lineVariants = {
  hidden: { y: "118%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 1.05, ease: EASE, delay: 0.2 + i * 0.1 },
  }),
};

export default function Hero() {
  const { copy } = useLanguage();
  const roles = copy.hero.roles;
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const showScene = useMediaQuery("(min-width: 900px)");
  const [role, setRole] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setRole((r) => (r + 1) % roles.length), 3000);
    return () => window.clearInterval(id);
  }, [reduced, roles.length]);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(copyRef.current, {
        yPercent: -9,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(visualRef.current, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!fine || reduced) return;
    const el = spotRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="home" ref={sectionRef} className="hero" onPointerMove={onPointerMove}>
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-spotlight" ref={spotRef} aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy" ref={copyRef}>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: EASE }}
          >
            <span className="status-dot" />
            <span>{copy.hero.availability}</span>
            <span className="eyebrow-divider">/</span>
            <span className="role-rotator">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roles[role % roles.length]}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {roles[role % roles.length]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <h1 className="hero-title">
            <span className="hero-line">
              <motion.span className="hero-line-inner" custom={0} variants={lineVariants} initial="hidden" animate="show">
                {copy.hero.titleLines[0]}
              </motion.span>
            </span>
            <span className="hero-line">
              <motion.span className="hero-line-inner" custom={1} variants={lineVariants} initial="hidden" animate="show">
                {copy.hero.titleLines[1]}
              </motion.span>
            </span>
            <span className="hero-line">
              <motion.span className="hero-line-inner" custom={2} variants={lineVariants} initial="hidden" animate="show">
                {copy.hero.titleLine3Prefix}
                <em>{copy.hero.titleAccent}</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: EASE }}
          >
            {copy.hero.sub}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8, ease: EASE }}
          >
            <Magnetic>
              <a href="#work" className="btn btn-primary" data-cursor>
                {copy.hero.ctaWork}
                <ArrowUpRight />
              </a>
            </Magnetic>
            <Magnetic strength={0.22}>
              <a href="#contact" className="btn btn-ghost">
                {copy.hero.ctaTalk}
                <ArrowRight />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            {copy.hero.meta.map((item) => (
              <span className="hero-meta-item" key={item.key}>
                <span className="hero-meta-key">{item.key}</span> {item.value}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="hero-visual" ref={visualRef}>
          <div className="hero-visual-glow" aria-hidden="true" />
          {showScene && (
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          )}
          <motion.div
            className="terminal-wrap"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#work"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span>{copy.hero.scroll}</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
