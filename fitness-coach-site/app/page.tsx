import HeroSection from "@/components/HeroSection";
import TransformationSection from "@/components/TransformationSection";
import ApproachSection from "@/components/ApproachSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhoItsForSection from "@/components/WhoItsForSection";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TransformationSection />
      <ApproachSection />
      <TestimonialsSection />
      <WhoItsForSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
