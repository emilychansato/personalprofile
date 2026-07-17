import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { About } from "@/components/sections/About";
import { Spotlight } from "@/components/sections/Spotlight";
import { Experience } from "@/components/sections/Experience";
import { Highlights } from "@/components/sections/Highlights";
import { Education } from "@/components/sections/Education";
import { Awards } from "@/components/sections/Awards";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <About />
      <Spotlight />
      <Experience />
      <Highlights />
      <Education />
      <Awards />
      <Contact />
    </>
  );
}
