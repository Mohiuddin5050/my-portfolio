// import Hero from "../Component/Hero/Hero";
// import About from "../Component/About/About";
// import Skills from "../Component/Skills/Skills";
// import Projects from "../Component/Projects/Projects";

import About from "../About/About";
import Contact from "../Contact/contact";
import Hero from "../Hero/Hero";
import Projects from "../Projects/Projects";
import Skills from "../Skills/Skills";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact/>
    </>
  );
};

export default Home;