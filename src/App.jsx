import "./App.css";
import { AboutSkills } from "./components/AboutSkills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { GitHubActivity } from "./components/GitHubActivity";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { useScrollProgress } from "./hooks/useScrollReveal";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const progressRef = useScrollProgress();

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div ref={progressRef} className="reading-progress" aria-hidden="true" />
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <AboutSkills />
        <Gallery />
        <Projects />
        <GitHubActivity />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
