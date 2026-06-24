import { DreamBackground } from "./components/effects/DreamBackground";
import { OctopusPet } from "./components/effects/OctopusPet";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { About } from "./components/sections/About";
import { Articles } from "./components/sections/Articles";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Gallery } from "./components/sections/Gallery";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <div className="dream-gradient min-h-screen">
        <DreamBackground />
        <OctopusPet />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Articles />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
