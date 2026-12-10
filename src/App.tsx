import { MotionConfig } from "framer-motion";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import Background from "./components/Background";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function Portfolio() {
  const { copy } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        {copy.skip}
      </a>
      <Background />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}
