import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Projects from "../../sections/Projects/Projects";
import Contact from "../../sections/Contact/Contact";

function Home() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const section = document.getElementById(hash.slice(1));
    if (section) {
      window.scrollTo(0, section.offsetTop);
    }
  }, [hash, key]);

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
