import { Hero } from "./_sections/hero";
import { Philosophy } from "./_sections/philosophy";
import { Services } from "./_sections/services";
import { CaseStudies } from "./_sections/case-studies";
import { Products } from "./_sections/products";
import { About } from "./_sections/about";
import { Contact } from "./_sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Services />
      <CaseStudies />
      <Products />
      <About />
      <Contact />
    </>
  );
}
