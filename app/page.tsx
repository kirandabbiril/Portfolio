import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { KpiStrip } from "@/components/sections/kpi-strip";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { GithubActivity } from "@/components/sections/github-activity";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <KpiStrip />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <GithubActivity />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
