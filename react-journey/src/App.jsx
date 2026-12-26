import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

import { links, skills, projects } from "./data";

import "./App.css";

function App() {
  return (
    <>
      <Navbar links={links} />

      <Hero
        name="Eswar Venkat Vanum"
        role="AIML Student & Aspiring Full Stack Developer"
      />

      <Skills skills={skills} />

      <Projects projects={projects} />

      <ContactForm />

      <Footer />
    </>
  );
}

export default App;

