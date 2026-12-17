import Career from "@/components/sections/career";
import Contact from "@/components/sections/contact";
import Experience from "@/components/sections/experience";
import Hero from "@/components/sections/hero";
import PersonalProject from "@/components/sections/personal-project";
import Stack from "@/components/sections/stack";

export default function Home() {
  return (
    <main>
      <Hero />
      <Career />
      <Experience />
      <PersonalProject />
      <Stack />
      <Contact />
    </main>
  );
}
