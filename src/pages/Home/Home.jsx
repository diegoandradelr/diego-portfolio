import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Projects from "../../sections/Projects/Projects";
import Contact from "../../sections/Contact/Contact";

function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default Home;
