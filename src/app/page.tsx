import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Skills } from "@/components/home/Skills";
import { ProgrammingSkills } from "@/components/home/ProgrammingSkills";
import { Experience } from "@/components/home/Experience";
import { Projects } from "@/components/home/Projects";
import { Blogs } from "@/components/home/Blogs";
import { Contact } from "@/components/home/Contact";
import { CertificatesCarousel } from "@/components/home/CertificatesCarousel";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <ProgrammingSkills />
      <Experience />
      <Projects />
      <Blogs />
      <CertificatesCarousel />
      <Contact />
    </main>
  );
}
