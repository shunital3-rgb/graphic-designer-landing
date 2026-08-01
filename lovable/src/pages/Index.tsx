import AuroraBackground from "@/components/landing/AuroraBackground";
import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import LogoMarquee from "@/components/landing/LogoMarquee";
import PainPoints from "@/components/landing/PainPoints";
import Services from "@/components/landing/Services";
import Portfolio from "@/components/landing/Portfolio";
import Process from "@/components/landing/Process";
import Testimonials from "@/components/landing/Testimonials";
import Packages from "@/components/landing/Packages";
import Faq from "@/components/landing/Faq";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      <AuroraBackground />
      <Nav />

      <main>
        <Hero />
        <LogoMarquee />
        <PainPoints />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <Packages />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
