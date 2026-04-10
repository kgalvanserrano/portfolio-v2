import { BentoGrid } from "@/components/bento-grid";
import { ContactFooter } from "@/components/contact-footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <Nav />
      <main>
        <Hero />
        <div id="about">
          <BentoGrid />
        </div>
        <Projects />
      </main>
      <ContactFooter />
    </>
  );
}
