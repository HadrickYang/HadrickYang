import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Timeline } from "@/components/timeline";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* 关于我 / 首屏 */}
        <section id="about">
          <Hero />
        </section>
        <Projects />
        <Skills />
        <Timeline />
      </main>
      <Footer />
    </>
  );
}
