import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { WorldsPreview } from "@/components/sections/WorldsPreview";
import { Contact } from "@/components/sections/Contact";
import { UnlockGate } from "@/components/ui/UnlockGate";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <WorldsPreview />
      <Contact />
      <UnlockGate />
    </>
  );
}
