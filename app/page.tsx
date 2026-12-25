import { Articles } from "@/components/Articles";
import { Atmosphere } from "@/components/Atmosphere";
import { BuilderToolkit } from "@/components/BuilderToolkit";
import { Close } from "@/components/Close";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Pillars } from "@/components/Pillars";
import { Reels } from "@/components/Reels";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      <Atmosphere />
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <Reveal>
          <BuilderToolkit />
        </Reveal>
        <Reveal>
          <Reels />
        </Reveal>
        <Reveal>
          <Articles />
        </Reveal>
        <Reveal>
          <Close />
        </Reveal>
      </main>
    </>
  );
}
