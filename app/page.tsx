import Hero from "@/components/main/Hero";
import Introduction from "@/components/main/Introduction";
import Projects from "@/components/main/Projects";
import Skills from "@/components/main/Skills";
import EducationLanguages from "@/components/main/EducationLanguages";
import About from "@/components/main/About";
import Contact from "@/components/main/Contact";
import Footer from "@/components/main/Footer";

export default function Home() {
  return (
    <>
      <main className="site-main" id="main-content" tabIndex={-1}>
        <Hero />
        <Introduction />
        <Projects />
        <Skills />
        <EducationLanguages />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
