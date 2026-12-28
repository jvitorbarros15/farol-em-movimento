import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Pillars } from "../components/sections/Pillars";
import { Challenges } from "../components/sections/Challenges";
import { Testimonials } from "../components/sections/Testimonials";
import { Steps } from "../components/sections/Steps";
import { FinalCta } from "../components/sections/FinalCta";
import { ctaUrl } from "../lib/links";

export default function Home() {
  const ctaHref = ctaUrl();
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header ctaHref={ctaHref} />
      <main id="conteudo">
        <Hero ctaHref={ctaHref} />
        <About />
        <Pillars />
        <Challenges ctaHref={ctaHref} />
        <Testimonials />
        <Steps />
        <FinalCta ctaHref={ctaHref} />
      </main>
      <Footer />
    </>
  );
}
