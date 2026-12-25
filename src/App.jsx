import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Publications from "./components/Publications";
import Footer from "./components/Footer";
import MeteorShower from "./components/MeteorShower";

export default function App() {
  return (
    <>
      <MeteorShower />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Publications />
      </main>
      <Footer />
    </>
  );
}
