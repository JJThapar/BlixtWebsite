import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Testimonials from "./components/Testimonials";
import { Offices, News, Faq, Cta, Footer } from "./components/Lower";

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <About />
        <Services />
        <Work />
        <Testimonials />
        <Offices />
        <News />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
