import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CursorSpotlight from "@/components/CursorSpotlight";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
