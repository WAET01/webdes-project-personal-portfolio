import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Skills from "@/components/Skills";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-zinc-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <Skills />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}