import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Education from "@/sections/Education";
import Services from "@/sections/Services";
import Achievements from "@/sections/Achievements";
import Testimonials from "@/sections/Testimonials";
import Blog from "@/sections/Blog";
import GitHubActivity from "@/sections/GitHubActivity";
import Contact from "@/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="home" className="relative">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Services />
      <Achievements />
      <Testimonials />
      <Blog />
      <GitHubActivity />
      <Contact />
      <Footer />
    </main>
  );
}
