import Navbar from "@/components/non-auth-comp/navbar";
import First from "@/components/non-auth-comp/first";
import Second from "@/components/non-auth-comp/second";
import ServicesGrid from "@/components/non-auth-comp/services-grid";
import HowItWorks from "@/components/non-auth-comp/how-it-works";
import Testimonials from "@/components/non-auth-comp/testimonials";
import FAQ from "@/components/non-auth-comp/faq-updated";
import CTASection from "@/components/non-auth-comp/cta-section";
import Tenth from "@/components/non-auth-comp/tenth";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <First />
      <Second />
      <ServicesGrid />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Tenth />
    </main>
  );
}
