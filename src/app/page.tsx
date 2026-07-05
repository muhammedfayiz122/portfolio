import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ProjectsSection from "@/components/ProjectsSection";
import ResearchLab from "@/components/ResearchLab";
import Experience from "@/components/Experience";
import CV from "@/components/CV";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import Chatbot from "@/components/Chatbot";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <ProjectsSection initialProjects={projects} />
        <ResearchLab />
        <CV />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
