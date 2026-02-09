import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Languages } from "@/components/Languages";
import { Industries } from "@/components/Industries";
import { Testimonials } from "@/components/Testimonials";
import { CaseStudies } from "@/components/CaseStudies";
import { ContactCta } from "@/components/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Languages />
      <Industries />
      <Testimonials />
      <CaseStudies />
      <ContactCta />
    </>
  );
}
