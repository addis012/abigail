import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Services from "@/components/services";
import BeforeAfter from "@/components/before-after";
import About from "@/components/about";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      
      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        className={`fixed bottom-20 right-20 w-12 h-12 p-0 rounded-full shadow-lg transition-all duration-300 z-40 ${
          showScrollTop ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        size="sm"
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </>
  );
}
