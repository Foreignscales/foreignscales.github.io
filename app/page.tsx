import { Articles } from "@/components/Articles";
import { Close } from "@/components/Close";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Pillars } from "@/components/Pillars";
import { Reels } from "@/components/Reels";
import { Workflows } from "@/components/Workflows";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <Reels />
        <Articles />
        <Workflows />
        <Close />
      </main>
    </>
  );
}
