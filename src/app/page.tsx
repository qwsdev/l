import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { LogoCases } from "@/components/LogoCases";
import { WebsiteCases } from "@/components/WebsiteCases";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";
import { Pricing } from "@/components/Pricing";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Legal } from "@/components/Legal";
import { MadeByQws } from "@/components/MadeByQws";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <LogoCases />
      <WebsiteCases />
      <Testimonials />
      <Process />
      <Pricing />
      <About />
      <Contact />
      <Legal />
      <MadeByQws />
    </main>
  );
}
