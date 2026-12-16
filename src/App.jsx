
import { Header } from "./components/Header/Header";

import { Hero } from "./sections/Hero/Hero";
import { About } from "./sections/About/About";
import { Experience } from "./sections/Experience/Experience";
import { Education } from "./sections/Education/Education";
import { Courses } from "./sections/Courses/Courses";
import { Certificates } from "./sections/Certificates/Certificates";
import { Skills } from "./sections/Skills/Skills";
import { Languages } from "./sections/Languages/Languages";
import { Contact } from "./sections/Contact/Contact";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Courses />
        <Certificates />
        <Skills />
        <Languages />
        <Contact />
      </main>
    </>
  );
}

export default App;
