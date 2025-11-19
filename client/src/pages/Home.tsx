import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import PricingCards from "@/components/PricingCards";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ServicesGrid />
      <WhyChooseUs />
      <PricingCards />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </div>
  );
}
